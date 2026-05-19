window.INITIAL_DATA = {
  title: '홋카이도 골프 & 온천 여행',
  subtitle: '2026 하계 4박5일 · 8.6~10 · 노보리베츠·삿포로',
  updated: '2026-05-19',

  overview: {
    period: '2026년 8월 6일(목) ~ 8월 10일(월)',
    days: '4박 5일',
    destination: '홋카이도 (노보리베츠·삿포로 근교)',
    people: '2인 (60대 부부)',
    flight: '인천 ↔ 신치토세 직항 왕복',
    transport: '렌터카 + 공항버스',
    rounds: '노캐디 GPS카트 셀프플레이 전 일정',
    budget: '실속·프리미엄 균형',
    courses: '에미나 GC · 브룩스 CC · 에니와 CC',
    stay: '다이이치 다키모토칸 2박 + 삿포로 JR닛코 2박',
    michelin: '료리야 소 1회 (D4 저녁)',
    concept: '골프 + 온천 힐링 + 미식'
  },

  // 환율 (100엔당 원)
  exchangeRate: 930,

  // 5일 일정 (D1~D5)
  itinerary: [
    {id:1, day:'D1', date:'2026-08-06', dow:'목', weather:'☀️ 20°C',
     morning:'✈️ 인천 출발 → 신치토세 도착\n렌터카 픽업\n에미나 GC 18홀 오후 라운딩\nGPS카트 노캐디 셀프플레이',
     afternoon:'노보리베츠 이동 (약 1시간)\n다이이치 다키모토칸 체크인\n지옥계곡 석양 산책',
     evening:'다키모토칸 가이세키 석식 (숙박 포함 / 홋카이도 해산물)',
     stay:'다이이치 다키모토칸 (노보리베츠)'},
    {id:2, day:'D2', date:'2026-08-07', dow:'금', weather:'⛅ 21°C',
     morning:'브룩스 컨트리클럽 18홀\n부부 전용 노캐디 라운딩\n침엽수림·천연습지 챔피언십 코스\n벤트그라스 최상 그린',
     afternoon:'다키모토칸 복귀\n유황천·탄산천 입욕\n족탕·라운지 휴식',
     evening:'노보리베츠 게요리 전문점\n타라바게 or 와규 스키야키',
     stay:'다이이치 다키모토칸 (연박)'},
    {id:3, day:'D3', date:'2026-08-08', dow:'토', weather:'☀️ 22°C',
     morning:'에니와 CC 18홀 (삿포로 30분·공항 40분)\nJLPGA 개최 명문 코스\n27홀 GPS카트 셀프',
     afternoon:'삿포로 시내 체크인\n홋카이도 대학 캠퍼스 산책\n구 도청 건물·오도리 공원',
     evening:'스스키노 카이센동\n우니·이쿠라 덮밥 명가',
     stay:'삿포로 JR타워 호텔 닛코'},
    {id:4, day:'D4', date:'2026-08-09', dow:'일', weather:'☁️ 21°C',
     morning:'오전 자유 (삿포로 쇼핑·관광)\nor 하프라운드 추가 (선택)\n삿포로 시내 여유',
     afternoon:'오도리공원·다누키코지\n삿포로 맥주 박물관\n마루야마 공원 산책',
     evening:'★ 미쉐린 2스타 료리야 소 (Ryoriya So)\n제철 코스 디너\n(사전 예약 필수)',
     stay:'삿포로 JR타워 호텔 닛코 (연박)'},
    {id:5, day:'D5', date:'2026-08-10', dow:'월', weather:'☀️ 21°C',
     morning:'조기 체크아웃\n신치토세 공항 이동 (렌터카 반납)\n면세점 쇼핑',
     afternoon:'로이스 초콜릿·마루세이 버터샌드\n홋카이도 유제품·과자 쇼핑\n공항 2시간 전 도착',
     evening:'공항 내 홋카이도 맛집\n삿포로 라멘 (미소/쇼유)\nor 스시 로바타야키\n✈️ 귀국',
     stay:'✈️ 귀국'}
  ],

  // 비용 항목
  costs: [
    {id:1, category:'항공권', item:'인천↔신치토세 왕복 1인', detail:'대한항공·아시아나 직항 조기예매', unitPrice:420000, count:2, note:'성수기 7월 조기예매'},
    {id:2, category:'항공권', item:'골프백 수하물 1인', detail:'대형항공사 무료 가능 여부 확인', unitPrice:20000, count:2, note:'LCC이용시 추가'},
    {id:3, category:'골프', item:'에미나 GC 18홀 1인', detail:'노캐디 GPS카트 셀프플레이 포함', unitPrice:125000, count:2, note:'JPY 약 13,400엔 기준'},
    {id:4, category:'골프', item:'브룩스 CC 18홀 1인', detail:'2인 할증 포함 기준', unitPrice:220000, count:2, note:'JPY 약 23,600엔 기준'},
    {id:5, category:'골프', item:'에니와 CC 18홀 1인', detail:'27홀 셀프 카트피 포함', unitPrice:120000, count:2, note:'JPY 약 12,900엔 기준'},
    {id:6, category:'골프', item:'이용세·락커 1인 (3코스)', detail:'1회당 JPY 400~500', unitPrice:14000, count:2, note:'총 3라운드 합산'},
    {id:7, category:'숙박', item:'다키모토칸 2박 (1인/박×2박)', detail:'조·석식 가이세키 포함', unitPrice:33000, count:4, note:'JPY 약 35,500엔/박'},
    {id:8, category:'숙박', item:'삿포로 JR닛코 2박 (1인/박×2박)', detail:'조식 포함 시티뷰', unitPrice:17000, count:4, note:'JPY 약 18,300엔/박'},
    {id:9, category:'식비', item:'점심 5일 평균 1인', detail:'클럽하우스·공항·이자카야', unitPrice:7500, count:2, note:'JPY 약 8,000엔/식'},
    {id:10, category:'식비', item:'현지 고급 저녁 3회 1인', detail:'게요리·카이센동·이자카야', unitPrice:13000, count:2, note:'JPY 약 14,000엔/회'},
    {id:11, category:'식비', item:'★미쉐린 2스타 1회 1인', detail:'료리야 소 / D4 저녁', unitPrice:40000, count:2, note:'JPY 약 43,000엔'},
    {id:12, category:'이동', item:'렌터카 4일 (2인 공동)', detail:'콤팩트 SUV 보험 포함', unitPrice:35000, count:1, note:'JPY 약 6,500엔/일 총비용'},
    {id:13, category:'이동', item:'공항버스·주차·기타 1인', detail:'신치토세↔삿포로', unitPrice:10000, count:2, note:'편도 JPY 1,100엔'},
    {id:14, category:'기타', item:'여행자 보험 1인', detail:'골프 특약 포함 4박5일', unitPrice:25000, count:2, note:'필수 가입'},
    {id:15, category:'기타', item:'쇼핑·면세·기타 1인', detail:'로이스·과자·화장품', unitPrice:50000, count:2, note:'개인차 큼'}
  ],

  // 골프장 정보
  courses: [
    {id:1, day:'D1', name:'에미나 골프클럽 (Emina GC)', holes:'54홀 (3코스)', distance:'신치토세 10~20분', caddie:'완전 셀프 / GPS 전동카트', play:'기본 보장 / 스루플레이', fee:'12,000~14,000엔', features:'· 도착 당일 라운딩 최적\n· 3코스 54홀 대규모 퍼블릭\n· 스루플레이로 체력 배분 용이'},
    {id:2, day:'D2', name:'브룩스 컨트리클럽 (Brooks CC)', holes:'18홀', distance:'삿포로 남쪽 60~80분', caddie:'노캐디 기본 / 부부 전용 OK', play:'2인 가능 / +2인 할증', fee:'20,000~24,000엔', features:'· 침엽수림·천연습지 고품격 설계\n· 벤트그라스 최고급 그린 컨디션\n· 부부만의 오붓한 프라이빗 라운딩'},
    {id:3, day:'D3', name:'에니와 컨트리클럽 (Eniwa CC)', holes:'27홀 (3코스)', distance:'삿포로 30분·공항 40분', caddie:'셀프 가능 / GPS카트', play:'2인 보장', fee:'11,000~13,500엔', features:'· JLPGA 2013·2014 정식 개최 명문\n· 삿포로 이동 동선 최적 위치\n· 합리적 그린피 + 토너먼트급 코스'}
  ],

  // 골프 핵심 정보
  golfTips: [
    '홋카이도 8월 벤트그라스: 냉대성 쿨시즌 잔디가 20~22°C에서 최상 밀도 → 제주 대비 그린 스피드 1~2배 빠름',
    'GPS 내비게이션 전동카트: 캐디 없이도 핀까지 거리·코스 정보 자동 안내 — 언어 장벽 없음',
    '브룩스 CC 2인 추가요금: 약 JPY 20,000~25,000 1인당 할증 — 예산 내 합리적, 코스 품질로 보상',
    '에미나 GC 8/11 이용세 할증일 — 당 여행 기간(8/6~10) 정상요금 적용 확인 완료',
    '전 코스 예약: 에미나·브룩스 D-14 이상 전화/홈페이지 사전 예약 필수 (성수기 조기 마감)'
  ],

  // 숙박·온천
  stays: [
    {id:1, name:'다이이치 다키모토칸 (第一滝本館)', nights:'D1~D2 (2박)', location:'노보리베츠 온천 마을', priceJpy:'25,000~35,000엔 (조·석식 포함)', onsen:'유황천·탄산수소염천·식염천', features:'· 대규모 온천 복합시설 (다종 탕 체험)\n· 가이세키 조·석식 포함\n· 지옥계곡 도보 5분\n· 구글 리뷰 4.3/5.0 (6,144건)'},
    {id:2, name:'삿포로 JR타워 호텔 닛코', nights:'D3~D4 (2박)', location:'삿포로역 직결', priceJpy:'15,000~20,000엔 (조식 포함)', onsen:'대욕장 있음 (호텔 내)', features:'· JR삿포로역 직결 — 쇼핑·이동 최적\n· 시티뷰 객실 쾌적\n· 골프 후 시내 접근 편리\n· 체크아웃 후 공항 신속 이동'}
  ],

  // 온천 효능 팁
  onsenTips: [
    {type:'유황천 (硫黄泉)', benefit:'피부 각화 촉진·살균 작용 → 피부 미용·혈관 확장·혈압 저하 (라운딩 후 근육 이완)'},
    {type:'탄산수소염천 (重曹泉)', benefit:'미인탕 — 관절·근육 이완. 골프 후 피로 회복 최적'},
    {type:'식염천 (鹽化物泉)', benefit:'탁월한 보온 효과 — 냉증·류머티즘·요통 완화 (60대 관절 건강)'},
    {type:'활용 팁', benefit:'라운딩 후 40°C 이하 저온탕 20분 → 휴식 → 반복. 장시간 고온탕은 60대 혈압에 부담 주의'},
    {type:'뉴토 테가타', benefit:'입욕순례권 — 다키모토칸 내 다종 탕 자유 이용. 부부 함께 코스 입욕 추천'}
  ],

  // 맛집
  restaurants: [
    {id:1, day:'D1', date:'8/6(목)', name:'다이이치 다키모토칸 가이세키 석식', genre:'정통 가이세키', menu:'홋카이도 해산물 풀코스 (우니·게·가리비·연어)', price:'숙박 포함', reserve:'✅ 자동'},
    {id:2, day:'D2', date:'8/7(금)', name:'노보리베츠 게요리 전문점', genre:'홋카이도 게 요리', menu:'타라바게·케가니 코스 or 와규 스키야키', price:'6,000~12,000엔', reserve:'△ 당일'},
    {id:3, day:'D3', date:'8/8(토)', name:'스스키노 카이센동·이자카야', genre:'홋카이도 해산물', menu:'우니·이쿠라 카이센동·홋카이도 야키토리', price:'3,500~7,000엔', reserve:'× 현장'},
    {id:4, day:'D4', date:'8/9(일)', name:'★ 미쉐린 2스타 료리야 소 (Ryoriya So)', genre:'창작 일본 요리', menu:'제철 산나물·자연산 장어·에조 사슴·고원 버섯 코스', price:'25,000~45,000엔', reserve:'✅✅ D-30 필수'},
    {id:5, day:'D5', date:'8/10(월)', name:'신치토세 공항 내 홋카이도 맛집', genre:'공항 레스토랑', menu:'삿포로 미소·쇼유 라멘 or 스시 로바타야키', price:'1,500~3,000엔', reserve:'× 당일'}
  ],

  michelinTips: [
    '예약 방법: ① 구루나비(ぐるなび) 영문 ② 오마카세(Omakase.jp) 국문 ③ 삿포로 JR닛코 호텔 컨시어지 대행 (가장 편리)',
    '예약 시점: 방문 30~45일 전 필수 — 성수기 8월 주말은 조기 마감 빈번',
    '드레스코드: 스마트캐주얼 (반바지·슬리퍼 불가). 1인 25,000~45,000엔 (2인 약 10~18만원)',
    "예약 불가 시 대안: 미쉐린 1스타 '히메사라(Himesara)' 또는 삿포로 유명 스시 오마카세"
  ],

  // 체크리스트
  checklist: [
    {id:1, phase:'D-60 이전 · 예약', item:'항공권 예약 (인천↔신치토세 왕복)', when:'D-60 이전', note:'성수기 조기예매 / 7월 초', done:true},
    {id:2, phase:'D-60 이전 · 예약', item:'다이이치 다키모토칸 2박 예약', when:'D-45 이전', note:'노보리베츠 성수기 조기 선점', done:true},
    {id:3, phase:'D-60 이전 · 예약', item:'삿포로 JR타워 닛코 호텔 2박 예약', when:'D-30 이전', note:'시티뷰 객실 지정', done:true},
    {id:4, phase:'D-60 이전 · 예약', item:'미쉐린 2스타 료리야 소 예약', when:'D-30~45', note:'구루나비·오마카세 or 컨시어지', done:true},
    {id:5, phase:'D-60 이전 · 예약', item:'렌터카 예약 (국제면허 확인)', when:'D-30 이전', note:'신치토세 공항 픽업·반납', done:true},
    {id:6, phase:'D-14 이전 · 골프 예약', item:'에미나 GC 티타임 예약 (D1)', when:'D-14', note:'공식홈 or 전화 / 노캐디 셀프', done:true},
    {id:7, phase:'D-14 이전 · 골프 예약', item:'브룩스 CC 티타임 예약 (D2)', when:'D-14', note:'2인 요금 사전 확인 필수', done:true},
    {id:8, phase:'D-14 이전 · 골프 예약', item:'에니와 CC 티타임 예약 (D3)', when:'D-14', note:'주말 혼잡 — 오전 이른 티타임', done:true},
    {id:9, phase:'D-7 이전 · 준비물', item:'여권 유효기간 확인 (6개월 이상)', when:'D-30', note:'필수', done:true},
    {id:10, phase:'D-7 이전 · 준비물', item:'여행자 보험 가입 (골프 특약)', when:'D-7', note:'홀인원 특약·의료실비 포함', done:true},
    {id:11, phase:'D-7 이전 · 준비물', item:'국제운전면허증 발급', when:'D-30', note:'경찰서 당일 발급', done:true},
    {id:12, phase:'D-7 이전 · 준비물', item:'엔화 환전 (약 20~25만엔)', when:'D-5', note:'은행 앱 환율 우대', done:false},
    {id:13, phase:'D-7 이전 · 준비물', item:'포켓 와이파이 or 현지 SIM', when:'D-7', note:'골프장 GPS 외 지도 사용', done:false},
    {id:14, phase:'D-7 이전 · 준비물', item:'골프클럽·가방 점검 및 포장', when:'D-3', note:'항공 수하물 규격 확인', done:false},
    {id:15, phase:'D-7 이전 · 준비물', item:'상비약 준비 (관절·소화제·자외선차단)', when:'D-3', note:'60대 필수 의약품', done:false},
    {id:16, phase:'현지 당일 · 체크', item:'렌터카 픽업 (신치토세 공항)', when:'D-day', note:'국제면허·예약번호 지참', done:false},
    {id:17, phase:'현지 당일 · 체크', item:'에미나 GC 클럽하우스 도착', when:'D-day', note:'티타임 30분 전 필착', done:false},
    {id:18, phase:'현지 당일 · 체크', item:'다키모토칸 체크인·석식 시간 확인', when:'D+1', note:'18:00 전 도착 권장', done:false},
    {id:19, phase:'현지 당일 · 체크', item:'료리야 소 예약 최종 재확인', when:'D+3', note:'당일 오전 연락처 확인', done:false},
    {id:20, phase:'현지 당일 · 체크', item:'공항 렌터카 반납·탑승 2시간 전', when:'D+4', note:'체크아웃→공항 여유 있게', done:false}
  ],

  nextCostId: 100,
  nextCourseId: 100,
  nextStayId: 100,
  nextRestaurantId: 100,
  nextChecklistId: 100,
  nextItineraryId: 100
};
