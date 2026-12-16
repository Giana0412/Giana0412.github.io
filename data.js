// Every stop on the route and the files kept there. Text is {en, ko}.
const t = (en, ko) => ({ en, ko: ko ?? en });
const im = (f, en, ko) => ({ src: "img/contests/" + f, cap: t(en, ko) });

window.ROUTE = [
  {
    id: "jeju", lane: "kr", city: t("Jeju", "제주"), when: t("2004", "2004"),
    place: t("Jeju, Korea", "한국 제주"),
    intro: t("Born on Jeju, the island off Korea's southern coast. Primary school in Korea until grade 2.", "한국 남쪽 섬 제주에서 태어났습니다. 초등학교 2학년까지 한국에서 다녔습니다."),
    files: [
      { id: "born", no: "K-01", title: t("Born on Jeju", "제주 출생"), date: "2004",
        summary: t("Where the line starts. Korean is my first language.", "노선이 시작되는 곳. 한국어가 모국어입니다.") }
    ]
  },
  {
    id: "switzerland", lane: "ch", city: t("Switzerland", "스위스"), when: t("Grades 3–5", "초3–5"),
    place: t("Gland, on Lake Geneva", "제네바 호숫가, 글랑"),
    intro: t("First move abroad. Three years of primary school in an international school.", "처음으로 한국을 떠났습니다. 국제학교에서 초등학교 3년을 보냈습니다."),
    files: [
      { id: "lacote", no: "C-01", title: t("La Côte International School"), date: t("Grades 3–5", "초3–5"),
        place: t("Gland, Switzerland", "스위스 글랑"),
        summary: t("Grades 3 to 5, my first school outside Korea.", "초3부터 5학년까지, 한국 밖의 첫 학교.") }
    ]
  },
  {
    id: "qingdao", lane: "qd", city: t("Qingdao", "칭다오"), when: t("Grades 6–8", "초6–중2"),
    place: t("Qingdao, China", "중국 칭다오"),
    intro: t("Grades 6 to 8 at an international school. Chinese was a required class; I still study it.", "초6부터 중2까지 국제학교를 다녔습니다. 중국어가 필수였고, 지금도 공부합니다."),
    files: [
      { id: "qdschool", no: "Q-01", title: t("International school, Qingdao", "칭다오 국제학교"), date: t("Grades 6–8", "초6–중2"),
        summary: t("Chinese as a required subject, about HSK level 4 at the time.", "중국어 필수 수업. 당시 HSK 4급 정도.") }
    ]
  },
  {
    id: "jeju-again", lane: "kr", city: t("Jeju, again", "다시, 제주"), when: t("Middle school", "중학교"),
    place: t("Jeju, Korea", "한국 제주"),
    intro: t("Came home after Qingdao and finished middle school in a Korean school before leaving for Paris.", "칭다오에서 돌아와 한국 학교에서 중학교를 마치고 파리로 떠났습니다."),
    files: [
      { id: "shinsung", no: "K-02", title: t("Shinsung Girls' Middle School", "신성여자중학교"), date: t("Middle school", "중학교"),
        place: t("Jeju, Korea", "한국 제주"),
        summary: t("Back in the Korean school system, between Qingdao and Paris.", "칭다오와 파리 사이, 다시 한국 학교.") }
    ]
  },
  {
    id: "paris", lane: "pa", city: t("Paris", "파리"), when: t("2020–2023", "2020–2023"),
    place: t("ICS Paris", "ICS Paris"),
    intro: t("Finished school in English and French: the IB Diploma, and French to DELF B2.", "영어와 프랑스어로 학교를 마쳤습니다. IB 디플로마, 프랑스어 DELF B2."),
    files: [
      { id: "ib", no: "P-01", title: t("IB Diploma", "IB 디플로마"), date: t("May 2023", "2023.05"), place: t("ICS Paris"),
        summary: t("Higher Level: Korean A, English B, Business Management.", "HL: 한국어 A, 영어 B, 경영.") },
      { id: "delf", no: "P-02", title: t("DELF B2"), date: t("Aug 2022", "2022.08"),
        summary: t("French, upper intermediate.", "프랑스어 중상급.") },
      { id: "tutoring", no: "P-03", title: t("Tutoring club and clean-up day", "튜터링 클럽과 클린업 데이"), date: "2021–2023",
        summary: t("Tutoring club at ICS Paris (2022–2023); World Clean-up Day volunteer with UNESCO Paris (2021).", "ICS Paris 튜터링 클럽(2022–2023), UNESCO 파리 World Clean-up Day 봉사(2021).") }
    ]
  },
  {
    id: "hongkong", lane: "hk", city: t("Hong Kong", "홍콩"), when: t("2023–2025", "2023–2025"),
    place: t("HKUST, years one and two", "HKUST 1, 2학년"),
    intro: t("Started a BBA at HKUST and chose Information Systems. Most of what I learned came from running things: a finance society, an iGEM team's budget, a computer lab.", "HKUST 경영학부에 들어가 정보시스템을 전공으로 골랐습니다. 대부분은 무언가를 운영하며 배웠습니다. 금융 학회, iGEM 팀 예산, 컴퓨터랩."),
    files: [
      { id: "hkust", tab: t("HKUST BBA", "HKUST 정보시스템"), no: "H-01", title: t("HKUST, BBA in Information Systems", "HKUST 정보시스템 전공"), date: t("2023 – Dec 2027", "2023 – 2027.12"),
        summary: t("Business School, Information Systems major. Graduating December 2027.", "경영대 정보시스템 전공. 2027년 12월 졸업 예정.") },
      { id: "airbnb", no: "H-02", title: t("Airbnb price prediction", "Airbnb 가격 예측"), date: t("Spring 2025", "2025 봄"),
        team: t("Data mining course, team of 4", "데이터 마이닝 수업, 4인 팀"),
        summary: t("Drafted the model description and evaluation sections of the final report.", "기말 보고서의 모델 설명과 성능 평가 파트 초안을 썼습니다.") },
      { id: "kaleidoscope", no: "H-03", title: t("Kaleidoscope Capital"), date: t("Jun – Jul 2025", "2025.06 – 07"),
        team: t("Summer Analyst Training Program", "Summer Analyst Training Program"),
        summary: t("Five-week program. Contributed to the Mid-Year 2025 Strategy Outlook Report.", "5주 프로그램. Mid-Year 2025 Strategy Outlook Report 작성에 참여했습니다.") },
      { id: "kriss", no: "H-04", title: t("KRISS finance society", "KRISS 금융 학회"), date: t("2023 – 2025", "2023 – 2025"),
        team: t("Member; Management Team Feb – Nov 2025", "회원, 운영진 2025.02 – 11"),
        summary: t("HKUST KSA Research & Investment Strategy Society. In Fall 2025 ran recruiting interviews, dues and budget, career sessions and the final presentation.", "HKUST 한인학생회 금융 학회. 2025 가을 신입 면접, 회비·예산, 커리어세션, 학기말 파이널 발표를 맡았습니다."),
        sections: [{ h: t("Design", "디자인"), p: t("I made the society's card news and event posters.", "학회 카드뉴스와 행사 포스터를 만들었습니다.") }],
        shots: [im("kriss-1.jpg", "Poster: Spring 2025 mid-term presentation", "포스터: 2025 봄 중간발표"), im("kriss-2.jpg", "Poster: Fall 2025 orientation", "포스터: 2025 가을 오리엔테이션")] },
      { id: "igem", no: "H-05", title: t("HKUST iGEM team", "HKUST iGEM 팀"), date: t("Jan – Oct 2025", "2025.01 – 10"),
        team: t("Team member, Treasurer", "팀원, 재무 담당"),
        summary: t("Synthetic biology project recovering cadmium from sewage-sludge ash. Minutes, team wiki and logo, cadmium research, and the budget.", "하수 슬러지 소각재에서 카드뮴을 회수하는 합성생물학 프로젝트. 서기, 팀 위키와 로고, 카드뮴 조사, 예산 관리.") },
      { id: "ta", tab: t("ISOM Teaching Assistant", "ISOM 조교"), no: "H-06", title: t("Undergraduate Teaching Assistant", "학부 조교"), date: t("2025 – 2026", "2025 – 2026"),
        team: t("HKUST ISOM"),
        summary: t("ISOM2010 computer lab (Spring 2025); ISOM2020 Coding for Business (Fall 2025, Fall 2026).", "ISOM2010 컴퓨터랩(2025 봄), ISOM2020 Coding for Business(2025 가을, 2026 가을).") },
      { id: "ambassador", no: "H-07", title: t("Business School Ambassador", "경영대 학생 홍보대사"), date: t("2024 – 2025", "2024 – 2025"),
        summary: t("Mentored Korean and IB students and gave campus tours.", "한국·IB 출신 학생 멘토링, 캠퍼스 투어.") },
      { id: "msa", tab: t("Microsoft Ambassador", "마이크로소프트 앰배서더"), no: "H-08", title: t("Microsoft Student Ambassador"), date: t("Oct 2025 –", "2025.10 –"),
        summary: t("Microsoft Student Ambassador, FY26.", "Microsoft Student Ambassador, FY26.") },
      { id: "metacode", no: "H-09", title: t("MetaCode BA Bootcamp", "MetaCode BA 부트캠프"), date: t("May – Jul 2025", "2025.05 – 07"),
        summary: t("Business Analysis Bootcamp, completed.", "Business Analysis Bootcamp 수료.") },
      { id: "korea-univ", tab: t("Korea Univ. Winter Campus", "고려대 윈터 캠퍼스"), no: "H-10", title: t("Korea University Winter Campus", "고려대 윈터 캠퍼스"), date: t("Dec 2024 – Jan 2025", "2024.12 – 2025.01"),
        summary: t("International Winter Campus, three weeks.", "International Winter Campus, 3주.") }
    ]
  },
  {
    id: "seoul", lane: "kr", city: t("Seoul", "서울"), when: t("2025–2026", "2025–2026"),
    place: t("A semester off to build", "만들기 위한 휴학"),
    intro: t("Took a semester off from HKUST to build real things: an 829-hour bootcamp, then an internship in Seoul where my work ran in production.", "진짜로 돌아가는 것을 만들려고 HKUST를 한 학기 쉬었습니다. 829시간 부트캠프, 그리고 만든 것이 프로덕션에서 돈 서울 인턴십."),
    files: [
      { id: "pipeline", no: "S-01", title: t("Event research pipeline", "이벤트 리서치 파이프라인"), date: t("Jul – Oct 2026", "2026.07 – 10"),
        team: t("OAO Corp. internship, owned end to end", "OAO 인턴, 처음부터 끝까지 담당"),
        summary: t("Agent pipeline that finds events and loads them into OAO's production database without manual data entry.", "대회·행사 정보를 사람 손 없이 찾아 OAO 프로덕션 DB에 채우는 에이전트 파이프라인."),
        sections: [
          { h: t("What", "무엇"), p: t("Finds competitions and events, enriches them with organizer details, and loads them into the production database. Stages: discover → enrich → org-enrich → adjudicate.", "대회·행사를 찾아 주최사 정보까지 보강한 뒤 프로덕션 DB에 채웁니다. 단계는 discover → enrich → org-enrich → adjudicate.") },
          { h: t("How", "어떻게"), li: [
            t("The LLM only proposes; code independently checks whether a change may be written.", "LLM은 제안만 하고, 반영 여부는 코드가 따로 확인합니다."),
            t("Report numbers come from code, not the model's own summary.", "리포트 숫자는 모델의 자기보고가 아니라 코드 집계입니다."),
            t("Started as an n8n workflow, then rebuilt as a scheduled Python pipeline.", "n8n 워크플로로 시작해 스케줄로 도는 Python 파이프라인으로 다시 만들었습니다."),
            t("A fix counted as done only after the job ran cleanly several days in a row.", "며칠 연속 정상 동작을 확인한 뒤에야 완료로 처리했습니다.") ] },
          { h: t("Role", "역할"), p: t("Design, implementation, production rollout and the operations hand-over document.", "설계, 구현, 프로덕션 이관, 운영 인계 문서.") }
        ],
        tags: ["Python", "LLM APIs", "cron", "n8n", "Claude Code"],
        links: [{ href: "writing/oao-internship.html", label: t("Write-up: four months at OAO", "글: OAO에서의 넉 달") }], private: t("Company code, not public.", "회사 코드라 공개하지 않습니다.") },
      { id: "wiki", no: "S-02", title: t("Team wiki and agent rules", "팀 위키와 에이전트 규칙"), date: t("Aug – Oct 2026", "2026.08 – 10"),
        team: t("OAO Corp. internship", "OAO 인턴"),
        summary: t("An LLM-maintained team wiki, then rules for the company's AI agents enforced in code rather than left as a document.", "LLM이 유지하는 팀 지식 위키, 그리고 회사 AI 에이전트의 규칙을 문서가 아니라 코드로 강제하는 장치."),
        sections: [
          { h: t("Wiki", "위키"), p: t("Wrote the proposal and first prototype, designed and validated the git sync policy, built the skills and collection scripts, and ran the company-wide onboarding. The team lead owned the final design.", "도입 제안서와 첫 프로토타입, git 동기화 정책 설계·검증, 스킬과 수집 스크립트 구현, 전사 온보딩을 맡았습니다. 본 설계는 팀 리드가 했습니다.") },
          { h: t("Constitution", "헌법"), p: t("Design, testing and implementation, with direction and approval from the team lead. Tested with dilemma questions whether rule wording changes model decisions; built a sandbox with deny rules, a git check that only humans edit the rules, per-agent budgets and a read-only dry run on real data.", "설계·검증·구현을 맡았고 방향과 승인은 팀 리드가 했습니다. 딜레마 문항으로 규칙 문장이 모델 판단을 바꾸는지 시험하고, deny 규칙·사람만 규칙을 고쳤는지 보는 git 검사·에이전트별 예산·실데이터 읽기 전용 dry-run을 갖춘 샌드박스를 만들었습니다.") },
          { h: t("Outcome", "결과"), p: t("Reported the results as they were: the rules changed judgment only on company-specific questions. Shared the draft company-wide before the internship ended.", "결과는 있는 그대로 보고했습니다. 규칙은 회사 고유 기준 문항에서만 차이를 냈습니다. 인턴 종료 전 초안을 전사에 공유했습니다.") }
        ],
        tags: ["Obsidian", "Git hooks", "Python", "Claude Code"], private: t("Company work, not public.", "회사 작업이라 공개하지 않습니다.") },
      { id: "alphaprobe", no: "S-03", title: t("AlphaProbe", "알파프로브"), date: t("Apr – May 2026", "2026.04 – 05"),
        team: t("Multicampus bootcamp, team of 4, team lead", "멀티캠퍼스 부트캠프, 4인 팀, 팀장"),
        big: t("30 → 3 min", "30분 → 3분"), bigNote: t("to collect, analyse and write one company report", "기업 1곳 수집·분석·보고서 작성"),
        summary: t("Committee-style multi-agent LLM system that evaluates 30 Korean semiconductor companies. “Best Project Team”, and I was named “Best Project Trainee”.", "국내 반도체 상장사 30곳을 평가하는 위원회형 멀티에이전트 LLM 시스템. “프로젝트 최우수팀”, 개인 “최우수 훈련생”."),
        sections: [
          { h: t("How", "어떻게"), p: t("Domain agents analyse, an Auditor checks, a Chair combines. Agent weights are updated with Dynamic Model Averaging (DMA).", "도메인 에이전트가 분석하고 Auditor가 검증하고 Chair가 통합합니다. 가중치는 DMA로 갱신합니다.") },
          { h: t("My part", "내 몫"), li: [
            t("Owned the Market and Issue agents; extended Market from 5 to 30 companies with automatic DART code mapping.", "Market·Issue 에이전트 담당. DART 코드 자동 매핑으로 Market 대상을 5곳에서 30곳으로 넓혔습니다."),
            t("Flagged look-ahead bias (no date cut-off) and added a cut-off.", "날짜 컷오프가 없어 생기는 look-ahead bias를 찾아 컷오프를 넣었습니다."),
            t("Backtest: DMA momentum +39% vs +19% simple momentum, before transaction costs. Against equal-weight buy-and-hold over seven months it trailed by 1.5 pp; the write-up explains why I no longer lead with the first number.", "백테스트: DMA 모멘텀 +39%, 단순 모멘텀 +19%(거래 비용 미반영). 7개월 동일가중 보유와 비교하면 1.5%p 뒤졌습니다. 앞의 숫자를 더는 대표로 쓰지 않는 이유는 회고 글에 적었습니다."),
            t("First author of an abstract proposing an evidence–contribution agreement (GAA) metric.", "근거-기여도 일치율(GAA) 지표를 제안한 초록의 제1저자.") ] },
          { h: t("After", "이후"), p: t("The same team adapted it for the JB Financial Group contest, with me as PM.", "같은 팀이 JB금융그룹 공모전용으로 확장했고 저는 PM을 맡았습니다.") }
        ],
        tags: ["Python", "LangGraph", "OpenAI API", "Gemini API", "DART API", "SQLite"],
        links: [{ href: "writing/alphaprobe-reread.html", label: t("Write-up: AlphaProbe, re-read", "글: 알파프로브 다시 읽기") }, { href: "https://github.com/Giana0412/jbproject", label: t("github.com/Giana0412/jbproject") }] },
      { id: "bootcamp", no: "S-04", title: t("Multicampus bootcamp", "멀티캠퍼스 부트캠프"), date: t("Dec 2025 – Jun 2026", "2025.12 – 2026.06"),
        team: t("Financial Data Analysis, 829 hours", "금융데이터분석, 829시간"),
        summary: t("Statistics, machine learning, time series, NLP, LLM agents (LangChain, LangGraph), quant strategy, recommender systems.", "통계, 머신러닝, 시계열, NLP, LLM 에이전트(LangChain, LangGraph), 퀀트 전략, 추천시스템.") },
      { id: "oao", no: "S-05", title: t("OAO Corp. internship", "OAO 인턴십"), date: t("Jun – Oct 2026", "2026.06 – 10"),
        team: t("Product Staff (Intern)", "Product Staff (인턴)"),
        summary: t("Full-time in Seoul over the summer, then remote part-time from Hong Kong from mid-September. AI and automation for the team.", "여름엔 서울 풀타임, 9월 중순부터 홍콩에서 원격 파트타임. 팀의 AI·자동화 업무."),
        links: [{ href: "writing/oao-internship.html", label: t("Write-up: four months at OAO", "글: OAO에서의 넉 달") }] },
      { id: "quant", no: "S-06", title: t("quant_auto"), date: t("Aug 2026 –", "2026.08 –"),
        team: t("Personal project, built and run alone", "개인 프로젝트, 혼자 만들고 운영"),
        summary: t("Market-research pipeline that runs every morning and sends a Telegram briefing before the Korean market opens.", "매일 아침 돌아 한국장 개장 전 텔레그램 브리핑을 보내는 시장 리서치 파이프라인."),
        sections: [
          { h: t("What's in it", "들어 있는 것"), li: [
            t("Sector and style rotation, screening and a model book: 5–7 stocks with correlation filters and position caps until Nov 2026, equal weight since.", "섹터·스타일 로테이션, 스크리닝, 모델 북: 2026년 11월까지는 상관 필터와 비중 상한을 둔 5–7종목, 그 뒤로는 동일가중."),
            t("Paper tracking that records and scores its own calls.", "자기 판단을 기록하고 채점하는 페이퍼 트래킹."),
            t("After a silent failure, evening jobs chained in order with timeouts and locks, and a watchdog outside the chain.", "조용한 실패 뒤 저녁 잡을 타임아웃·락이 있는 순차 체인으로 묶고 체인 밖 감시견을 뒀습니다."),
            t("Withdrew a backtest-based parameter choice when 12 samples swung with window alignment.", "12회 표본이 창 정렬에 따라 흔들리자 백테스트로 고른 파라미터 근거를 철회했습니다.") ] },
          { h: t("Nov 2026: testing my own signals", "2026.11: 내 신호를 검증하다"), p: t("Tested nine return signals on S&P 500 stocks and ETFs with decision rules written before running, sealed test periods and multiple-testing correction. Eight were negative. The briefing's stock and ETF rankings trailed equal weight by 3–7 percentage points a year, so they are now information only and the model book is equal weight. The one positive, volatility forecasting, moved into risk-lab.", "S&P 500·ETF 수익 신호 9개를 사전 판정 규칙, 봉인한 시험 구간, 다중검정 보정으로 검증했습니다. 8개가 음성이었습니다. 브리핑의 종목·ETF 순위가 동일가중보다 연 3~7%p 못해서 지금은 정보용으로만 보여 주고, 모델 북은 동일가중으로 바꿨습니다. 유일한 양성인 변동성 예측은 risk-lab으로 옮겼습니다.") }
        ],
        tags: ["Python", "Shell", "launchd", "yfinance", "gs-quant", "Telegram"],
        links: [{ href: "writing/signal-validation.html", label: t("Write-up: what didn't work, and why", "글: 무엇이 안 됐고 왜") }, { href: "https://github.com/Giana0412/quant_auto", label: t("github.com/Giana0412/quant_auto") }] },
      { id: "mirae", no: "S-07", title: t("Disclosure Q&A agent", "공시 Agent"), date: t("Jul – Sep 2026", "2026.07 – 09"),
        team: t("Mirae Asset Securities AI Festival, team of 2", "미래에셋증권 AI Festival, 2인 팀"),
        summary: t("Answers questions about Korean corporate filings with the supporting filing attached, keeping invented numbers out.", "기업 공시 질문에 근거 공시를 붙여 답하고, 지어낸 숫자가 들어가지 않게 한 에이전트."),
        sections: [
          { h: t("Key decision", "핵심 판단"), p: t("About a quarter of the corpus amended other filings, so filings were modelled as a time-ordered ledger of facts. Code fixes the evidence and numbers; the LLM only writes the prose.", "코퍼스의 약 4분의 1이 정정 공시라 공시를 시간 순 사실 원장으로 모델링했습니다. 근거와 숫자는 코드가, 서술만 LLM이 맡습니다.") },
          { h: t("My part", "내 몫"), li: [
            t("Planning and PM: scope, feature spec, meetings.", "기획·PM: 범위, 기능명세서, 회의."),
            t("Deterministic layer: correction chains, a SQLite ledger with “known on” and “effective on” dates, full-text search, an evaluation API server.", "결정론 계층: 정정 공시 체인, “알려진 날”·“유효한 날” SQLite 원장, 전문 검색, 평가용 API 서버."),
            t("QA before submission: rebuilt the teammate's branch from scratch and fixed answer bugs.", "제출 전 QA: 팀원 브랜치를 처음부터 다시 빌드해 검증하고 답변 버그를 고쳤습니다.") ] }
        ],
        tags: ["Python", "SQLite FTS5", "HyperCLOVA X", "Docker"], private: t("Repository is private.", "저장소는 비공개입니다.") },
      { id: "breathin", no: "S-08", title: t("Breathin"), date: t("Jul – Sep 2026", "2026.07 – 09"),
        team: t("Korea Tourism Organization data contest, team of 4", "한국관광공사 관광데이터 공모전, 4인 팀"),
        summary: t("Outdoor travel app for trails reachable by public transport, with missions and badges.", "대중교통으로 갈 수 있는 산·숲길을 미션·배지와 함께 추천하는 앱."),
        sections: [
          { h: t("My part", "내 몫"), li: [
            t("Service planner: final feature spec, reward policy, per-screen requirements, 30-mission dataset.", "서비스 기획: 최종 기능명세서, 보상 정책, 화면별 요구사항, 미션 데이터 30개."),
            t("Tested every backend API, fixed bugs, deployed to AWS EC2.", "백엔드 API 전수 테스트와 버그 수정, AWS EC2 배포."),
            t("Switched to a web release when app review needed a location-service filing.", "앱 심사에 위치정보 신고가 필요해지자 웹 출시로 전환.") ] }
        ],
        tags: ["Expo", "TypeScript", "Spring Boot", "MySQL", "AWS EC2"], private: t("Repository is private.", "저장소는 비공개입니다.") },
      { id: "jungo", no: "S-09", title: t("Chatbot consistency test", "챗봇 일관성 실험"), date: t("Jun 2026", "2026.06"),
        summary: t("A GPT-4o character bot tested on 30 automated scenarios, scored consistent / awkward / broken (67% / 30% / 3%), iterated v1 → v3.", "GPT-4o 캐릭터 챗봇을 30개 시나리오로 자동 테스트해 일관 / 어색 / 붕괴(67% / 30% / 3%)로 집계하고 v1 → v3로 고쳤습니다."),
        links: [{ href: "https://github.com/Giana0412/jungo-chatbot", label: t("github.com/Giana0412/jungo-chatbot") }] },
      { id: "backtest", no: "S-10", title: t("Multi-agent quant backtesting", "멀티에이전트 퀀트 백테스팅"), date: t("Mar 2026", "2026.03"),
        summary: t("Natural-language strategy → generated backtest → analysis → human-approved improvement → report.", "자연어 전략 → 백테스트 생성·실행 → 분석 → 사람 승인 개선 → 리포트.") }
    ]
  },
  {
    id: "hongkong-now", lane: "hk", city: t("Hong Kong, again", "다시, 홍콩"), when: t("2026 –", "2026 –"),
    place: t("HKUST, final year", "HKUST 마지막 학년"),
    intro: t("Back at HKUST for the last stretch, teaching a coding lab and building on my own again.", "마지막 구간을 위해 HKUST로 돌아왔습니다. 코딩 수업 조교를 하며 다시 혼자 만들고 있습니다."),
    files: [
      { id: "aurora", no: "H-11", title: t("Aurora Decision Desk"), date: t("Nov 2026", "2026.11"),
        team: t("AX Talent War round 1, Samil PwC case, solo", "AX인재전쟁 1회차, 삼일PwC 출제, 개인 참가"),
        big: t("Top 10%", "상위 10%"), bigNote: t("of 2,916 entrants", "참가자 2,916명 중"),
        summary: t("Approval tool for sales-incentive payouts: the rule engine calculates, AI explains, people approve.", "판매장려금 지급 승인 도구. 계산은 규칙 엔진이, 설명은 AI가, 승인은 사람이."),
        sections: [
          { h: t("Checks", "검증"), li: [
            t("AI text that cites a number or source the engine did not produce is discarded and replaced by a template (61 of 61 passed).", "엔진에 없는 숫자·근거를 쓴 AI 문안은 버리고 템플릿을 씁니다(61개 중 61개 통과)."),
            t("63 golden tests fix the key figures; source CSVs are pinned by sha256.", "골든 테스트 63개로 핵심 숫자를 고정하고 원본 CSV는 sha256으로 고정했습니다.") ] },
          { h: t("My part", "내 몫"), p: t("A Claude Code agent wrote most of the code. I set the design rules, approved each checkpoint, defined the decision logic and checked the results.", "코드 대부분은 Claude Code 에이전트가 썼습니다. 저는 설계 규칙을 정하고, 체크포인트마다 승인하고, 판정 논리를 정하고, 결과를 확인했습니다.") }
        ],
        tags: ["Node.js", "Postgres", "Anthropic API", "Claude Code"],
        links: [
          { href: "aurora-decision-desk.html", label: t("Read the case study", "케이스 스터디") },
          { href: "https://aurora-decision-desk-pvfi.axhub.app", label: t("Live app", "배포 앱") },
          { href: "https://axacademy.ai/axwar/cert/KYoa614kNjyVQr7mn4xbeoec", label: t("Certificate", "인증서") } ] },
      { id: "bloomberg", no: "H-12", title: t("Trading team chart app", "트레이딩 팀 차트 앱"), date: t("Sep – Nov 2026", "2026.09 – 11"),
        team: t("Bloomberg Trading Challenge, team of 3", "Bloomberg Trading Challenge, 3인 팀"),
        summary: t("Streamlit app for my team: charts with stop levels, portfolio tracker, earnings radar, news summaries and a chatbot.", "팀용 Streamlit 앱: 손절가 차트, 포트폴리오 트래커, 실적 레이더, 뉴스 요약, 챗봇."),
        sections: [
          { h: t("Notes", "메모"), li: [
            t("Trades told to the chatbot reach Google Sheets only after a person confirms.", "챗봇 거래 기록은 사람이 확인해야 Google Sheets에 들어갑니다."),
            t("Turned team decisions into screener rules (universe, sector caps, 5–7 positions) and kept a decision log.", "팀 결정을 스크리너 규칙(유니버스, 섹터 상한, 5–7종목)으로 옮기고 결정 로그를 남겼습니다.") ] }
        ],
        tags: ["Python", "Streamlit", "Google Sheets", "Gemini API"],
        links: [{ href: "https://github.com/Giana0412/bloomberg-chart-app", label: t("github.com/Giana0412/bloomberg-chart-app") }] }
    ]
  },
  {
    id: "manulife", lane: "hk", next: true, city: t("Manulife", "Manulife"), when: t("Jan – Jul 2027", "2027.01 – 07"),
    place: t("Next stop · Hong Kong", "다음 정거장 · 홍콩"),
    intro: t("Co-op in the Tech Placement Program, Digital Platforms. Then graduation in December 2027.", "Tech Placement Program Co-op, Digital Platforms. 이후 2027년 12월 졸업."),
    files: [
      { id: "manulife-coop", no: "N-01", title: t("Manulife Co-op", "Manulife 코업"), date: t("Jan – Jul 2027", "2027.01 – 07"),
        team: t("Tech Placement Program · Digital Platforms", "Tech Placement Program · Digital Platforms"),
        summary: t("Six months in Hong Kong, starting 11 January 2027.", "2027년 1월 11일부터 홍콩에서 6개월.") }
    ]
  }
];

