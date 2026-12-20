/* =====================================================================
   HISPANIC LENS — script.js
   - 외부 지도 API 없는 자체 SVG 인터랙티브 지도
   - 국가/유형 필터, 모터사이클 다이어리 이동 경로, 핀 인스펙터
   - 6개 작품 아카이브, 상세 분석 모달, Reality Check 비교, 체크리스트
   ===================================================================== */

// 1. 6개 작품 데이터
const FILMS = [
  {
    id: "coco",
    title: "Coco",
    koreanTitle: "코코",
    country: "멕시코",
    countryCode: "MX",
    year: 2017,
    type: "영화",
    genre: "애니메이션 · 가족 · 음악",
    posterBg: "linear-gradient(135deg, #2b1d14 0%, #9a4a1c 60%, #e08e2c 100%)",
    posterEmoji: "🌼",
    summary: "음악을 금지당한 소년 미겔이 '죽은 자들의 날'에 저승 세계로 건너가 가족의 비밀과 조상의 기억을 되찾는 이야기.",
    regionsSummary: "미초아칸(파츠쿠아로·산타페 데 라 라구나), 오악사카, 과나후아토",
    locationType: "문화적 참고 지역",
    keyScenes: [
      "마리골드 꽃잎 다리를 건너 죽은 자들의 세계로 향하는 장면",
      "마을 광장과 묘지를 밝히는 촛불 제단(오프렌다)과 가족 상봉"
    ],
    themes: ["죽은 자들의 날", "가족 공동체", "조상 숭배"],
    filmRepresentation: "화려한 주황색 메리골드 꽃잎 다리, 해골 분장, 끊임없는 마리아치 음악과 네온빛 저승 도시로 축제를 극대화해 보여준다.",
    realContext: "실제 멕시코의 죽은 자들의 날(Día de los Muertos)은 지역마다 분위기가 다르다. 미초아칸 파츠쿠아로 호수 주변은 밤새 조용히 촛불을 켜고 망자를 추모하는 경건한 성격이 강하다.",
    comparison: "가족을 기억하고 공동체를 중시한다는 핵심 정서는 실제와 닮아 있다. 다만 영화는 관객이 한눈에 매력을 느끼도록 여러 지역(미초아칸, 오악사카, 과나후아토)의 건축·색채·축제를 한 공간에 섞어 재구성했다.",
    criticalQuestion: "코코를 보고 '멕시코는 항상 이렇게 화려하고 신나는 나라'라고 생각하면, 정작 그 지역 사람들이 지키는 조용한 추모의 의미는 가려지지 않을까?",
    sources: [
      { label: "UNESCO - Indigenous festivity dedicated to the dead", url: "https://ich.unesco.org/" },
      { label: "Pixar - Coco Research & Cultural Advisors", url: "https://www.pixar.com/" }
    ],
    culturalLens: {
      nature: "산악 지형과 고원 호수(파츠쿠아로), 가을철 만개하는 셈파수칠(메리골드)",
      history: "선주민(푸레페차·아즈텍 등)의 죽음관과 가톨릭 만성절이 결합된 혼종 역사",
      tradition: "오프렌다(제단), 파펠 피카도, 해골 설탕 과자(칼라베라), 밤샘 묘지 방문",
      language: "스페인어 속 나우아틀어·푸레페차어 유래 어휘 혼용",
      society: "확대 가족 중심의 유대감과 공동체 기억을 중시하는 생활 문화"
    }
  },
  {
    id: "encanto",
    title: "Encanto",
    koreanTitle: "엔칸토: 마법의 세계",
    country: "콜롬비아",
    countryCode: "CO",
    year: 2021,
    type: "영화",
    genre: "애니메이션 · 판타지 · 뮤지컬",
    posterBg: "linear-gradient(135deg, #1b3b36 0%, #2f6f5e 50%, #c85c42 100%)",
    posterEmoji: "🦋",
    summary: "콜롬비아 산속 마법의 마을 '엔칸토'에서 유일하게 능력이 없는 소녀 미라벨이 가족의 균열과 마을의 위기를 마주하는 이야기.",
    regionsSummary: "코코라 계곡(안데스), 바리차라(전통 건축), 카뇨 크리스탈레스",
    locationType: "문화적 참고 지역",
    keyScenes: [
      "마법의 집 카시타(Casita)와 형형색색의 마을 골목 전경",
      "노란 나비가 날아오르며 할머니의 과거 이주 서사가 밝혀지는 장면"
    ],
    themes: ["자연환경", "지역 건축", "가족과 공동체"],
    filmRepresentation: "안데스의 왁스야자수, 카리브해의 밝은 색감, 전통 흙벽 건축이 한 마을 안에 조화롭게 어우러져 낙원 같은 분위기를 만든다.",
    realContext: "콜롬비아는 안데스 산맥, 아마존, 카리브해 연안으로 지형과 기후가 극명하게 갈린다. 영화 속 '폭력을 피해 산속으로 숨어들었다'는 설정은 실제 콜롬비아의 오랜 내전과 실향민 역사를 은유한다.",
    comparison: "지형·건축·의복의 디테일은 실제 지역에서 충실히 가져왔다. 다만 하나의 가상 마을에 전국의 대표 이미지를 압축하다 보니 지역별 차이와 현실의 긴장은 부드럽게 순화되었다.",
    criticalQuestion: "다양한 지역 문화를 한 마을에 모아 보여주는 건 친절한 소개일까, 아니면 각 지역의 고유한 맥락을 흐리는 일일까?",
    sources: [
      { label: "Colombia Travel - Official Tourism Guide", url: "https://colombia.travel/" },
      { label: "Disney Animation - Encanto Colombia Research", url: "https://disneyanimation.com/" }
    ],
    culturalLens: {
      nature: "안데스 고산, 커피 문화 경관(Eje Cafetero), 코코라 계곡의 왁스야자수",
      history: "식민지 건축 유산과 20세기 내전·이주의 기억",
      tradition: "아레파, 발레나토·쿰비아 음악, 화려한 자수 의상과 전통 도자기",
      language: "지역 억양이 뚜렷한 콜롬비아 스페인어",
      society: "강한 가족 책임감과 공동체 연대, 세대 간 트라우마 극복"
    }
  },
  {
    id: "lacasadepapel",
    title: "La casa de papel",
    koreanTitle: "종이의 집",
    country: "스페인",
    countryCode: "ES",
    year: 2017,
    type: "드라마",
    genre: "범죄 · 스릴러 · 사회드라마",
    posterBg: "linear-gradient(135deg, #1e1e1e 0%, #6e1c1c 60%, #b63b32 100%)",
    posterEmoji: "🎭",
    summary: "천재 설계자 '교수'와 8명의 강도가 스페인 조폐국(이후 중앙은행)을 점거해 화폐를 찍어내며 국가 시스템에 맞서는 이야기.",
    regionsSummary: "마드리드 (스페인 국립과학연구회 CSIC, 스페인 은행)",
    locationType: "실제 촬영지",
    keyScenes: [
      "붉은 점프수트와 달리 가면을 쓴 강도단이 조폐국 계단을 장악하는 장면",
      "마드리드 도심 한복판으로 유로 지폐를 뿌리는 장면"
    ],
    themes: ["도시 공간", "국가기관", "건축과 상징"],
    filmRepresentation: "조폐국 외관을 거대하고 권위 있는 신고전주의 궁전처럼 연출해 '국가 권력 vs 개인'의 대립 구도를 강조한다.",
    realContext: "드라마 속 조폐국 외관은 실제 스페인 조폐국(FNMT)이 아니라 마드리드의 스페인 국립과학연구회(CSIC) 건물이다. 촬영 허가와 시각적 웅장함 때문에 다른 국가기관 건물을 빌려 쓴 것이다.",
    comparison: "마드리드 도심의 랜드마크와 광장이 주는 상징성은 잘 살렸다. 하지만 실제 건물의 용도와 드라마 속 설정이 다르다는 점을 알면 영상 속 공간이 어떻게 연출되는지 분명히 보인다.",
    criticalQuestion: "드라마가 실제 국가기관의 건물을 빌려와 허구의 사건을 덧씌울 때, 시청자는 마드리드라는 도시를 어떤 이미지로 기억하게 될까?",
    sources: [
      { label: "CSIC - Official Website", url: "https://www.csic.es/" },
      { label: "Turismo Madrid - Filming Locations", url: "https://www.esmadrid.com/" }
    ],
    culturalLens: {
      nature: "이베리아 반도 중앙의 메세타 고원, 건조하고 맑은 대륙성 지중해 기후",
      history: "왕정·공화정·독재와 민주화를 거친 마드리드의 정치 중심지 역사",
      tradition: "광장(Plaza) 중심의 시민 문화, 늦은 저녁 식사와 활기찬 거리 생활",
      language: "카스티야(표준) 스페인어의 중심지",
      society: "2008년 경제위기 이후의 청년 실업과 제도권 불신이 저항 서사에 반영됨"
    }
  },
  {
    id: "motorcycle",
    title: "Diarios de motocicleta",
    koreanTitle: "모터사이클 다이어리",
    country: "아르헨티나·칠레·페루",
    countryCode: "AR",
    year: 2004,
    type: "영화",
    genre: "로드무비 · 전기 · 드라마",
    posterBg: "linear-gradient(135deg, #2d3a3a 0%, #4e5d4e 55%, #b5835a 100%)",
    posterEmoji: "🏍️",
    summary: "젊은 의대생 에르네스토(체 게바라)와 친구 알베르토가 낡은 오토바이를 타고 남미 대륙을 횡단하며 마주한 풍경과 사람들의 삶.",
    regionsSummary: "부에노스아이레스 → 파타고니아 → 아타카마 사막 → 쿠스코·마추픽추 → 산파블로",
    locationType: "실제 촬영지",
    keyScenes: [
      "아타카마 사막의 광산촌에서 일자리를 찾아 헤매는 부부와 마주 앉는 밤",
      "페루 산파블로 한센병 요양소에서 강을 건너 환자들과 어울리는 장면"
    ],
    themes: ["지리적 다양성", "이동", "사회적 불평등"],
    filmRepresentation: "눈 덮인 안데스, 메마른 사막, 안개 낀 정글로 풍경이 바뀔 때마다 주인공의 시선도 '모험'에서 '현실 인식'으로 점차 무거워진다.",
    realContext: "1952년 실제 이동 경로를 따라가면 아르헨티나 남부의 목축지, 칠레 북부의 구리 광산 지대, 페루 고산의 원주민 공동체가 지리적으로뿐 아니라 경제적으로도 극심하게 분리되어 있음을 볼 수 있다.",
    comparison: "다큐멘터리적인 현장 촬영과 실제 지역민 출연을 통해 다른 상업 영화보다 현실의 거친 면을 담백하게 보여준다. 다만 모든 사건은 젊은 여행자이자 외부인의 시선으로 편집되어 있다.",
    criticalQuestion: "같은 남미 땅이라도 관광지로 유명한 마추픽추와 광산촌 노동자의 현실 중 우리는 어느 쪽을 더 쉽게 소비하고 있을까?",
    sources: [
      { label: "BBC Culture - The Motorcycle Diaries", url: "https://www.bbc.com/culture" },
      { label: "UNESCO - Historic Sanctuary of Machu Picchu", url: "https://whc.unesco.org/" }
    ],
    culturalLens: {
      nature: "팜파스 평원, 파타고니아 빙하, 아타카마 사막, 안데스 고산, 아마존 유역",
      history: "잉카 문명과 스페인 식민지 유산, 20세기 중반 남미 자원 개발과 노동 운동",
      tradition: "아사도·마테차(아르헨티나), 안데스 직물과 공동체 시장 문화",
      language: "지역별 스페인어와 케추아어 등 선주민 언어 공존",
      society: "도시와 농촌, 외지인과 원주민, 자본과 노동 사이의 격차가 뚜렷하게 드러남"
    }
  },
  {
    id: "solitude",
    title: "Cien años de soledad",
    koreanTitle: "백년의 고독",
    country: "콜롬비아",
    countryCode: "CO",
    year: 2024,
    type: "드라마",
    genre: "드라마 · 마술적 사실주의",
    posterBg: "linear-gradient(135deg, #243b35 0%, #4d5d42 55%, #b65b42 100%)",
    posterEmoji: "📜",
    summary: "가르시아 마르케스의 소설을 원작으로, 가상의 마을 마콘도에 정착한 부엔디아 가문의 7세대에 걸친 사랑과 고독, 역사의 굴레를 그린 작품.",
    regionsSummary: "아라카타카 및 콜롬비아 카리브해 지역 (실제 촬영지: 톨리마·라 과히라)",
    locationType: "가상·문학적 배경",
    keyScenes: [
      "황무지를 개척해 마콘도 마을을 세우고 처음으로 얼음을 만지는 장면",
      "마을 전체를 덮치는 불면증과 끝없이 내리는 비가 현실처럼 펼쳐지는 장면"
    ],
    themes: ["마술적 사실주의", "지역 정체성", "역사"],
    filmRepresentation: "하늘에서 노란 꽃이 내리고, 죽은 자가 집에 머무는 등 기이한 현상이 마치 일상적인 뉴스처럼 자연스럽게 연출된다.",
    realContext: "가상 마을 마콘도의 모델인 아라카타카는 콜롬비아 북부 카리브해 연안의 작은 도시로, 실제로 20세기 초 미국 바나나 회사의 진출과 1928년 바나나 노동자 학살 사건을 겪었다.",
    comparison: "영상은 신비롭고 시적인 분위기를 정교하게 구현하지만, 소설과 드라마 속 환상적 장치는 결국 라틴아메리카가 겪어온 실제 폭력과 망각의 역사를 우회적으로 드러내는 장치다.",
    criticalQuestion: "마술적 사실주의는 현실의 아픔을 아름답게 포장하는 기법일까, 아니면 평범한 방식으로는 다 말할 수 없는 역사를 전하는 방법일까?",
    sources: [
      { label: "Netflix - Cien años de soledad Official", url: "https://www.netflix.com/" },
      { label: "Fundación Gabo - Aracataca & Macondo", url: "https://fundaciongabo.org/" }
    ],
    culturalLens: {
      nature: "열대 습지, 바나나 농장, 카리브해 연안의 뜨거운 기후와 시에라 네바다 산맥",
      history: "독립 이후 보수·자유 내전, 바나나 농장 노동자 파업과 학살의 기억",
      tradition: "구비 전승과 이야기꾼 문화, 발레나토 음악, 해안 지역의 느긋한 공동체성",
      language: "콜롬비아 카리브해 특유의 리듬감 있는 스페인어",
      society: "근대화와 외세의 유입 속에서 흔들리는 지역 공동체와 반복되는 역사"
    }
  },
  {
    id: "panslabyrinth",
    title: "El laberinto del fauno",
    koreanTitle: "판의 미로: 오필리아와 세 개의 열쇠",
    country: "스페인",
    countryCode: "ES",
    year: 2006,
    type: "영화",
    genre: "판타지 · 역사 · 드라마",
    posterBg: "linear-gradient(135deg, #16221e 0%, #2f4238 55%, #7c5236 100%)",
    posterEmoji: "🗝️",
    summary: "1944년 스페인 내전 직후, 프랑코 군 장교의 의붓딸 오필리아가 숲속 미로에서 판(목신)을 만나 현실의 폭력과 환상의 시험을 동시에 마주하는 이야기.",
    regionsSummary: "세고비아 산악·숲 지역 (엘 에스피나르 소나무 숲, 벨치테 폐허)",
    locationType: "실제 촬영지",
    keyScenes: [
      "이끼 낀 고목 아래 지하 미로로 내려가는 오필리아의 장면",
      "비달 대위가 저항군을 추격하는 어두운 숲과 잔혹한 식탁 장면"
    ],
    themes: ["프랑코 독재", "스페인 내전", "현실과 판타지"],
    filmRepresentation: "습하고 어두운 소나무 숲과 낡은 방앗간을 배경으로, 괴물이 등장하는 지하 세계와 현실의 군사 폭력이 거울처럼 닮아 있다.",
    realContext: "1944년은 스페인 내전(1936~1939)이 끝난 뒤 프랑코 독재 정권이 들어선 시기다. 실제로 북부 산악 지대에서는 독재에 맞서는 공화파 잔당(마키, Maquis)의 게릴라 활동과 정권의 토벌이 이어졌다.",
    comparison: "영화 속 숲은 동화적 도피처처럼 보이지만, 실제로는 숨어들어야만 했던 저항군들의 현실적 은신처이자 공포의 공간이었다는 점이 정확히 겹쳐진다.",
    criticalQuestion: "현실의 끔찍한 역사를 판타지 동화의 형식으로 풀어낼 때, 관객은 역사를 더 깊게 이해하게 될까 아니면 허구로 거리를 두게 될까?",
    sources: [
      { label: "Instituto Cervantes - El laberinto del fauno", url: "https://www.cervantes.es/" },
      { label: "Turismo de Segovia - El Espinar", url: "https://www.turismodesegovia.com/" }
    ],
    culturalLens: {
      nature: "중북부 구아다라마 산맥의 울창한 소나무 숲과 안개 낀 산악 지형",
      history: "스페인 내전(1936~1939)과 프랑코 독재 초기(1940년대)의 탄압과 저항",
      tradition: "식량 배급제와 침묵 속에서 이어진 마을 공동체의 은밀한 연대",
      language: "권위적 군사 정권의 억압된 어조와 서민들의 소박한 스페인어 대비",
      society: "권위주의, 공포, 그리고 그 속에서도 사라지지 않는 저항과 희망"
    }
  }
];

