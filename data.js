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
        summary: t("Where the line starts. Korean is my first language.", "한국어가 모국어입니다.") }
    ]
  },
  {
    id: "switzerland", lane: "ch", city: t("Switzerland", "스위스"), when: t("Grades 3–5", "초3–5"),
    place: t("Gland, on Lake Geneva", "제네바 호숫가, 글랑"),
    intro: t("First move abroad. Three years of primary school in an international school.", "처음으로 한국을 떠났습니다. 국제학교에서 초등학교 3년을 보냈습니다."),
    files: [
      { id: "lacote", no: "C-01", title: t("La Côte International School"), date: t("Grades 3–5", "초3–5"),
        place: t("Gland, Switzerland", "스위스 글랑"),
        summary: t("Grades 3 to 5, my first school outside Korea.", "초등학교 3–5학년을 다닌 국제학교입니다.") }
    ]
  },
  {
    id: "qingdao", lane: "qd", city: t("Qingdao", "칭다오"), when: t("Grades 6–8", "초6–중2"),
    place: t("Qingdao, China", "중국 칭다오"),
    intro: t("Grades 6 to 8 at an international school. Chinese was a required class; I still study it.", "초6부터 중2까지 국제학교를 다녔습니다. 중국어가 필수였고, 지금도 공부합니다."),
    files: [
      { id: "qdschool", no: "Q-01", title: t("International school, Qingdao", "칭다오 국제학교"), date: t("Grades 6–8", "초6–중2"),
        summary: t("Chinese as a required subject, about HSK level 4 at the time.", "중국어 수업이 필수였고, 당시 HSK 4급 수준이었습니다.") }
    ]
  },
  {
    id: "jeju-again", lane: "kr", city: t("Jeju, again", "다시, 제주"), when: t("Middle school", "중학교"),
    place: t("Jeju, Korea", "한국 제주"),
    intro: t("Came home after Qingdao and finished middle school in a Korean school before leaving for Paris.", "칭다오에서 돌아와 한국 학교에서 중학교를 마치고 파리로 떠났습니다."),
    files: [
      { id: "shinsung", no: "K-02", title: t("Shinsung Girls' Middle School", "신성여자중학교"), date: t("Middle school", "중학교"),
        place: t("Jeju, Korea", "한국 제주"),
        summary: t("Back in the Korean school system, between Qingdao and Paris.", "칭다오에서 돌아와 다닌 한국 중학교입니다.") }
    ]
  },
  {
    id: "paris", lane: "pa", city: t("Paris", "파리"), when: t("2020–2023", "2020–2023"),
    place: t("ICS Paris", "ICS Paris"),
    intro: t("Finished school in English and French: the IB Diploma, and French to DELF B2.", "영어와 프랑스어로 학교를 마쳤습니다. IB 디플로마, 프랑스어 DELF B2."),
    files: [
      { id: "ib", no: "P-01", title: t("IB Diploma", "IB 디플로마"), date: t("May 2023", "2023.05"), place: t("ICS Paris"),
        summary: t("Higher Level: Korean A, English B, Business Management.", "HL 과목: 한국어 A, 영어 B, 경영.") },
      { id: "delf", no: "P-02", title: t("DELF B2"), date: t("Aug 2022", "2022.08"),
        summary: t("French, upper intermediate.", "프랑스어 중상급.") },
      { id: "tutoring", no: "P-03", title: t("Tutoring club and clean-up day", "튜터링 클럽과 클린업 데이"), date: "2021–2023",
        summary: t("Tutoring club at ICS Paris (2022–2023); World Clean-up Day volunteer with UNESCO Paris (2021).", "ICS Paris 튜터링 클럽(2022–2023), UNESCO 파리 World Clean-up Day 봉사(2021).") }
    ]
  },
  {
    id: "hongkong", lane: "hk", city: t("Hong Kong", "홍콩"), when: t("2023–2025", "2023–2025"),
    place: t("HKUST, years one and two", "HKUST 1, 2학년"),
    intro: t("Started a BBA at HKUST and chose Information Systems. Most of what I learned came from running things: a finance society, an iGEM team's budget, a computer lab.", "HKUST 경영대에 입학해 정보시스템을 전공했습니다. 수업 외에는 금융 학회 운영, iGEM 팀 예산 관리, 컴퓨터랩 조교를 했습니다."),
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
    intro: t("Took a semester off from HKUST to build real things: an 829-hour bootcamp, then an internship in Seoul where my work ran in production.", "실제로 쓰이는 것을 만들어 보고 싶어 한 학기 휴학했습니다. 829시간 부트캠프를 마치고, 서울의 스타트업에서 인턴을 했습니다."),
    files: [
      { id: "pipeline", no: "S-01", title: t("Event research pipeline", "이벤트 리서치 파이프라인"), date: t("Jul – Oct 2026", "2026.07 – 10"),
        team: t("OAO Corp. internship, owned end to end", "OAO 인턴, 처음부터 끝까지 담당"),
        summary: t("Agent pipeline that finds events and loads them into OAO's production database without manual data entry.", "대회·행사 정보를 자동으로 찾아 OAO 서비스 DB에 넣는 에이전트 파이프라인입니다."),
        sections: [
          { h: t("What", "무엇"), p: t("Finds competitions and events, enriches them with organizer details, and loads them into the production database. Stages: discover → enrich → org-enrich → adjudicate.", "대회·행사를 찾고, 주최사 정보를 보강하고, 검토를 거쳐 서비스 DB에 넣습니다(discover → enrich → org-enrich → adjudicate).") },
          { h: t("How", "어떻게"), li: [
            t("The LLM only proposes; code independently checks whether a change may be written.", "LLM이 만든 결과는 DB에 넣기 전에 코드로 한 번 더 검사합니다."),
            t("Report numbers come from code, not the model's own summary.", "리포트의 숫자는 LLM이 아니라 코드가 집계합니다."),
            t("Started as an n8n workflow, then rebuilt as a scheduled Python pipeline.", "처음에는 n8n으로 만들었고, 나중에 정해진 시간에 도는 Python 파이프라인으로 다시 만들었습니다."),
            t("A fix counted as done only after the job ran cleanly several days in a row.", "며칠 연속 정상으로 도는 것을 확인한 뒤 완료로 처리했습니다.") ] },
          { h: t("Role", "역할"), p: t("Design, implementation, production rollout and the operations hand-over document.", "설계, 개발, 서비스 이관, 운영 인계 문서 작성을 맡았습니다.") }
        ],
        tags: ["Python", "LLM APIs", "cron", "n8n", "Claude Code"],
        links: [{ href: "writing/oao-internship.html", label: t("Write-up: four months at OAO", "글: OAO에서의 넉 달") }], private: t("Company code, not public.", "회사 코드라 공개하지 않습니다.") },
      { id: "wiki", no: "S-02", title: t("Team wiki and agent rules", "팀 위키와 에이전트 규칙"), date: t("Aug – Oct 2026", "2026.08 – 10"),
        team: t("OAO Corp. internship", "OAO 인턴"),
        summary: t("An LLM-maintained team wiki, then rules for the company's AI agents enforced in code rather than left as a document.", "LLM이 관리하는 팀 지식 위키와, 회사 AI 에이전트가 지켜야 할 규칙을 코드로 검사하는 장치입니다."),
        sections: [
          { h: t("Wiki", "위키"), p: t("Wrote the proposal and first prototype, designed and validated the git sync policy, built the skills and collection scripts, and ran the company-wide onboarding. The team lead owned the final design.", "도입 제안서와 첫 시제품, git 동기화 정책 설계와 검증, 수집 스크립트 개발, 전 직원 온보딩을 맡았습니다. 전체 설계는 팀 리드가 했습니다.") },
          { h: t("Constitution", "헌법"), p: t("Design, testing and implementation, with direction and approval from the team lead. Tested with dilemma questions whether rule wording changes model decisions; built a sandbox with deny rules, a git check that only humans edit the rules, per-agent budgets and a read-only dry run on real data.", "설계·검증·개발을 맡았고 방향과 승인은 팀 리드가 했습니다. 판단이 갈리는 문항으로 규칙이 실제로 에이전트 판단을 바꾸는지 시험했습니다. 금지 규칙, 규칙 파일을 사람만 고쳤는지 보는 검사, 에이전트별 비용 한도, 실데이터를 읽기만 하는 시험 실행 환경을 만들었습니다.") },
          { h: t("Outcome", "결과"), p: t("Reported the results as they were: the rules changed judgment only on company-specific questions. Shared the draft company-wide before the internship ended.", "규칙은 회사 고유 기준이 걸린 문항에서만 효과가 있었고, 이 결과를 그대로 공유했습니다. 인턴이 끝나기 전에 초안을 전 직원에게 공유했습니다.") }
        ],
        tags: ["Obsidian", "Git hooks", "Python", "Claude Code"], private: t("Company work, not public.", "회사 작업이라 공개하지 않습니다.") },
      { id: "alphaprobe", no: "S-03", title: t("AlphaProbe", "알파프로브"), date: t("Apr – May 2026", "2026.04 – 05"),
        team: t("Multicampus bootcamp, team of 4, team lead", "멀티캠퍼스 부트캠프, 4인 팀, 팀장"),
        big: t("30 → 3 min", "30분 → 3분"), bigNote: t("to collect, analyse and write one company report", "기업 1곳 수집·분석·보고서 작성"),
        summary: t("Committee-style multi-agent LLM system that evaluates 30 Korean semiconductor companies. “Best Project Team”, and I was named “Best Project Trainee”.", "국내 반도체 상장사 30곳을 여러 LLM 에이전트가 나눠 평가하는 시스템입니다. 프로젝트 최우수팀, 개인 최우수 훈련생으로 선정됐습니다."),
        sections: [
          { h: t("How", "어떻게"), p: t("Domain agents analyse, an Auditor checks, a Chair combines. Agent weights are updated with Dynamic Model Averaging (DMA).", "분야별 에이전트가 분석하면 검증 에이전트(Auditor)가 확인하고, 종합 에이전트(Chair)가 결론을 냅니다. 에이전트별 가중치는 DMA로 매달 조정합니다.") },
          { h: t("My part", "내 몫"), li: [
            t("Owned the Market and Issue agents; extended Market from 5 to 30 companies with automatic DART code mapping.", "Market·Issue 에이전트를 맡았습니다. DART 기업 코드를 자동으로 연결해 분석 대상을 5곳에서 30곳으로 늘렸습니다."),
            t("Flagged look-ahead bias (no date cut-off) and added a cut-off.", "분석 시점 이후의 데이터가 섞이는 문제(look-ahead bias)를 찾아 날짜 기준을 넣었습니다."),
            t("Backtest: DMA momentum +39% vs +19% simple momentum, before transaction costs. Against equal-weight buy-and-hold over seven months it trailed by 1.5 pp; the write-up explains why I no longer lead with the first number.", "백테스트에서 DMA 전략은 +39%, 단순 모멘텀은 +19%였습니다(거래 비용 제외). 다만 같은 기간 30곳을 똑같이 나눠 들고 있었을 때보다 1.5%p 낮았습니다. 자세한 내용은 회고 글에 있습니다."),
            t("First author of an abstract proposing an evidence–contribution agreement (GAA) metric.", "근거-기여도 일치율(GAA) 지표를 제안한 학회 초록의 제1저자입니다.") ] },
          { h: t("After", "이후"), p: t("The same team adapted it for the JB Financial Group contest, with me as PM.", "같은 팀이 JB금융그룹 공모전용으로 확장했고 저는 PM을 맡았습니다.") }
        ],
        tags: ["Python", "LangGraph", "OpenAI API", "Gemini API", "DART API", "SQLite"],
        links: [{ href: "writing/alphaprobe-reread.html", label: t("Write-up: AlphaProbe, re-read", "글: 알파프로브 다시 읽기") }, { href: "https://github.com/Giana0412/jbproject", label: t("github.com/Giana0412/jbproject") }] },
      { id: "bootcamp", no: "S-04", title: t("Multicampus bootcamp", "멀티캠퍼스 부트캠프"), date: t("Dec 2025 – Jun 2026", "2025.12 – 2026.06"),
        team: t("Financial Data Analysis, 829 hours", "금융데이터분석, 829시간"),
        summary: t("Statistics, machine learning, time series, NLP, LLM agents (LangChain, LangGraph), quant strategy, recommender systems.", "통계, 머신러닝, 시계열, NLP, LLM 에이전트(LangChain, LangGraph), 퀀트 전략, 추천시스템.") },
      { id: "oao", no: "S-05", title: t("OAO Corp. internship", "OAO 인턴십"), date: t("Jun – Oct 2026", "2026.06 – 10"),
        team: t("Product Staff (Intern)", "Product Staff (인턴)"),
        summary: t("Full-time in Seoul over the summer, then remote part-time from Hong Kong from mid-September. AI and automation for the team.", "여름에는 서울 사무실에서 풀타임으로, 9월 중순부터는 홍콩에서 원격 파트타임으로 일했습니다. AI·자동화 업무를 맡았습니다."),
        links: [{ href: "writing/oao-internship.html", label: t("Write-up: four months at OAO", "글: OAO에서의 넉 달") }] },
      { id: "quant", no: "S-06", title: t("quant_auto"), date: t("Aug 2026 –", "2026.08 –"),
        team: t("Personal project, built and run alone", "개인 프로젝트, 혼자 만들고 운영"),
        summary: t("Market-research pipeline that runs every morning and sends a Telegram briefing before the Korean market opens.", "매일 아침 한국 증시 개장 전에 시장 브리핑을 텔레그램으로 보내 주는 개인 리서치 파이프라인입니다."),
        sections: [
          { h: t("What's in it", "들어 있는 것"), li: [
            t("Sector and style rotation, screening and a model book: 5–7 stocks with correlation filters and position caps until Nov 2026, equal weight since.", "섹터·스타일 흐름, 종목 선별, 모의 포트폴리오를 다룹니다. 모의 포트폴리오는 2026년 11월까지 5–7종목이었고, 지금은 같은 비중으로 나눠 담습니다."),
            t("Paper tracking that records and scores its own calls.", "제 판단을 기록해 두고 나중에 맞았는지 채점합니다."),
            t("After a silent failure, evening jobs chained in order with timeouts and locks, and a watchdog outside the chain.", "저녁 작업이 오류 없이 멈춰 버린 일이 있어서, 작업을 순서대로 돌게 묶고 멈추면 따로 알림이 오게 했습니다."),
            t("Withdrew a backtest-based parameter choice when 12 samples swung with window alignment.", "표본이 12회뿐이라 기간을 조금만 바꿔도 결과가 달라져서, 백테스트로 골랐던 설정값의 근거를 거둬들였습니다.") ] },
          { h: t("Nov 2026: testing my own signals", "2026.11 신호 검증"), p: t("Tested nine return signals on S&P 500 stocks and ETFs with decision rules written before running, sealed test periods and multiple-testing correction. Eight were negative. The briefing's stock and ETF rankings trailed equal weight by 3–7 percentage points a year, so they are now information only and the model book is equal weight. The one positive, volatility forecasting, moved into risk-lab.", "S&P 500 종목과 ETF의 수익 신호 9개를 검증했습니다. 판정 기준을 먼저 정하고, 시험 구간은 끝까지 보지 않고 남겨 두었습니다. 8개는 효과가 없었습니다. 브리핑의 종목·ETF 순위는 똑같이 나눠 사는 것보다 연 3~7%p 낮아서 지금은 참고용으로만 보여 줍니다. 효과가 있었던 변동성 예측은 별도 프로젝트(risk-lab)로 옮겼습니다.") }
        ],
        tags: ["Python", "Shell", "launchd", "yfinance", "gs-quant", "Telegram"],
        links: [{ href: "writing/signal-validation.html", label: t("Write-up: what didn't work, and why", "글: 무엇이 안 됐고 왜") }, { href: "https://github.com/Giana0412/quant_auto", label: t("github.com/Giana0412/quant_auto") }] },
      { id: "mirae", no: "S-07", title: t("Disclosure Q&A agent", "공시 Agent"), date: t("Jul – Sep 2026", "2026.07 – 09"),
        team: t("Mirae Asset Securities AI Festival, team of 2", "미래에셋증권 AI Festival, 2인 팀"),
        summary: t("Answers questions about Korean corporate filings with the supporting filing attached, keeping invented numbers out.", "기업 공시에 대한 질문에 근거 공시를 붙여 답하는 에이전트입니다. 답에 없는 숫자가 들어가지 않게 만들었습니다."),
        sections: [
          { h: t("Key decision", "핵심 판단"), p: t("About a quarter of the corpus amended other filings, so filings were modelled as a time-ordered ledger of facts. Code fixes the evidence and numbers; the LLM only writes the prose.", "공시의 약 4분의 1이 앞선 공시를 고치는 정정 공시여서, 어떤 정보가 언제부터 유효한지 날짜별로 정리해 저장했습니다. 근거와 숫자는 코드로 찾고, 문장만 LLM이 씁니다.") },
          { h: t("My part", "내 몫"), li: [
            t("Planning and PM: scope, feature spec, meetings.", "기획과 PM: 범위 정의, 기능명세서, 회의 진행."),
            t("Deterministic layer: correction chains, a SQLite ledger with “known on” and “effective on” dates, full-text search, an evaluation API server.", "데이터 처리 부분 개발: 정정 공시 연결, 날짜별 정보를 담은 SQLite DB, 전문 검색, 평가용 API 서버."),
            t("QA before submission: rebuilt the teammate's branch from scratch and fixed answer bugs.", "제출 전 QA: 팀원 코드를 처음부터 다시 빌드해 확인하고 답변 오류를 고쳤습니다.") ] }
        ],
        tags: ["Python", "SQLite FTS5", "HyperCLOVA X", "Docker"], private: t("Repository is private.", "저장소는 비공개입니다.") },
      { id: "breathin", no: "S-08", title: t("Breathin"), date: t("Jul – Sep 2026", "2026.07 – 09"),
        team: t("Korea Tourism Organization data contest, team of 4", "한국관광공사 관광데이터 공모전, 4인 팀"),
        summary: t("Outdoor travel app for trails reachable by public transport, with missions and badges.", "대중교통으로 갈 수 있는 산·숲길을 추천하고, 미션과 배지로 방문을 이끄는 앱입니다."),
        sections: [
          { h: t("My part", "내 몫"), li: [
            t("Service planner: final feature spec, reward policy, per-screen requirements, 30-mission dataset.", "서비스 기획: 최종 기능명세서, 보상 정책, 화면별 요구사항, 미션 데이터 30개."),
            t("Tested every backend API, fixed bugs, deployed to AWS EC2.", "백엔드 API 전수 테스트와 버그 수정, AWS EC2 배포."),
            t("Switched to a web release when app review needed a location-service filing.", "앱 심사에 위치정보 신고가 필요해져서 웹으로 출시했습니다.") ] }
        ],
        tags: ["Expo", "TypeScript", "Spring Boot", "MySQL", "AWS EC2"], private: t("Repository is private.", "저장소는 비공개입니다.") },
      { id: "jungo", no: "S-09", title: t("Chatbot consistency test", "챗봇 일관성 실험"), date: t("Jun 2026", "2026.06"),
        summary: t("A GPT-4o character bot tested on 30 automated scenarios, scored consistent / awkward / broken (67% / 30% / 3%), iterated v1 → v3.", "GPT-4o 캐릭터 챗봇을 30개 시나리오로 자동 테스트해 일관 / 어색 / 붕괴(67% / 30% / 3%)로 집계하고 v1 → v3로 고쳤습니다."),
        links: [{ href: "https://github.com/Giana0412/jungo-chatbot", label: t("github.com/Giana0412/jungo-chatbot") }] },
      { id: "backtest", no: "S-10", title: t("Multi-agent quant backtesting", "멀티에이전트 퀀트 백테스팅"), date: t("Mar 2026", "2026.03"),
        summary: t("Natural-language strategy → generated backtest → analysis → human-approved improvement → report.", "말로 적은 투자 전략을 백테스트 코드로 바꿔 실행하고, 결과 분석과 사람 승인을 거쳐 리포트를 만듭니다.") }
    ]
  },
  {
    id: "hongkong-now", lane: "hk", city: t("Hong Kong, again", "다시, 홍콩"), when: t("2026 –", "2026 –"),
    place: t("HKUST, final year", "HKUST 마지막 학년"),
    intro: t("Back at HKUST for the last stretch, teaching a coding lab and building on my own again.", "2026년 가을 HKUST에 복학했습니다. 코딩 수업 조교를 하면서 개인 프로젝트와 공모전을 이어 가고 있습니다."),
    files: [
      { id: "aurora", no: "H-11", title: t("Aurora Decision Desk"), date: t("Nov 2026", "2026.11"),
        team: t("AX Talent War round 1, Samil PwC case, solo", "AX인재전쟁 1회차, 삼일PwC 출제, 개인 참가"),
        big: t("Top 10%", "상위 10%"), bigNote: t("of 2,916 entrants", "참가자 2,916명 중"),
        summary: t("Approval tool for sales-incentive payouts: the rule engine calculates, AI explains, people approve.", "판매장려금 지급을 승인하는 도구입니다. 금액은 규칙으로 계산하고, AI가 근거를 설명하고, 담당자가 최종 승인합니다."),
        sections: [
          { h: t("Checks", "검증"), li: [
            t("AI text that cites a number or source the engine did not produce is discarded and replaced by a template (61 of 61 passed).", "계산 결과에 없는 숫자나 근거를 쓴 AI 문안은 버리고 정해 둔 문안을 씁니다(61건 모두 통과)."),
            t("63 golden tests fix the key figures; source CSVs are pinned by sha256.", "정답을 고정한 테스트 63개로 핵심 숫자를 확인하고, 원본 파일이 바뀌면 알 수 있게 했습니다.") ] },
          { h: t("My part", "내 몫"), p: t("A Claude Code agent wrote most of the code. I set the design rules, approved each checkpoint, defined the decision logic and checked the results.", "코드 대부분은 Claude Code가 썼습니다. 저는 설계 규칙과 판정 기준을 정하고, 단계마다 결과를 확인해 승인했습니다.") }
        ],
        tags: ["Node.js", "Postgres", "Anthropic API", "Claude Code"],
        links: [
          { href: "aurora-decision-desk.html", label: t("Read the case study", "케이스 스터디") },
          { href: "https://aurora-decision-desk-pvfi.axhub.app", label: t("Live app", "배포 앱") },
          { href: "https://axacademy.ai/axwar/cert/KYoa614kNjyVQr7mn4xbeoec", label: t("Certificate", "인증서") } ] },
      { id: "bloomberg", no: "H-12", title: t("Trading team chart app", "트레이딩 팀 차트 앱"), date: t("Sep – Nov 2026", "2026.09 – 11"),
        team: t("Bloomberg Trading Challenge, team of 3", "Bloomberg Trading Challenge, 3인 팀"),
        summary: t("Streamlit app for my team: charts with stop levels, portfolio tracker, earnings radar, news summaries and a chatbot.", "팀이 함께 쓴 Streamlit 앱입니다. 손절가 차트, 포트폴리오 현황, 실적 발표 일정, 뉴스 요약, 챗봇이 있습니다."),
        sections: [
          { h: t("Notes", "메모"), li: [
            t("Trades told to the chatbot reach Google Sheets only after a person confirms.", "챗봇으로 입력한 거래는 사람이 확인한 뒤에만 Google Sheets에 기록됩니다."),
            t("Turned team decisions into screener rules (universe, sector caps, 5–7 positions) and kept a decision log.", "팀이 정한 기준(대상 종목, 섹터별 상한, 5–7종목)을 선별 규칙으로 옮기고 결정 기록을 남겼습니다.") ] }
        ],
        tags: ["Python", "Streamlit", "Google Sheets", "Gemini API"],
        links: [{ href: "https://github.com/Giana0412/bloomberg-chart-app", label: t("github.com/Giana0412/bloomberg-chart-app") }] }
    ]
  },
  {
    id: "manulife", lane: "hk", next: true, city: t("Manulife", "Manulife"), when: t("Jan – Jul 2027", "2027.01 – 07"),
    place: t("Next stop · Hong Kong", "다음 정거장 · 홍콩"),
    intro: t("Co-op in the Tech Placement Program, Digital Platforms. Then graduation in December 2027.", "Tech Placement Program 인턴(Co-op), Digital Platforms. 이후 2027년 12월 졸업."),
    files: [
      { id: "manulife-coop", no: "N-01", title: t("Manulife Co-op", "Manulife 인턴"), date: t("Jan – Jul 2027", "2027.01 – 07"),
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
    summary: t("500 Google Play reviews (Korea and global): sentiment, complaint categories and a Korea vs global comparison. Monetisation and ads made up about 40% of negative reviews.", "구글 플레이 리뷰 500건(한국·글로벌)을 모아 감성, 불만 유형, 한국과 글로벌의 차이를 분석했습니다. 부정 리뷰의 약 40%가 과금·광고 불만이었습니다."),
    tags: ["Python", "pandas", "google-play-scraper"],
    shots: [im("zepeto-1.jpg", "Analysis poster", "분석 포스터")] },
  { id: "langchain", no: "C-10", title: t("“Gyeot”, a go-between agent for parents and children", "곁: 부모와 자식 사이의 안부 에이전트"), date: t("Dec 2026", "2026.12"),
    team: t("LangChain Personal Agent Hackathon, solo", "LangChain Personal Agent Hackathon, 1인 팀"),
    summary: t("An agent that checks in with a parent who lives far away every day, and tells the child only when unusual signs (meals, sleep, repeated questions) last several days.", "멀리 사는 부모님과 매일 안부를 주고받고, 식사·잠·같은 질문 반복 같은 신호가 며칠 이어질 때만 자식에게 알리는 에이전트."),
    sections: [{ h: t("My part", "내 몫"), p: t("Chose the theme, turned the concept from one-way monitoring into a go-between for two people who hide things from each other, set the data rule (fully synthetic, because the repo is public) and chose the models. Two Claude Code sessions did the implementation and experiments.", "주제를 정하고, 부모를 지켜보는 서비스에서 서로 걱정을 숨기는 두 사람을 이어 주는 서비스로 방향을 바꿨습니다. 공개 저장소라 데이터는 모두 가상으로 만들었고, 모델을 골랐습니다. 개발과 실험은 Claude Code와 함께 했습니다.") }] },
  { id: "bemyagent", no: "C-09", title: t("Family-event assistant", "경조사 비서"), date: t("Dec 2026", "2026.12"),
    team: t("Be My Agent contest (Kakao), solo", "Be My Agent 공모전(카카오), 개인"),
    summary: t("Paste a wedding or funeral notice; the agent pulls out date and place, then suggests an amount and a card message from your give-and-take ledger and per-relationship rules.", "청첩장·부고 문자를 붙여 넣으면 일정과 장소를 정리하고, 그동안 주고받은 기록과 관계에 맞춰 금액과 인사 문구를 제안하는 에이전트입니다."),
    sections: [{ h: t("My part", "내 몫"), p: t("Interviewed six people, cut the human decisions down to three (attend, final amount, approve transfer), and set the amount rules and features. Claude wrote the rule code and built the demo.", "6명을 인터뷰하고, 사람이 내릴 결정을 참석·최종 금액·송금 승인 셋으로 줄였습니다. 금액 규칙과 기능은 제가 정했고, 규칙 코드와 시연은 Claude가 만들었습니다.") }] },
  { id: "kwater", no: "C-08", title: t("Site-photo hazard agent", "현장 사진 위험요인 에이전트"), date: t("Nov – Dec 2026", "2026.11 – 12"),
    team: t("5th K-water AI Competition, solo", "제5회 K-water AI 경진대회, 개인"),
    summary: t("From a construction-site photo, classify the hazard and write the evidence, prevention steps and legal source. 70% of the score is Macro F1.", "공사 현장 사진을 보고 위험 유형을 분류하고, 근거·예방수칙·관련 법령을 쓰는 대회입니다."),
    sections: [{ h: t("How I worked", "일한 방식"), li: [
      t("Changed one thing per submission and wrote down beforehand how I'd read the result.", "제출마다 한 가지만 바꾸고, 결과를 어떻게 읽을지 미리 적었습니다."),
      t("A diagnostic submission with empty text split the score and showed classification was the bottleneck.", "설명 글을 비운 채 제출해 점수를 나눠 보고, 분류 정확도를 먼저 고쳐야 한다는 걸 확인했습니다."),
      t("Trained on Colab and RunPod with Claude Code; final public score 63.81.", "Colab과 RunPod GPU에서 Claude Code와 함께 모델을 학습했습니다.") ] }] },
  { id: "hana-sec", no: "C-07", title: t("Loss preview before you order", "주문 전 손실 미리보기"), date: t("Nov 2026", "2026.11"),
    team: t("Hana Securities youth finance idea contest, solo", "하나증권 청년 금융아이디어 공모전, 개인"),
    summary: t("Before a risky order, show in won what the worst past month would do to this order.", "위험한 주문을 넣기 직전에, 과거 가장 나빴던 한 달이 다시 오면 얼마를 잃을 수 있는지 금액으로 보여 주는 기능입니다."),
    sections: [{ h: t("Where it came from", "출발점"), p: t("The calculation is my own VaR and stress-test work, rewritten for beginners. I disclosed which parts AI drafted.", "제가 만든 위험 측정(VaR·스트레스 테스트) 계산을 투자 입문자가 이해할 수 있는 말로 바꿨습니다. AI를 쓴 부분은 기획서에 밝혔습니다.") }] },
  { id: "cathay", no: "C-06", title: t("Cathay Guardian"), date: t("Sep – Oct 2026", "2026.09 – 10"),
    team: t("Cathay Hackathon 2026, team of 5", "Cathay Hackathon 2026, 5인 팀"),
    summary: t("Families follow a traveller's check-in, boarding, landing and baggage through app alerts. Location is never shared, and tracking ends at landing.", "혼자 비행기를 타는 가족의 체크인·탑승·착륙·수하물 단계를 앱 알림으로 알려 주는 서비스입니다. 위치는 공유하지 않고, 착륙하면 알림이 끝납니다."),
    sections: [{ h: t("My part", "내 몫"), li: [
      t("Ran the team's meetings from day two: agendas, recorded calls, minutes with owners and deadlines.", "합류 다음 날부터 회의를 맡아 안건, 녹음, 담당자와 기한이 적힌 회의록을 정리했습니다."),
      t("Pricing and the group plan, with rules against abuse; the numbers on slides 13–17.", "요금과 단체 요금제, 악용을 막는 규칙을 설계하고 덱 13–17장의 숫자를 계산했습니다.") ] }],
    shots: [im("cathay-1.jpg", "Team deck: cover", "팀 덱: 표지"), im("cathay-2.jpg", "Team deck: the solution", "팀 덱: 해결책"),
      im("cathay-3.jpg", "My part: how Guardian creates value", "내 파트: Guardian이 만드는 가치"), im("cathay-4.jpg", "My part: three-year member target", "내 파트: 3년 회원 목표"),
      im("cathay-5.jpg", "My part: payback by 2030", "내 파트: 2030년 회수"), im("cathay-6.jpg", "One-pager", "원페이저")] },
  { id: "db", no: "C-05", title: t("Elastic Care, parametric care insurance", "Elastic Care: 파라메트릭 간병보험"), date: t("Jun 2026", "2026.06"),
    team: t("16th DB Insurance & Finance Contest, team IT-DA", "제16회 DB 보험금융공모전, 팀 잇다"),
    summary: t("Detect the golden time of frailty with AI and pay out before care is needed, linked to a time-bank for mutual help.", "AI로 노쇠 신호를 일찍 감지해 간병이 필요해지기 전에 보험금을 주고, 이웃끼리 돕는 타임뱅크와 연결한 간병보험입니다."),
    sections: [{ h: t("My part", "내 몫"), p: t("Senior-friendly UI for the mock-ups (voice, zero-learning, character nudges), controls against moral hazard, and the deck design.", "어르신용 화면 목업(음성 입력, 배우지 않아도 쓰는 구성, 캐릭터 안내), 보험 악용 방지 장치, 장표 디자인을 맡았습니다.") }],
    shots: [im("db-1.jpg", "Cover", "표지"), im("db-2.jpg", "Part III divider", "3부 표지"), im("db-3.jpg", "Time-bank dashboard mock-up", "타임뱅크 대시보드 목업"), im("db-4.jpg", "Revenue model", "수익 모델")] },
  { id: "hana-youth", no: "C-04", title: t("“Again, Hana”, AI inclusive-finance navigation", "다시, 하나: AI 포용금융 안내 서비스"), date: t("Mar – Apr 2026", "2026.03 – 04"),
    team: t("Hana Youth Finance Talent Project, team of 5", "하나 청년 금융인재 양성 프로젝트, 5인 팀"),
    summary: t("Redesign the screen after a loan rejection: one-click non-financial data, the reasons for rejection, and products the customer can apply for right away.", "대출이 거절된 직후 화면을 다시 설계했습니다. 비금융 정보를 한 번에 제출하고, 거절 이유를 확인하고, 바로 신청할 수 있는 상품을 안내합니다."),
    sections: [{ h: t("My part", "내 몫"), p: t("Service design and the UI: the three-step post-rejection flow and a six-step credit ladder dashboard. I designed the whole deck myself.", "서비스 디자인과 화면 설계를 맡았습니다. 거절 직후 3단계 흐름과, 신용이 쌓이는 과정을 6단계로 보여 주는 대시보드를 만들었습니다. 장표는 전부 제가 만들었습니다.") }],
    shots: [im("hana-1.jpg", "Cover", "표지"), im("hana-2.jpg", "Problem definition", "문제 정의"), im("hana-3.jpg", "Day-0 UI after rejection", "거절 직후 화면"), im("hana-4.jpg", "Credit ladder roadmap", "신용 사다리")] },
  { id: "aifrenz", no: "C-03", title: t("Paper and poster: committee-style multi-agent valuation", "논문·포스터: 멀티에이전트 LLM 기업가치 평가"), date: t("2026", "2026"),
    team: t("AAiCON 2026 (Applied AI conference), first author", "AAiCON 2026(실용인공지능학회), 제1저자"),
    summary: t("Abstract on evaluating deep-tech listed companies with a committee of LLM agents, and a metric (GAA) for whether evidence matches each agent's contribution.", "여러 LLM 에이전트가 딥테크 상장기업을 나눠 평가하고, 에이전트가 든 근거가 실제 판단과 맞는지 보는 지표(GAA)를 제안한 학회 초록입니다."),
    sections: [
      { h: t("Paper", "논문"), p: t("A Committee-Based Multi-Agent LLM Framework for Deep-Tech Investment Valuation: Design and Validation of the Grounding-Attribution Alignment (GAA) Metric. Kim Gyuhyeong (first author), Kim Geunwook, Lee Junyeop, Huh Jaewon, Jung Kangmin (corresponding). Raziellabs.", "위원회형 멀티에이전트 LLM 프레임워크 기반 딥테크 상장기업 투자가치 평가: 근거-기여도 일치율(GAA) 지표 설계와 검증. 김규형(제1저자), 김근욱, 이준엽, 허재원, 정강민(교신). 라지엘랩스.") },
      { h: t("Abstract", "초록"), p: t("The value of a listed deep-tech company depends on information that financial statements do not capture, such as patent portfolios, technical competitiveness and order pipelines. Handling all of it with several roles inside a single LLM (Yu et al., 2024; Yang et al., 2024) leads to context contamination, inconsistent explanations and claims that cannot be verified. We propose a hierarchical, committee-style multi-agent framework: five domain agents (Tech, Finance, Macro, Market, Issue) run in parallel and independently on a LangGraph StateGraph; an Auditor, a separate LLM instance, checks each opinion against a factual-match threshold (min_actual_match ≥ 0.75); and a Chair produces the final investment recommendation as a weighted sum across domains. The main contribution is the Grounding-Attribution Alignment (GAA) metric: the Jaccard similarity between the top-K features the Finance Agent cites in its Pydantic structured output and the top-K features by XGBoost SHAP contribution. In an initial experiment on five deep-tech companies in semiconductors, biotech and batteries, the committee structure tended to soften extreme investment signals for the same input, and the Auditor blocked sub-standard opinions from reaching the Chair, giving a structural defence against hallucination.",
        "딥테크 상장기업의 투자가치는 특허 포트폴리오, 기술 경쟁력, 수주 파이프라인 등 재무제표만으로 포착되지 않는 이질적 정보 채널에 의존하며, 이를 단일 대형언어모델(LLM) 내 복수 역할로 처리하는 기존 방식(Yu et al., 2024; Yang et al., 2024)은 context 오염, 설명 불일관성, 검증 불가능성이라는 구조적 한계를 내포한다. 본 연구는 Tech·Finance·Macro·Market·Issue 다섯 개 도메인 전문 에이전트를 LangGraph StateGraph 상에서 병렬·독립 실행하고, 별도 LLM 인스턴스로 구성된 Auditor가 실제정보 일치율(min_actual_match ≥ 0.75) 기준으로 의견서를 검증하며, Chair가 도메인 가중합으로 최종 투자 추천을 산출하는 계층적 위원회형 멀티에이전트 프레임워크를 제안한다. 핵심 기여는 Finance Agent의 Pydantic 구조화 출력에서 추출한 상위 K 피처 집합과 XGBoost SHAP 기여값 기준 상위 K 피처 집합 간 Jaccard 유사도로 정의되는 근거-기여도 일치율(GAA, Grounding-Attribution Alignment) 지표다. 반도체·바이오·이차전지 등 5개 딥테크 기업을 대상으로 한 초기 실험에서, 위원회형 구조는 동일 입력에 대한 극단적 투자 신호를 완화하는 경향을 보였으며 Auditor가 기준 미달 의견서의 Chair 유입을 차단함으로써 할루시네이션에 대한 구조적 방어를 확인하였다.") },
      { h: t("After the abstract", "초록 이후"), p: t("The poster version extends it: Dynamic Model Averaging weights, a three-stage Auditor gate and a backtest on 30 companies (Feb – Oct 2025). Built on AlphaProbe, the bootcamp team project under Selected work.", "포스터에서는 DMA 가중치, 3단계 검증, 30개 기업 백테스트(2025.02 – 10)로 내용을 넓혔습니다. 부트캠프 팀 프로젝트인 알파프로브를 바탕으로 했습니다.") }],
    shots: [im("aifrenz-2.jpg", "Figure 1 of the abstract: framework structure", "초록 그림 1: 프레임워크 구조도"), im("aifrenz-1.jpg", "Conference poster (90 × 120 cm)", "학회 포스터(90 × 120 cm)")] },
  { id: "hanwha", no: "C-02", title: t("From pay-out to investment: healthcare incentive insurance", "보상을 넘어 투자로: 헬스케어 인센티브 보험"), date: t("Dec 2025", "2025.12"),
    team: t("Hanwha Life Future Talent Contest, team of 2", "한화생명 Future Talent Contest, 2인 팀"),
    summary: t("Turn protection insurance into a data-based health incentive model: a data lake, exercise recommendations, sensor-verified activity and a partner API.", "보장성 보험을 건강 관리에 보상을 주는 모델로 바꾸는 제안입니다. 데이터 통합, 맞춤 운동 추천, 센서로 확인하는 활동 인증, 제휴사 연동을 설계했습니다."),
    sections: [{ h: t("My part", "내 몫"), p: t("Technology stack and risk framework (fairness audit, anonymisation, support for the digitally excluded), and the design of the whole deck.", "기술 구조와 리스크 관리(알고리즘 공정성 점검, 개인정보 익명화, 디지털 소외계층 지원), 전체 장표 디자인을 맡았습니다.") }],
    shots: [im("hanwha-1.jpg", "Key message", "핵심 메시지"), im("hanwha-2.jpg", "Solution structure", "해결 방안 구조"), im("hanwha-3.jpg", "Technology stack", "기술 스택")] },
  { id: "hsbc", no: "C-01", title: t("NextMedi Plan"), date: t("Apr 2025", "2025.04"),
    team: t("HSBC Life Innovation Competition 2025, team iSure", "HSBC Life Innovation Competition 2025, 팀 iSure"),
    summary: t("A retirement product for chronic-disease costs in Hong Kong, with a gamified app for health habits.", "홍콩 고령층의 질환 치료비를 대비하는 은퇴 보험 상품을 제안하고, 건강 습관을 게임처럼 쌓게 하는 앱 전략을 더했습니다."),
    sections: [{ h: t("My part", "내 몫"), p: t("Gamification strategy, the colour palette and layout of the proposal, and sending the team's submission.", "게이미피케이션 전략, 제안서 디자인, 팀 제출을 맡았습니다.") }],
    shots: [im("hsbc-1.jpg", "Proposal, page 1", "제안서 1쪽"), im("hsbc-2.jpg", "Proposal, page 2", "제안서 2쪽")] }
];
