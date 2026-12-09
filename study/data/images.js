// 그림 등록표 — 그림 파일은 img 폴더에 넣고 여기 한 줄씩 적으면 사이트에 나타납니다.
//
// 이름 규칙
//   "장id_절번호"  → 그 절 제목·요약 바로 아래에 표시   예) "tax_03"  (세금 장 03절)
//   "cover_장id"   → 목록 카드 사진 + 장 첫머리 그림     예) "cover_silson"
// 장 id: basic silson struct simple injury care disclose dental kids nonlife specialpension tax inherit cases needs comply
//
// 빈 그림 칸이 어디 있는지 보려면 주소 뒤에 ?edit=1 을 붙여 여십시오.  예) index.html?edit=1#ch=tax
//
// 주의: 직접 만든 그림이나 사용 허락을 받은 그림만 쓰고, 출처를 credit에 적습니다.
//      고객 개인정보·보험사 로고·다른 회사 교재 캡처는 넣지 않습니다.
//
// 예시 (앞의 // 를 지우면 적용)
//   "tax_01": {src:"img/tax_01.png", cap:"돈의 흐름과 세금 다섯 순간", credit:"자체 제작"},
//   "cover_silson": {src:"img/cover_silson.jpg"},
//   "silson_03": [{src:"img/silson_03a.png", cap:"보상 계산 1"}, {src:"img/silson_03b.png", cap:"보상 계산 2"}],

Object.assign(window.IMAGES, {
  // 아래 그림은 모두 본문 내용으로 직접 만든 설명 그림(SVG)입니다. 기준일 2026.12.09
  "basic_04":   {src:"img/basic_04.svg",   cap:"암 치료 단계별로 돈이 나가는 지점과 담보", credit:"자체 제작"},
  "basic_10":   {src:"img/drive_3law.svg", cap:"교통사고 책임 세 갈래 — 민사·형사·행정", credit:"자체 제작"},
  "silson_01":  {src:"img/silson_01.svg",  cap:"실손 1~5세대 판매 시기와 입원 자기부담", credit:"자체 제작"},
  "silson_02":  {src:"img/silson_02.svg",  cap:"5세대 실손 세 칸 — 입원 시 돌려받는 비율과 연 한도", credit:"자체 제작"},
  "silson_03":  {src:"img/silson_03.svg",  cap:"보상 계산 공식과 5세대 통원 예시", credit:"자체 제작"},
  "injury_01":  {src:"img/injury_01.svg",  cap:"상해의 3요건, 상해와 재해의 차이", credit:"자체 제작"},
  "care_01":    {src:"img/care_01.svg",    cap:"돌봄 장소별로 나오는 간병 담보", credit:"자체 제작"},
  "care_04":    {src:"img/care_04.svg",    cap:"장기요양 신청 절차와 등급별 요양원 입소", credit:"자체 제작"},
  "disclose_01":{src:"img/disclose_01.svg",cap:"고지의무(계약 전)와 통지의무(계약 후)", credit:"자체 제작"},
  "disclose_04":{src:"img/disclose_04.svg",cap:"고지의무 위반 해지 기간 — 2년·3년 규칙", credit:"자체 제작"},
  "disclose_07":{src:"img/disclose_07.svg",cap:"표준 질문표 다섯 문항의 기간", credit:"자체 제작"},
  "dental_04":  {src:"img/dental_04.svg",  cap:"치아보험 면책·감액 기간(무진단형 예시)", credit:"자체 제작"},
  "kids_02":    {src:"img/kids_02.svg",    cap:"임신 주수별 검사와 태아특약 가입 시기", credit:"자체 제작"},
  "nonlife_09": {src:"img/drive_3law.svg", cap:"교통사고 책임 세 갈래 — 민사·형사·행정", credit:"자체 제작"},
  "pension_01": {src:"img/pension_01.svg", cap:"연금의 층 — 0층부터 3층, 그리고 주택연금", credit:"자체 제작"},
  "tax_01":     {src:"img/tax_01.svg",     cap:"돈의 흐름 다섯 순간과 세금", credit:"자체 제작"},
  "inherit_02": {src:"img/inherit_02.svg", cap:"상속 순위와 법정상속분", credit:"자체 제작"},
  "inherit_05": {src:"img/inherit_05.svg", cap:"상속세 간이 계산 예시(교육용 가정)", credit:"자체 제작"},
  "inherit_08": {src:"img/inherit_08.svg", cap:"보험료를 낸 사람에 따라 달라지는 사망보험금 세금", credit:"자체 제작"},
  "needs_08":   {src:"img/needs_08.svg",   cap:"필요보장액 계산 예시(가정)", credit:"자체 제작"},
  "comply_02":  {src:"img/comply_02.svg",  cap:"청약철회·계약 취소·위법계약해지 비교", credit:"자체 제작"},
  "comply_06":  {src:"img/comply_06.svg",  cap:"부당승환 판단 기간 — 1개월과 6개월", credit:"자체 제작"},
  "simple_02":  {src:"img/simple_02.svg",  cap:"간편심사 3·N·5 질문 세 칸", credit:"자체 제작"},
  "struct_02":  {src:"img/struct_02.svg",  cap:"갱신형과 비갱신형 보험료 흐름(개념도)", credit:"자체 제작"}
});