// 2. 자체 SVG 지도 마커 좌표 (viewBox: 0 0 820 520)
const MAP_PINS = [
  {
    id: "pin-coco",
    filmId: "coco",
    countryCode: "MX",
    type: "영화",
    kind: "ref", // real | ref | fic
    label: "미초아칸 (파츠쿠아로)",
    x: 152,
    y: 162,
    note: "실제 촬영지가 아닌 애니메이션의 문화적 참고 지역입니다."
  },
  {
    id: "pin-encanto",
    filmId: "encanto",
    countryCode: "CO",
    type: "영화",
    kind: "ref",
    label: "안데스 · 코코라 계곡",
    x: 308,
    y: 312,
    note: "커피 문화 경관과 왁스야자수 등 자연환경을 참고한 지역입니다."
  },
  {
    id: "pin-solitude",
    filmId: "solitude",
    countryCode: "CO",
    type: "드라마",
    kind: "fic",
    label: "아라카타카 (마콘도)",
    x: 326,
    y: 278,
    note: "소설·드라마 속 가상 마을 '마콘도'의 모델이 된 카리브해 도시입니다."
  },
  {
    id: "pin-lcdp",
    filmId: "lacasadepapel",
    countryCode: "ES",
    type: "드라마",
    kind: "real",
    label: "마드리드 (CSIC)",
    x: 658,
    y: 152,
    note: "드라마 속 조폐국 외관의 실제 촬영지(스페인 국립과학연구회)입니다."
  },
  {
    id: "pin-pans",
    filmId: "panslabyrinth",
    countryCode: "ES",
    type: "영화",
    kind: "real",
    label: "세고비아 (엘 에스피나르 숲)",
    x: 634,
    y: 130,
    note: "1944년 프랑코 독재 배경의 주요 숲 장면 실제 촬영지입니다."
  },
  {
    id: "pin-moto-ar",
    filmId: "motorcycle",
    countryCode: "AR",
    type: "영화",
    kind: "real",
    label: "부에노스아이레스 (출발지)",
    x: 362,
    y: 438,
    note: "1952년 남미 횡단 여행의 출발 지점입니다."
  },
  {
    id: "pin-moto-cl",
    filmId: "motorcycle",
    countryCode: "CL",
    type: "영화",
    kind: "real",
    label: "아타카마 사막 · 광산촌",
    x: 306,
    y: 400,
    note: "주인공이 광산 노동자의 현실을 처음 깊이 마주하는 구간입니다."
  },
  {
    id: "pin-moto-pe",
    filmId: "motorcycle",
    countryCode: "PE",
    type: "영화",
    kind: "real",
    label: "쿠스코 · 산파블로",
    x: 309,
    y: 340,
    note: "잉카 유적지와 한센병 요양소가 함께 등장하는 여정의 핵심 구간입니다."
  }
];