window.SKILLS = [
  [t("AI and agents", "AI·에이전트"), t("LLM pipelines and multi-agent systems, LangGraph / LangChain, OpenAI, Anthropic, Gemini and HyperCLOVA X APIs, evaluation harnesses, Claude Code", "LLM 파이프라인과 멀티에이전트 시스템, LangGraph / LangChain, OpenAI·Anthropic·Gemini·HyperCLOVA X API, 평가 하네스, Claude Code")],
  [t("Engineering", "엔지니어링"), t("Python, Shell, SQLite, Postgres, Git, Docker, AWS EC2, Streamlit, launchd / cron", "Python, Shell, SQLite, Postgres, Git, Docker, AWS EC2, Streamlit, launchd / cron")],
  [t("Data and finance", "데이터·금융"), t("pandas, statsmodels, random forest, XGBoost, time series, backtesting, yfinance, gs-quant, DART filings", "pandas, statsmodels, 랜덤 포레스트, XGBoost, 시계열, 백테스트, yfinance, gs-quant, DART 공시")],
  [t("Product", "기획"), t("Feature specs, user flows, reward and pricing design, meeting facilitation and written decision records, Figma, Canva", "기능명세서, 유저 플로우, 보상·가격 설계, 회의 진행과 결정 기록, Figma, Canva")],
  [t("Languages", "언어"), t("Korean (native), English (TOEIC 910), French (DELF B2), Chinese (basic)", "한국어(모국어), 영어(TOEIC 910), 프랑스어(DELF B2), 중국어(기초)")]
];