// 3. 공통 조사 체크리스트 10항목
const CHECKLIST = [
  "작품 기본 정보 및 공식 소개 조사",
  "작품 속 주요 배경 공간 확인",
  "실제 지역 및 촬영지(또는 문화적 참고 지역) 구분",
  "대표 장면 1~2개 선정",
  "지역의 자연환경과 지형 조사",
  "지역의 역사적 배경 조사",
  "전통문화 및 생활양식 조사",
  "작품 속 표현과 실제 자료 비교",
  "콘텐츠의 과장·생략·고정관념 분석",
  "참고문헌 및 이미지 출처 기록"
];

// 상태 관리
let selectedCountry = "ALL";
let selectedType = "ALL";
let selectedPinId = null;

// 색상 헬퍼
function getPinColor(kind) {
  if (kind === "real") return "#243B35";
  if (kind === "ref") return "#B65B42";
  return "#6b4e71";
}

function getKindLabel(kind) {
  if (kind === "real") return "실제 촬영지";
  if (kind === "ref") return "문화적 참고 지역";
  return "가상·문학적 배경";
}

// 4. SVG 지도 핀 렌더링
function renderMapPins() {
  const pinsGroup = document.getElementById("map-pins");
  const routePath = document.getElementById("motorcycle-route");
  if (!pinsGroup) return;

  pinsGroup.innerHTML = "";

  const filteredPins = MAP_PINS.filter((pin) => {
    const matchCountry = selectedCountry === "ALL" || pin.countryCode === selectedCountry;
    const matchType = selectedType === "ALL" || pin.type === selectedType;
    return matchCountry && matchType;
  });

  // 모터사이클 다이어리 경로 표시 여부
  if (routePath) {
    const showRoute =
      (selectedType === "ALL" || selectedType === "영화") &&
      (selectedCountry === "ALL" || ["AR", "CL", "PE"].includes(selectedCountry));
    routePath.style.opacity = showRoute ? "1" : "0.18";
  }

  filteredPins.forEach((pin) => {
    const isSelected = pin.id === selectedPinId;
    const ns = "http://www.w3.org/2000/svg";

    const circle = document.createElementNS(ns, "circle");
    circle.setAttribute("cx", pin.x);
    circle.setAttribute("cy", pin.y);
    circle.setAttribute("r", isSelected ? "10" : "7.5");
    circle.setAttribute("fill", getPinColor(pin.kind));
    circle.setAttribute("stroke", "#ffffff");
    circle.setAttribute("stroke-width", isSelected ? "3" : "2");
    circle.setAttribute("class", "pin-circle");

    const title = document.createElementNS(ns, "title");
    const film = FILMS.find((f) => f.id === pin.filmId);
    title.textContent = `${pin.label} — ${film ? film.koreanTitle : ""}`;
    circle.appendChild(title);

    circle.addEventListener("click", () => selectPin(pin.id));
    pinsGroup.appendChild(circle);
  });
}

// 5. 우측 인스펙터 패널 업데이트
function selectPin(pinId) {
  selectedPinId = pinId;
  renderMapPins();

  const pin = MAP_PINS.find((p) => p.id === pinId);
  const panel = document.getElementById("inspector-panel");
  if (!pin || !panel) return;

  const film = FILMS.find((f) => f.id === pin.filmId);
  if (!film) return;

  panel.innerHTML = `
    <span style="display:inline-block;padding:4px 10px;border-radius:999px;font-size:0.75rem;color:#fff;background:${getPinColor(pin.kind)};margin-bottom:10px;">
      ${getKindLabel(pin.kind)}
    </span>
    <h3 style="color:#243B35;font-size:1.25rem;margin-bottom:4px;">${pin.label}</h3>
    <p style="color:#B65B42;font-size:0.86rem;font-weight:600;margin-bottom:12px;">
      ${film.koreanTitle} (${film.title}, ${film.year})
    </p>
    <p style="font-size:0.88rem;margin-bottom:12px;background:#faf6ee;padding:10px;border-radius:8px;">
      ${pin.note}
    </p>
    <p style="font-size:0.88rem;margin-bottom:8px;"><strong>작품 속 표현:</strong> ${film.filmRepresentation}</p>
    <p style="font-size:0.88rem;margin-bottom:14px;"><strong>실제 지역 맥락:</strong> ${film.realContext}</p>
    <button class="btn btn-primary" style="padding:9px 16px;font-size:0.84rem;" onclick="openFilmModal('${film.id}')">
      작품 심층 분석 열기
    </button>
  `;
}