// Contests and competitions not shown elsewhere. shots = slides I designed (img/contests/).
window.CONTESTS = [
  // not a contest: listed under Smaller things, kept here for its poster
  { id: "zepeto", no: "X-01", title: t("ZEPETO review analysis", "제페토 리뷰 분석"), date: t("May 2026", "2026.05"),
    team: t("Personal project", "개인 프로젝트"),
    summary: t("500 Google Play reviews (Korea and global): sentiment, complaint categories and a Korea vs global comparison. Monetisation and ads made up about 40% of negative reviews.", "구글 플레이 리뷰 500건(한국·글로벌)으로 감성, 불만 유형, 한국과 글로벌 비교를 분석했습니다. 부정 리뷰의 약 40%가 수익화·광고였습니다."),
    tags: ["Python", "pandas", "google-play-scraper"],
    shots: [im("zepeto-1.jpg", "Analysis poster", "분석 포스터")] },
  { id: "langchain", no: "C-10", title: t("“Gyeot”, a go-between agent for parents and children", "곁 — 부모와 자식 사이 안부 에이전트"), date: t("Dec 2026", "2026.12"),
    team: t("LangChain Personal Agent Hackathon, solo", "LangChain Personal Agent Hackathon, 1인 팀"), result: t("Result 24 Dec", "12.24 발표"),
    summary: t("An agent that checks in with a parent who lives far away every day, and tells the child only when unusual signs (meals, sleep, repeated questions) last several days.", "멀리 사는 부모님과 매일 안부를 주고받고, 식사·잠·같은 질문 반복 같은 신호가 며칠 이어질 때만 자식에게 알리는 에이전트."),
    sections: [{ h: t("My part", "내 몫"), p: t("Chose the theme, turned the concept from one-way monitoring into a go-between for two people who hide things from each other, set the data rule (fully synthetic, because the repo is public) and chose the models. Two Claude Code sessions did the implementation and experiments.", "주제를 정하고, 한쪽 감시에서 서로 숨기는 두 사람 사이의 중계자로 컨셉을 바꿨습니다. 공개 저장소라 데이터는 전부 지어내기로 했고 모델을 골랐습니다. 구현과 실험은 Claude Code 세션 두 개가 나눠 했습니다.") }] },
  { id: "bemyagent", no: "C-09", title: t("Family-event assistant", "경조사 비서"), date: t("Dec 2026", "2026.12"),
    team: t("Be My Agent contest (Kakao), solo", "Be My Agent 공모전(카카오), 개인"), result: t("Result 21 Dec", "12.21 발표"),
    summary: t("Paste a wedding or funeral notice; the agent pulls out date and place, then suggests an amount and a card message from your give-and-take ledger and per-relationship rules.", "청첩장·부고 문자를 붙여 넣으면 일정·장소를 뽑고, 주고받은 장부와 관계별 금액 규칙으로 금액과 봉투·인사 문구를 제안하는 에이전트."),
    sections: [{ h: t("My part", "내 몫"), p: t("Interviewed six people, cut the human decisions down to three (attend, final amount, approve transfer), and set the amount rules and features. Claude wrote the rule code and built the demo.", "6명을 인터뷰하고, 사람이 내릴 결정을 참석·최종 금액·송금 승인 셋으로 줄였습니다. 금액 규칙과 기능은 제가 정했고, 규칙 코드와 시연은 Claude가 만들었습니다.") }] },
  { id: "kwater", no: "C-08", title: t("Site-photo hazard agent", "현장 사진 위험요인 에이전트"), date: t("Nov – Dec 2026", "2026.11 – 12"),
    team: t("5th K-water AI Competition, solo", "제5회 K-water AI 경진대회, 개인"), result: t("154th of 652 (public)", "652팀 중 154위(Public)"),
    summary: t("From a construction-site photo, classify the hazard and write the evidence, prevention steps and legal source. 70% of the score is Macro F1.", "현장 사진에서 위험 유형을 분류하고 근거·예방수칙·법령 출처를 쓰는 과제. 점수의 70%가 Macro F1."),
    sections: [{ h: t("How I worked", "일한 방식"), li: [
      t("Changed one thing per submission and wrote down beforehand how I'd read the result.", "제출마다 한 가지만 바꾸고, 결과를 어떻게 읽을지 미리 적었습니다."),
      t("A diagnostic submission with empty text split the score and showed classification was the bottleneck.", "글을 비운 진단 제출로 점수를 나눠, 고칠 곳이 분류라는 걸 확인했습니다."),
      t("Trained on Colab and RunPod with Claude Code; final public score 63.81.", "Colab과 RunPod에서 Claude Code와 함께 학습, 최종 Public 63.81.") ] }] },
  { id: "hana-sec", no: "C-07", title: t("Loss preview before you order", "주문 전 손실 미리보기"), date: t("Nov 2026", "2026.11"),
    team: t("Hana Securities youth finance idea contest, solo", "하나증권 청년 금융아이디어 공모전, 개인"), result: t("Not selected", "미선정"),
    summary: t("Before a risky order, show in won what the worst past month would do to this order.", "위험한 주문 직전에, 과거 최악의 한 달이 다시 오면 이 주문이 얼마를 잃는지 원화로 보여 주는 기능."),
    sections: [{ h: t("Where it came from", "출발점"), p: t("The calculation is my own VaR and stress-test work, rewritten for beginners. I disclosed which parts AI drafted.", "계산은 제가 만든 VaR·스트레스 테스트를 입문자 말로 바꾼 것입니다. AI가 쓴 부분은 기획서에 밝혔습니다.") }] },
  { id: "cathay", no: "C-06", title: t("Cathay Guardian"), date: t("Sep – Oct 2026", "2026.09 – 10"),
    team: t("Cathay Hackathon 2026, team of 5", "Cathay Hackathon 2026, 5인 팀"), result: t("Did not reach the final", "본선 진출 못 함"),
    summary: t("Families follow a traveller's check-in, boarding, landing and baggage through app alerts. Location is never shared, and tracking ends at landing.", "가족이 탑승객의 체크인·탑승·착륙·수하물 단계를 앱 알림으로 따라가는 서비스. 위치는 공유하지 않고 착륙하면 끝납니다."),
    sections: [{ h: t("My part", "내 몫"), li: [
      t("Ran the team's meetings from day two: agendas, recorded calls, minutes with owners and deadlines.", "둘째 날부터 회의 운영: 안건, 녹음, 담당·기한이 붙은 회의록."),
      t("Pricing and the group plan, with rules against abuse; the numbers on slides 13–17.", "요금과 단체 요금제, 악용 방지 규칙. 덱 13–17장의 숫자.") ] }],
    shots: [im("cathay-1.jpg", "Team deck: cover", "팀 덱: 표지"), im("cathay-2.jpg", "Team deck: the solution", "팀 덱: 해결책"),
      im("cathay-3.jpg", "My part: how Guardian creates value", "내 파트: Guardian이 만드는 가치"), im("cathay-4.jpg", "My part: three-year member target", "내 파트: 3년 회원 목표"),
      im("cathay-5.jpg", "My part: payback by 2030", "내 파트: 2030년 회수"), im("cathay-6.jpg", "One-pager", "원페이저")] },
  { id: "db", no: "C-05", title: t("Elastic Care, parametric care insurance", "Elastic Care — 파라메트릭 간병보험"), date: t("Jun 2026", "2026.06"),
    team: t("16th DB Insurance & Finance Contest, team IT-DA", "제16회 DB 보험금융공모전, 팀 잇다"), result: t("Entered (74-slide plan)", "참가(1차 기획안 74장)"),
    summary: t("Detect the golden time of frailty with AI and pay out before care is needed, linked to a time-bank for mutual help.", "AI로 노쇠 골든타임을 감지해 간병이 필요해지기 전에 지급하고, 상호부조 타임뱅크와 연결하는 간병보험."),
    sections: [{ h: t("My part", "내 몫"), p: t("Senior-friendly UI for the mock-ups (voice, zero-learning, character nudges), controls against moral hazard, and the deck design.", "목업용 시니어 UI(음성, 배우지 않아도 쓰는 설계, 캐릭터 넛지), 도덕적 해이 통제, 장표 디자인.") }],
    shots: [im("db-1.jpg", "Cover", "표지"), im("db-2.jpg", "Part III divider", "3부 표지"), im("db-3.jpg", "Time-bank dashboard mock-up", "타임뱅크 대시보드 목업"), im("db-4.jpg", "Revenue model", "수익 모델")] },
  { id: "hana-youth", no: "C-04", title: t("“Again, Hana”, AI inclusive-finance navigation", "다시, 하나 — AI 포용금융 내비게이션"), date: t("Mar – Apr 2026", "2026.03 – 04"),
    team: t("Hana Youth Finance Talent Project, team of 5", "하나 청년 금융인재 양성 프로젝트, 5인 팀"), result: t("Entered", "참가"),
    summary: t("Redesign the screen after a loan rejection: one-click non-financial data, the reasons for rejection, and products the customer can apply for right away.", "대출 거절 직후 화면을 다시 설계: 비금융 데이터 1클릭 제출, 거절 원인, 바로 신청할 수 있는 상품."),
    sections: [{ h: t("My part", "내 몫"), p: t("Service design and the UI: the three-step post-rejection flow and a six-step credit ladder dashboard. I designed the whole deck myself.", "서비스 디자인과 화면: 거절 직후 3단 흐름과 6단계 신용 사다리 대시보드. 장표는 전부 제가 만들었습니다.") }],
    shots: [im("hana-1.jpg", "Cover", "표지"), im("hana-2.jpg", "Problem definition", "문제 정의"), im("hana-3.jpg", "Day-0 UI after rejection", "거절 직후 화면"), im("hana-4.jpg", "Credit ladder roadmap", "신용 사다리")] },
  { id: "aifrenz", no: "C-03", title: t("Paper and poster: committee-style multi-agent valuation", "논문·포스터: 위원회형 멀티에이전트 가치평가"), date: t("2026", "2026"),
    team: t("AAiCON 2026 (Applied AI conference), first author", "AAiCON 2026(실용인공지능학회), 제1저자"), result: t("Abstract + poster", "초록·포스터 발표"),
    summary: t("Abstract on evaluating deep-tech listed companies with a committee of LLM agents, and a metric (GAA) for whether evidence matches each agent's contribution.", "LLM 에이전트 위원회로 딥테크 상장기업을 평가하고, 근거와 기여도가 맞는지 보는 지표(GAA)를 설계·검증한 초록."),
    sections: [
      { h: t("Paper", "논문"), p: t("A Committee-Based Multi-Agent LLM Framework for Deep-Tech Investment Valuation: Design and Validation of the Grounding-Attribution Alignment (GAA) Metric. Kim Gyuhyeong (first author), Kim Geunwook, Lee Junyeop, Huh Jaewon, Jung Kangmin (corresponding). Raziellabs.", "위원회형 멀티에이전트 LLM 프레임워크 기반 딥테크 상장기업 투자가치 평가: 근거-기여도 일치율(GAA) 지표 설계와 검증. 김규형(제1저자), 김근욱, 이준엽, 허재원, 정강민(교신). 라지엘랩스.") },
      { h: t("Abstract", "초록"), p: t("The value of a listed deep-tech company depends on information that financial statements do not capture, such as patent portfolios, technical competitiveness and order pipelines. Handling all of it with several roles inside a single LLM (Yu et al., 2024; Yang et al., 2024) leads to context contamination, inconsistent explanations and claims that cannot be verified. We propose a hierarchical, committee-style multi-agent framework: five domain agents (Tech, Finance, Macro, Market, Issue) run in parallel and independently on a LangGraph StateGraph; an Auditor, a separate LLM instance, checks each opinion against a factual-match threshold (min_actual_match ≥ 0.75); and a Chair produces the final investment recommendation as a weighted sum across domains. The main contribution is the Grounding-Attribution Alignment (GAA) metric: the Jaccard similarity between the top-K features the Finance Agent cites in its Pydantic structured output and the top-K features by XGBoost SHAP contribution. In an initial experiment on five deep-tech companies in semiconductors, biotech and batteries, the committee structure tended to soften extreme investment signals for the same input, and the Auditor blocked sub-standard opinions from reaching the Chair, giving a structural defence against hallucination.",
        "딥테크 상장기업의 투자가치는 특허 포트폴리오, 기술 경쟁력, 수주 파이프라인 등 재무제표만으로 포착되지 않는 이질적 정보 채널에 의존하며, 이를 단일 대형언어모델(LLM) 내 복수 역할로 처리하는 기존 방식(Yu et al., 2024; Yang et al., 2024)은 context 오염, 설명 불일관성, 검증 불가능성이라는 구조적 한계를 내포한다. 본 연구는 Tech·Finance·Macro·Market·Issue 다섯 개 도메인 전문 에이전트를 LangGraph StateGraph 상에서 병렬·독립 실행하고, 별도 LLM 인스턴스로 구성된 Auditor가 실제정보 일치율(min_actual_match ≥ 0.75) 기준으로 의견서를 검증하며, Chair가 도메인 가중합으로 최종 투자 추천을 산출하는 계층적 위원회형 멀티에이전트 프레임워크를 제안한다. 핵심 기여는 Finance Agent의 Pydantic 구조화 출력에서 추출한 상위 K 피처 집합과 XGBoost SHAP 기여값 기준 상위 K 피처 집합 간 Jaccard 유사도로 정의되는 근거-기여도 일치율(GAA, Grounding-Attribution Alignment) 지표다. 반도체·바이오·이차전지 등 5개 딥테크 기업을 대상으로 한 초기 실험에서, 위원회형 구조는 동일 입력에 대한 극단적 투자 신호를 완화하는 경향을 보였으며 Auditor가 기준 미달 의견서의 Chair 유입을 차단함으로써 할루시네이션에 대한 구조적 방어를 확인하였다.") },
      { h: t("After the abstract", "초록 이후"), p: t("The poster version extends it: Dynamic Model Averaging weights, a three-stage Auditor gate and a backtest on 30 companies (Feb – Oct 2025). Built on AlphaProbe, the bootcamp team project under Selected work.", "포스터판에서 확장: DMA 동적 가중치, Auditor 3단계 검증 게이트, 30개 기업 백테스트(2025.02 – 10). 대표 작업의 알파프로브(부트캠프 팀 프로젝트)를 바탕으로 했습니다.") }],
    shots: [im("aifrenz-2.jpg", "Figure 1 of the abstract: framework structure", "초록 그림 1: 프레임워크 구조도"), im("aifrenz-1.jpg", "Conference poster (90 × 120 cm)", "학회 포스터(90 × 120 cm)")] },
  { id: "hanwha", no: "C-02", title: t("From pay-out to investment: healthcare incentive insurance", "보상을 넘어 투자로 — 헬스케어 인센티브 보험"), date: t("Dec 2025", "2025.12"),
    team: t("Hanwha Life Future Talent Contest, team of 2", "한화생명 Future Talent Contest, 2인 팀"), result: t("Entered", "참가"),
    summary: t("Turn protection insurance into a data-based health incentive model: a data lake, exercise recommendations, sensor-verified activity and a partner API.", "보장성 보험을 데이터 기반 건강 인센티브 모델로: 데이터 레이크, 맞춤 운동 추천, 센서로 인증하는 활동, 제휴사 API."),
    sections: [{ h: t("My part", "내 몫"), p: t("Technology stack and risk framework (fairness audit, anonymisation, support for the digitally excluded), and the design of the whole deck.", "기술 스택과 리스크 관리(알고리즘 공정성 감사, 익명화, 디지털 소외계층 지원), 전체 장표 디자인.") }],
    shots: [im("hanwha-1.jpg", "Key message", "핵심 메시지"), im("hanwha-2.jpg", "Solution structure", "해결 방안 구조"), im("hanwha-3.jpg", "Technology stack", "기술 스택")] },
  { id: "hsbc", no: "C-01", title: t("NextMedi Plan"), date: t("Apr 2025", "2025.04"),
    team: t("HSBC Life Innovation Competition 2025, team iSure", "HSBC Life Innovation Competition 2025, 팀 iSure"), result: t("Entered", "참가"),
    summary: t("A retirement product for chronic-disease costs in Hong Kong, with a gamified app for health habits.", "홍콩 고령층 질환 치료비를 겨냥한 은퇴 보험 상품에, 건강 습관을 게임처럼 쌓게 하는 앱 전략을 붙였습니다."),
    sections: [{ h: t("My part", "내 몫"), p: t("Gamification strategy, the colour palette and layout of the proposal, and sending the team's submission.", "게이미피케이션 전략, 제안서 색과 배치, 팀 제출.") }],
    shots: [im("hsbc-1.jpg", "Proposal, page 1", "제안서 1쪽"), im("hsbc-2.jpg", "Proposal, page 2", "제안서 2쪽")] }
];