// 6. 필터 버튼 연결
function initFilters() {
  const countryButtons = document.querySelectorAll("#country-filters .chip");
  countryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      countryButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedCountry = btn.dataset.country;
      selectedPinId = null;
      renderMapPins();
    });
  });

  const typeButtons = document.querySelectorAll("#type-filters .chip");
  typeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      typeButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedType = btn.dataset.type;
      selectedPinId = null;
      renderMapPins();
    });
  });
}

// 7. 02. FILM ARCHIVE 카드 렌더링
function renderArchive() {
  const grid = document.getElementById("archive-grid");
  if (!grid) return;

  grid.innerHTML = FILMS.map(
    (film) => `
      <article class="film-card" onclick="openFilmModal('${film.id}')">
        <div class="film-poster" style="background:${film.posterBg};">
          <span>${film.posterEmoji}</span>
        </div>
        <div class="film-card-body">
          <div class="film-meta">${film.country} · ${film.year} · ${film.type}</div>
          <h3>${film.koreanTitle}</h3>
          <p style="font-size:0.82rem;color:#5f5b52;">${film.title}</p>
          <p>${film.summary}</p>
          <div style="margin-top:auto;padding-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
            ${film.themes.map((t) => `<span style="font-size:0.74rem;background:#f5efe4;padding:3px 8px;border-radius:999px;color:#243B35;">#${t}</span>`).join("")}
          </div>
        </div>
      </article>
    `
  ).join("");
}

// 8. 03. CULTURAL LENS 표 렌더링
function renderCulturalLens() {
  const tbody = document.getElementById("lens-tbody");
  if (!tbody) return;

  tbody.innerHTML = FILMS.map(
    (film) => `
      <tr>
        <td><strong>${film.koreanTitle}</strong><br><span style="color:#B65B42;font-size:0.78rem;">${film.country}</span></td>
        <td>${film.culturalLens.nature}</td>
        <td>${film.culturalLens.history}</td>
        <td>${film.culturalLens.tradition}</td>
        <td>${film.culturalLens.language}</td>
        <td>${film.culturalLens.society}</td>
      </tr>
    `
  ).join("");
}

// 9. 04. REALITY CHECK 비교 카드 렌더링
function renderRealityCheck() {
  const list = document.getElementById("reality-list");
  if (!list) return;

  list.innerHTML = FILMS.map(
    (film) => `
      <article class="reality-card">
        <h3>${film.koreanTitle} <span style="font-size:0.85rem;color:#5f5b52;font-weight:400;">— ${film.country} (${film.locationType})</span></h3>
        <div class="reality-cols">
          <div class="reality-box">
            <strong>작품 속 표현</strong>
            ${film.filmRepresentation}
          </div>
          <div class="reality-box">
            <strong>실제 지역 자료</strong>
            ${film.realContext}
          </div>
        </div>
        <p style="margin-top:12px;font-size:0.88rem;color:#292824;"><strong>비교 해석:</strong> ${film.comparison}</p>
        <p style="margin-top:6px;font-size:0.82rem;color:#5f5b52;">
          출처: ${film.sources.map((s) => `<a href="${s.url}" target="_blank" rel="noopener" style="color:#B65B42;">${s.label}</a>`).join(" · ")}
        </p>
      </article>
    `
  ).join("");
}

// 10. 06. 체크리스트 렌더링
function renderChecklist() {
  const wrap = document.getElementById("checklist-items");
  if (!wrap) return;

  wrap.innerHTML = CHECKLIST.map(
    (item, idx) => `
      <label>
        <input type="checkbox" ${idx < 6 ? "checked" : ""} />
        <span>${item}</span>
      </label>
    `
  ).join("");
}

// 11. 작품 상세 모달 열기/닫기
function openFilmModal(filmId) {
  const film = FILMS.find((f) => f.id === filmId);
  const modal = document.getElementById("film-modal");
  const body = document.getElementById("modal-body");
  if (!film || !modal || !body) return;

  body.innerHTML = `
    <div style="margin-bottom:14px;">
      <span style="font-size:0.8rem;color:#B65B42;font-weight:600;">${film.country} · ${film.year} · ${film.genre}</span>
      <h2 style="font-family:'Playfair Display',serif;color:#243B35;font-size:1.75rem;margin-top:4px;">${film.koreanTitle}</h2>
      <p style="font-size:0.9rem;color:#5f5b52;">${film.title}</p>
    </div>

    <div style="background:#faf6ee;padding:14px;border-radius:8px;margin-bottom:16px;font-size:0.9rem;">
      <strong>주요 배경 지역 (${film.locationType}):</strong> ${film.regionsSummary}
    </div>

    <h4 style="color:#243B35;margin-bottom:6px;">줄거리</h4>
    <p style="font-size:0.9rem;margin-bottom:14px;">${film.summary}</p>

    <h4 style="color:#243B35;margin-bottom:6px;">대표 장면</h4>
    <ul style="padding-left:18px;font-size:0.9rem;margin-bottom:14px;">
      ${film.keyScenes.map((s) => `<li>${s}</li>`).join("")}
    </ul>

    <h4 style="color:#243B35;margin-bottom:6px;">작품 속 표현 vs 실제 지역</h4>
    <p style="font-size:0.9rem;margin-bottom:8px;"><strong>작품 속 표현:</strong> ${film.filmRepresentation}</p>
    <p style="font-size:0.9rem;margin-bottom:8px;"><strong>실제 지역 맥락:</strong> ${film.realContext}</p>
    <p style="font-size:0.9rem;margin-bottom:14px;"><strong>공통점과 차이점:</strong> ${film.comparison}</p>

    <div style="background:#f5efe4;border-left:4px solid #B65B42;padding:12px 14px;border-radius:6px;margin-bottom:16px;">
      <strong style="font-size:0.84rem;color:#B65B42;">생각해 볼 질문</strong>
      <p style="font-size:0.9rem;margin-top:4px;">${film.criticalQuestion}</p>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
      <div style="font-size:0.8rem;color:#5f5b52;">
        참고 자료: ${film.sources.map((s) => `<a href="${s.url}" target="_blank" rel="noopener" style="color:#243B35;">${s.label}</a>`).join(" / ")}
      </div>
      <button class="btn btn-primary" style="padding:8px 16px;font-size:0.84rem;" onclick="jumpToMap('${film.id}')">
        지도에서 위치 보기
      </button>
    </div>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeFilmModal() {
  const modal = document.getElementById("film-modal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

// 모달에서 지도로 바로 이동
function jumpToMap(filmId) {
  closeFilmModal();
  const targetPin = MAP_PINS.find((p) => p.filmId === filmId);
  if (targetPin) {
    selectedCountry = "ALL";
    selectedType = "ALL";
    document.querySelectorAll("#country-filters .chip, #type-filters .chip").forEach((b) => {
      b.classList.toggle("active", b.dataset.country === "ALL" || b.dataset.type === "ALL");
    });
    selectPin(targetPin.id);
  }
  const mapEl = document.getElementById("map-section");
  if (mapEl) mapEl.scrollIntoView({ behavior: "smooth" });
}

// 초기화
document.addEventListener("DOMContentLoaded", () => {
  initFilters();
  renderMapPins();
  renderArchive();
  renderCulturalLens();
  renderRealityCheck();
  renderChecklist();

  // 첫 번째 핀을 기본으로 선택해 두기
  selectPin("pin-coco");

  // 모달 닫기 이벤트
  const closeBtn = document.getElementById("modal-close");
  const modal = document.getElementById("film-modal");
  if (closeBtn) closeBtn.addEventListener("click", closeFilmModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeFilmModal();
    });
  }
});