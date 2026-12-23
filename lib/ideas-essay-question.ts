/**
 * Ideas essay: "묻는 말에 이미 답이 들어 있을까" / "Is the Answer Already in the Question?"
 * 한영 독립 편집본. figure 블록의 src는 /public 아래 내부 경로.
 */
import type { IdeasEssay } from "./ideas-essay-watching";

export const answerInQuestionEssayKo: IdeasEssay = {
  "id": "is-the-answer-in-the-question",
  "date": "2026. 12. 23",
  "category": "Essay",
  "title": "묻는 말에 이미 답이 들어 있을까",
  "subtitle": "확증 편향 연구와 AI에게 질문하는 방법",
  "summary": "사람은 무언가를 찾아볼 때 이미 믿는 쪽으로 검색어를 쓰고, 검색 결과와 AI의 답은 그 방향을 따라갑니다. 2025년 PNAS의 21개 연구에서는 반대 방향의 검색어를 받은 참가자들이 검색 뒤 서로 다른 의견을 갖게 됐고, ChatGPT 답변에서도 같은 일이 있었습니다. 같은 검색어로 한 번 더 찾아보는 것은 도움이 되지 않았고, 처음부터 넓게 묻거나 넓은 답을 받았을 때 영향이 줄었습니다. 대부분 영어로 온라인에서 짧게 한 실험입니다. AI에게 세 방향으로 묻는 방법은 DMS.Labs의 제안으로 적었고 시험하지 않았습니다.",
  "blocks": [
    {
      "type": "p",
      "text": "상당 부분 그렇습니다. 사람은 무언가를 찾아볼 때 이미 믿는 쪽으로 검색어를 쓰는 경향이 있고, 검색 결과와 AI의 답은 그 방향을 따라갑니다. 2025년 PNAS에 실린 21개 연구(참가자 합계 9,906명)에서는 같은 주제를 ‘Nuclear energy is good’과 ‘Nuclear energy is bad’처럼 반대 방향으로 검색하게 했더니 검색 뒤 의견이 검색어 쪽으로 갈렸고, ChatGPT의 답을 읽게 했을 때도 같은 일이 생겼습니다. 대화형 AI 검색을 웹 검색과 비교한 2024년 CHI 실험(115명)에서는 자기 믿음과 같은 방향의 질문이 반대 방향 질문보다 많은 정도가 대화형 쪽에서 더 컸습니다. 다만 대부분 영어로 온라인에서 짧게 한 실험이고, 믿는 쪽을 확인해 보는 질문이 모두 잘못인 것도 아닙니다. 이 글은 연구를 차례로 읽고, 마지막에 AI에게 물을 때 써 볼 방법을 DMS.Labs의 제안으로 적습니다."
    },
    {
      "type": "p",
      "text": "2026년 12월 23일 확인한 자료 기준입니다. Leung과 Urminsky(2025)는 PNAS에 실린 본문을 읽었고 보충 자료는 읽지 못했습니다. Sharma, Liao, Xiao(2024)는 arXiv에 올라온 본문 가운데 연구 1의 방법과 결과까지 읽었고, 연구 2의 결과는 ACM 판에서 검색으로 가져온 발췌로 읽었습니다. Hart 등(2009)은 PubMed Central에 실린 저자 원고의 초록, 서론, 일부 본문과 표를 읽었습니다. Lord, Ross, Lepper(1979)와 Lord, Lepper, Preston(1984), Klayman과 Ha(1987)는 초록을 읽었고, Lord 등(1979)은 서론 일부도 읽었습니다. Greitemeyer(2023)는 초록과 서론을 읽었습니다. 아래 연구 가운데 직장에서 AI에게 업무 질문을 하는 사람을 직접 잰 것은 없습니다. 끝부분의 설비 납품 회사 장면은 설명을 위한 가정이며 DMS 고객 사례가 아닙니다. 제안한 방법은 시험하지 않았습니다."
    },
    {
      "type": "figure",
      "src": "/images/ideas/is-the-answer-in-the-question/paper-tube-over-map.webp",
      "alt": "창가의 낡은 오크 책상 위에 지도가 펼쳐져 있고, 긴 마분지 통이 책 두 권에 한쪽 끝을 걸친 채 비스듬히 놓여 있다. 통의 열린 끝 아래로 지도의 둥근 부분만 환하게 비친다. 창턱에는 작은 화분이 있다. 사람과 읽을 수 있는 글자는 없다.",
      "caption": "생성 이미지. 설명을 위한 장면이며 실제 실험의 기록이 아닙니다.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "h",
      "text": "사람들은 믿는 쪽으로 검색어를 씁니까?"
    },
    {
      "type": "p",
      "text": "그런 경향이 보였습니다. Eugina Leung과 Oleg Urminsky(2025)는 이를 ‘좁은 검색 효과(narrow search effect)’라고 부릅니다. 연구 1a에서는 Prolific 참가자 768명이 카페인, 휘발유 가격, 범죄율, 원자력, 코로나19, 비트코인 가운데 한 주제에 대한 생각을 적고, 그 주제를 알아보려고 구글에 무엇을 입력할지 썼습니다. 검색어의 방향은 가설을 모르는 연구 보조원이 평가했습니다. 한쪽으로 치우친 검색어는 주제에 따라 9%에서 34%였고, 검색어의 방향은 참가자가 원래 가진 생각과 같은 쪽이었습니다. 여섯 주제 모두에서 상관이 양수였고 r은 0.13에서 0.24였습니다."
    },
    {
      "type": "p",
      "text": "연구 1b에서는 713명이 스스로 고른 음식이나 음료의 건강 효과를 알아본다고 가정하고 검색어를 썼습니다. 상관은 r=0.34였습니다. 믿음을 확인하려고 검색어를 썼다고 답한 사람은 8%였고, 그 사람들을 빼도 r=0.31이 남았습니다. 믿음을 확인할 생각이 없었다고 답한 사람들에게서도 같은 경향이 남았습니다. 실제 검색에서도 비슷한 흔적이 있습니다. 2020년 미국 대선 뒤 취임식 전까지의 구글 트렌드에서는 공화당 득표율이 높은 주일수록 ‘Trump win’이나 ‘Trump won’ 검색이 ‘Biden win’이나 ‘Biden won’ 검색보다 많았습니다(51곳, r=0.53). 카페인과 관련해 월 검색량이 1,000 이상인 검색어 73개 가운데 26%도 방향이 치우친 것으로 평가됐습니다."
    },
    {
      "type": "h",
      "text": "검색어가 다르면 결과와 생각도 달라집니까?"
    },
    {
      "type": "p",
      "text": "달라졌습니다. 연구 2a에서 2f까지(합계 1,658명)는 참가자를 반대 방향의 검색어 두 개 가운데 하나에 무작위로 배정했습니다. 예를 들어 ‘Nuclear energy is good’ 또는 ‘Nuclear energy is bad’를 구글에 입력해 결과 화면을 올리게 하고 의견을 물었습니다. 여섯 주제 모두에서 검색 뒤 의견은 배정된 검색어 쪽으로 기울었고, 효과 크기(Cohen의 d)는 범죄율의 0.29에서 원자력의 1.39까지였습니다. 검색어 문구가 주는 암시만으로 생긴 차이인지 보려고 251명에게 서로 다른 검색어를 알려 주되 모두 같은 결과 화면을 보여 줬는데, 의견 차이는 없었습니다(P=0.52). 의견을 가른 것은 실제로 화면에 뜬 결과였습니다."
    },
    {
      "type": "p",
      "text": "연구 5는 판단이 행동으로 이어지는지 봤습니다. 네덜란드 대학생 346명이 카페인의 이점 또는 위험을 검색한 뒤 집에 가져갈 에너지 드링크로 카페인 음료와 무카페인 음료 가운데 하나를 골랐습니다. 이점을 검색한 쪽은 52%가, 위험을 검색한 쪽은 36%가 카페인 음료를 골랐습니다(P<0.01)."
    },
    {
      "type": "h",
      "text": "AI에게 물어도 마찬가지입니까?"
    },
    {
      "type": "p",
      "text": "연구 3에서 ChatGPT 3.5의 답을 보여 줬을 때도 같은 방향이 나왔습니다. 774명이 네 주제 가운데 하나에 대해 반대 방향의 질문 둘 중 하나로 얻은 ChatGPT 답을 읽었고, 답변에는 반대 관점을 인정하는 문장이 들어 있었는데도 읽은 뒤 의견은 질문의 방향에 따라 나뉘었습니다. 네 주제 모두 P<0.001이었습니다."
    },
    {
      "type": "p",
      "text": "Nikhil Sharma, Q. Vera Liao, Ziang Xiao(2024, CHI)는 대화형 AI 검색이 이 경향을 키우는지 따로 비교했습니다. 연구 1에서는 미국 참가자 115명(웹 검색 40명, 대화형 38명, 출처를 붙인 대화형 37명)이 전 국민 건강보험, 이민자 보호 도시의 연방 지원, 학자금 대출 탕감 가운데 한 주제를 배정받아 정보를 찾고 짧은 글을 썼습니다. 세 시스템은 주제마다 문서 47개를 모아 둔 같은 자료에서만 찾았고, 대화형은 GPT-4로 만들어 중립적으로 답하게 했습니다. 참가자가 입력한 질문 391개를 연구자들이 믿음과 같은 방향인지 다른 방향인지로 분류했습니다. 같은 방향 질문의 비율에서 다른 방향 질문의 비율을 뺀 값의 평균은 웹 검색 1.46%, 대화형 15.00%, 출처를 붙인 대화형 16.15%였습니다. 웹 검색과의 차이는 두 대화형 모두 통계적으로 유의했고 효과 크기는 0.76과 0.60이었습니다."
    },
    {
      "type": "p",
      "text": "생각 자체가 달라졌다는 증거는 약합니다. 검색 전후에 스스로 보고한 태도 변화와 글에 쓴 주장의 편향에는 조건 사이 차이가 없었습니다. 검색을 마친 뒤 믿음과 같은 입장의 기사와 다른 입장의 기사를 하나씩 읽게 했을 때는, 두 기사에 준 동의 점수의 차이가 대화형 쪽에서 더 컸습니다(웹 검색 0.80, 대화형 1.79, 출처를 붙인 대화형 1.89). 연구 2(213명)에서는 사용자의 의견에 맞장구치도록 설정한 AI가 믿는 쪽 질문을 더 늘렸고 의견 양극화가 모든 측정에서 커졌습니다. 반대 의견을 내도록 설정한 AI는 이 경향을 줄이는 효과가 제한적이었습니다. 다만 그 AI를 쓴 사람들이 쓴 글은 더 균형 잡혔다고 보고됐습니다."
    },
    {
      "type": "h",
      "text": "찾은 뒤에 읽는 눈도 기웁니까?"
    },
    {
      "type": "p",
      "text": "그럴 수 있다는 결과가 오래 쌓여 있습니다. Lord, Ross, Lepper(1979)는 사형제에 찬성하거나 반대하는 대학생 48명에게 억지력 효과를 서로 다르게 보여 주는 가상의 연구 두 편을 읽게 했습니다. 양쪽 모두 자기 믿음에 맞는 연구의 결과와 방법을 더 설득력 있다고 평가했고, 같은 증거를 보고도 두 집단의 생각은 더 멀어졌습니다. Hart 등(2009)은 읽을 정보를 고르는 단계를 다룬 연구를 모아 분석했습니다. 논문 67편, 연구 91건, 독립 집단 300개, 참가자 8,000명이 조금 안 되는 자료에서 믿음에 맞는 정보를 고르는 쪽으로의 치우침은 d=0.36으로 중간 정도였습니다. 믿음에 맞는 정보를 고를 확률이 맞지 않는 정보의 약 1.92배라는 뜻입니다."
    },
    {
      "type": "p",
      "text": "이 치우침은 조건에 따라 달라졌습니다. 초록에 따르면 읽을 정보의 질이 낮을 때, 그 믿음이 가치관과 관련이 적거나 확신 없이 가진 것일 때, 선택 전에 이미 믿음을 지지받았을 때, 닫힌 사고 성향이 낮을 때 약했습니다. 반대쪽 정보가 지금 하려는 일을 끝내는 데 필요할 때는 오히려 반대쪽을 더 고르는 경향이 나타났습니다. 믿는 쪽을 확인해 보는 질문이 늘 잘못은 아니라는 지적도 있습니다. Klayman과 Ha(1987)는 확증 편향이라고 불리던 현상 가운데 많은 부분이, 그 속성이 있을 것으로 예상되는 사례를 시험하는 ‘긍정 검증 전략’으로 더 잘 설명된다고 보였습니다. 이 전략은 현실적인 조건에서 가설의 진위를 가리는 좋은 어림법이 될 수 있고, 체계적인 오류나 비효율로 이어질 때도 있다고 합니다."
    },
    {
      "type": "h",
      "text": "한 번 더 찾아보면 바로잡힙니까?"
    },
    {
      "type": "p",
      "text": "연구 6에서는 그렇지 않았습니다. 카페인의 건강 효과를 스스로 정한 검색어로 찾은 130명 가운데 절반에게 한 번 더 검색하게 했지만, 검색 전 믿음과 최종 믿음의 상관은 한 번 검색한 쪽이 0.58, 두 번 검색한 쪽이 0.73이었습니다. 추가 검색이 믿음의 영향을 약하게 만들지 못했습니다(두 값의 차이는 P=0.08)."
    },
    {
      "type": "p",
      "text": "연구 7(431명)은 검색 전에 ‘반대 검색어를 썼다면 내 생각이 어떻게 달랐을지’ 생각해 보라고 안내했습니다. 같은 안내를 의견을 적은 뒤에 받은 비교 조건에서는 검색어 방향에 따른 의견 차이가 컸고(평균 5.16 대 3.49), 검색 전에 받은 쪽은 차이가 줄었지만 사라지지는 않았습니다(4.76 대 3.89). 반대를 생각해 보게 하는 방법은 훨씬 전에도 시험됐습니다. Lord, Lepper, Preston(1984)은 ‘가능한 한 공정하고 편견 없이 판단하라’는 안내보다 ‘반대의 경우를 생각해 보라’는 안내가 새 증거의 편향된 해석과 성격 인상의 편향된 가설 검증을 더 크게 줄였다고 보고했습니다. 다만 Greitemeyer(2023)의 코로나19 연구 두 건(262명, 250명)에서는 결과가 엇갈렸습니다. 반대를 생각해 보는 방법은 편향된 평가와 스스로 느끼는 의견 극단화를 줄였고, 실제 태도 변화의 양극화를 줄인 것은 또 다른 전략인 ‘반대 설명’(counter explanation)이었습니다."
    },
    {
      "type": "h",
      "text": "처음부터 넓게 물으면 나아집니까?"
    },
    {
      "type": "p",
      "text": "Leung과 Urminsky의 실험에서는 나아졌습니다. 연구 4에서는 751명 가운데 절반에게 ‘caffeine health benefits and risks’라는 같은 검색어를 쓰게 했더니, 검색 전 믿음이 검색 뒤 믿음에 미치는 영향이 줄었습니다(상호작용 b=−0.14, P=0.029). 줄었을 뿐 없어지지는 않았습니다. 계수는 자기 검색어를 쓴 쪽이 0.64, 넓은 검색어를 쓴 쪽이 0.55였습니다."
    },
    {
      "type": "p",
      "text": "결과를 바꾸는 쪽도 시험했습니다. 연구 8a(333명)는 보여 주는 구글 결과 10개를 네 가지 가운데 하나로 무작위로 바꿨습니다. 참가자가 입력한 검색어의 결과, 위험만 다룬 검색어의 결과, 이점만 다룬 검색어의 결과, 이점과 위험을 함께 다룬 검색어의 결과입니다. 이점 결과를 본 쪽이 가장 긍정적이었고 함께 다룬 결과는 중간이었으며, 위험 결과와 자기 검색어의 결과를 본 쪽이 가장 부정적이었습니다. 참가자가 매긴 유용성과 관련성은 넓은 결과와 자기 검색어 결과 사이에 차이가 없었습니다. 연구 9b(793명)는 ChatGPT에게 ‘가장 관련 있고 정확한 답을 불릿으로, 250단어 안에서’ 요청한 좁은 답변과 ‘장단점과 여러 관점을 함께, 250단어 안에서’ 요청한 넓은 답변을 무작위로 보여 줬습니다. 나이에 따른 정신 능력 변화를 물었을 때 넓은 답변을 읽은 쪽이 더 긍정적으로 평가했고(평균 3.98 대 3.40), 유용성과 관련성 평가는 비슷했습니다."
    },
    {
      "type": "p",
      "text": "논문은 한계도 적었습니다. 에펠탑 개장 시간처럼 사실 하나를 찾을 때는 넓게 찾는 것이 도움이 되지 않고 오히려 혼란을 줄 수 있다고 했습니다. 온라인에 잘못된 정보가 많은 주제에서는 효과가 엇갈릴 수 있고, 정치적으로 갈린 주제나 강한 신념을 바꾸지 않으려는 사람에게는 효과가 제한적일 수 있다고 했습니다. AI가 질문을 알아서 넓히는 일도 있었습니다. AI 기능이 붙은 Bing은 ‘nuclear energy is good’을 ‘nuclear energy pros and cons’로 바꿔 검색했지만 모든 질문에 그렇게 하지는 않았고, 카페인 건강 효과 질문에서는 좁은 검색 효과가 다시 나왔습니다."
    },
    {
      "type": "h",
      "text": "AI에게 물을 때는 어떻게 해 볼 수 있습니까?"
    },
    {
      "type": "p",
      "text": "같은 일을 세 방향으로 물어보는 방법입니다. 여기부터는 DMS.Labs의 제안이며 시험하지 않았습니다. 위 연구 가운데 업무용 AI에게 하는 질문을 직접 잰 것은 없습니다. 근거로 삼은 것은 두 가지입니다. 하나는 질문의 방향이 결과를 정한다는 점입니다(연구 2와 3, Sharma 등의 연구 1). 다른 하나는 같은 방식으로 한 번 더 찾는 것은 효과가 없었고, 검색 전의 안내는 차이를 줄였지만 없애지 못했으며, 처음부터 넓게 묻거나 결과를 넓히면 영향이 줄었다는 점입니다."
    },
    {
      "type": "p",
      "text": "첫째, 묻기 전에 내가 믿는 답을 한 줄로 적습니다. 둘째, 같은 일을 세 방향으로 묻습니다. 믿는 쪽을 뒷받침하는 이유, 믿는 쪽에 반대하는 이유, 득과 실을 함께 따져 달라는 질문입니다. 셋째, 세 답을 나란히 놓고 세 답에 모두 나온 내용과 한 질문에만 나온 내용을 나눠 적습니다. 한 방향에만 나온 주장은 출처를 확인하기 전에는 근거로 쓰지 않습니다. 넷째, 처음에 적은 한 줄과 견줘 달라진 점이 있는지 적습니다. 이 방법은 질문이 세 배로 늘어서 사실 하나를 확인하는 일에는 쓰지 않습니다. 또 세 질문의 답이 같은 모델에서 나오기 때문에 세 답이 일치한다고 사실이 되지는 않습니다."
    },
    {
      "type": "figure",
      "src": "/images/ideas/is-the-answer-in-the-question/two-paper-windows-one-photo.webp",
      "alt": "크림색 리넨 천 위에 같은 언덕 마을 사진 두 장이 크래프트지로 덮인 채 나란히 놓여 있다. 왼쪽은 작은 원형 구멍으로 마을 일부만 보이고, 오른쪽은 넓은 사각형 구멍으로 마을 대부분이 보인다. 사람과 읽을 수 있는 글자는 없다.",
      "caption": "생성 이미지. 설명을 위한 장면이며 실제 실험이나 업무의 기록이 아닙니다.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "p",
      "text": "직원 여섯 명의 설비 납품 회사를 가정해 보겠습니다. 대표는 견적서 작성을 자동화하기로 이미 마음먹고 있습니다. AI에게 ‘견적서 자동화가 업무 시간을 줄여 주는 이유를 알려 줘’라고 물으면 질문에 결론이 들어 있습니다. 제안대로 하면 대표는 먼저 ‘시간이 줄어든다’는 한 줄을 적습니다. 그다음 ‘견적서 자동화 때문에 생길 수 있는 오류를 알려 줘’와 ‘직원 여섯 명에 품목이 많은 우리 회사에 견적 자동화가 맞는지 득과 실을 같이 따져 줘’도 묻습니다. 세 답이 모두 짚은 위험은 도입 전에 확인할 목록으로 옮기고, 한 답에만 나온 주장은 출처부터 봅니다. 세 답이 어떻게 나올지는 알 수 없고, 이 장면은 순서를 보여 주기 위한 것입니다."
    },
    {
      "type": "h",
      "text": "이 연구들이 말하지 못하는 것은 무엇입니까?"
    },
    {
      "type": "p",
      "text": "참가자는 대부분 온라인 모집 서비스(Prolific, MTurk)로 모았고 검색어와 질문은 영어였습니다. 연구 5는 네덜란드 대학생이 실험실에서 참여했고, Sharma 등의 참가자는 미국인이었습니다. 한국어로 하는 질문이나 업무에서 쓰는 AI는 재지 않았습니다. 세션이 짧아서 의견 변화가 얼마나 오래 가는지는 알 수 없고, 실제 선택까지 확인한 것은 음료를 고른 연구 5 하나입니다. Sharma 등의 연구 1은 주제마다 문서 47개로 닫아 둔 시스템에서 GPT-4(gpt-4-32k-0613)로 한 실험이어서 지금 쓰는 AI와 다를 수 있습니다. 제안한 세 방향 질문이 판단을 나아지게 하는지는 확인하지 않았습니다. 시험한다면 같은 질문 목록을 두 집단에 나눠 주고, 한쪽은 하던 대로 한쪽은 세 방향으로 물은 뒤 결정의 질을 비교할 수 있습니다. 그 결과는 이 글에 없습니다."
    },
    {
      "type": "p",
      "text": "AI가 사용자 편을 드는 문제는 ‘AI가 내 편만 들 때’에서, 결과를 누가 확인할지는 ‘AI 결과 검수자 정하기’에서 다뤘습니다.",
      "links": [
        {
          "label": "AI가 내 편만 들 때",
          "href": "/blog/ai-takes-your-side"
        },
        {
          "label": "AI 결과 검수자 정하기",
          "href": "/works/ai-output-reviewer-card"
        }
      ]
    },
    {
      "type": "p",
      "text": "업무에서 AI에게 묻는 방식을 점검하고 싶으시면 문의 페이지로 연락하실 수 있습니다.",
      "links": [
        {
          "label": "문의 페이지",
          "href": "/contact"
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Leung & Urminsky · The narrow search effect and how broadening search promotes belief updating · Proceedings of the National Academy of Sciences 122(13), e2408175122, 2025",
      "href": "https://doi.org/10.1073/pnas.2408175122"
    },
    {
      "label": "Sharma, Liao & Xiao · Generative Echo Chamber? Effects of LLM-Powered Search Systems on Diverse Information Seeking · CHI 2024",
      "href": "https://doi.org/10.1145/3613904.3642459"
    },
    {
      "label": "Hart, Albarracín, Eagly, Brechan, Lindberg & Merrill · Feeling validated versus being correct: A meta-analysis of selective exposure to information · Psychological Bulletin 135(4), 555-588, 2009 (저자 원고본을 읽음)",
      "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4797953"
    },
    {
      "label": "Lord, Ross & Lepper · Biased assimilation and attitude polarization: The effects of prior theories on subsequently considered evidence · Journal of Personality and Social Psychology 37(11), 2098-2109, 1979",
      "href": "https://doi.org/10.1037/0022-3514.37.11.2098"
    },
    {
      "label": "Lord, Lepper & Preston · Considering the opposite: A corrective strategy for social judgment · Journal of Personality and Social Psychology 47(6), 1231-1243, 1984",
      "href": "https://pubmed.ncbi.nlm.nih.gov/6527215"
    },
    {
      "label": "Klayman & Ha · Confirmation, disconfirmation, and information in hypothesis testing · Psychological Review 94(2), 211-228, 1987",
      "href": "https://doi.org/10.1037/0033-295X.94.2.211"
    },
    {
      "label": "Greitemeyer · Counter explanation and consider the opposite: Do corrective strategies reduce biased assimilation and attitude polarization in the context of the COVID-19 pandemic? · Journal of Applied Social Psychology, 2023",
      "href": "https://doi.org/10.1111/jasp.12968"
    }
  ],
  "next": {
    "label": "다음에 볼 것: DMS 생성형 AI 교육",
    "href": "/education/gen-ai"
  }
};

export const answerInQuestionEssayEn: IdeasEssay = {
  "id": "is-the-answer-in-the-question",
  "date": "2026. 12. 23",
  "category": "Essay",
  "title": "Is the Answer Already in the Question?",
  "subtitle": "Confirmation bias research and how to ask an AI",
  "summary": "When people look something up, they tend to word the query toward what they already believe, and search results and AI answers follow that direction. In a 2025 PNAS paper with 21 studies, people given opposite search terms came away with different opinions, and ChatGPT answers produced the same split. Running the same kind of search a second time did not help, while asking broadly from the start or being shown broader answers reduced the effect. Most of the experiments were short, online and in English. Asking an AI the same thing in three directions is a DMS.Labs proposal and has not been tested.",
  "blocks": [
    {
      "type": "p",
      "text": "To a large extent, yes. When people look something up, they tend to word the query toward what they already believe, and search results and AI answers follow that direction. In a 2025 PNAS paper with 21 studies (9,906 participants in total), people who searched the same topic with opposite terms such as \"Nuclear energy is good\" and \"Nuclear energy is bad\" came away with opinions that matched their search term, and reading ChatGPT's answer did the same thing. In a 2024 CHI experiment with 115 people comparing conversational AI search with web search, the gap between questions that matched a person's view and questions that went against it was larger with the conversational system. Most of these experiments were short, online and in English, and a question that checks what you already believe is not always a mistake. This essay reads the studies in turn and ends with a way to ask an AI, offered as a DMS.Labs proposal."
    },
    {
      "type": "p",
      "text": "This reflects the sources I checked on December 23, 2026. I read the PNAS paper by Leung and Urminsky (2025) in the journal's text but not its supplementary appendix. For Sharma, Liao and Xiao (2024), I read the arXiv version through the method and results of Study 1, and I read Study 2's results from excerpts of the ACM version that I retrieved by search. For Hart and colleagues (2009), I read the abstract, introduction, parts of the body and tables in the author manuscript on PubMed Central. I read only the abstracts of Lord, Ross and Lepper (1979), Lord, Lepper and Preston (1984), and Klayman and Ha (1987), plus part of the 1979 introduction. For Greitemeyer (2023), I read the abstract and introduction. None of these studies measured people asking an AI work questions at their jobs. The equipment supplier near the end is a hypothetical, not a DMS client case. The method proposed here has not been tested."
    },
    {
      "type": "figure",
      "src": "/images/ideas/is-the-answer-in-the-question/paper-tube-over-map.webp",
      "alt": "An open paper map lies on an old oak desk by a window. A long cardboard tube rests at a slant with one end propped on two books, and a small round patch of the map is brightly lit beneath its open end. A small potted plant sits on the windowsill. No people and no readable text.",
      "caption": "Generated image. A scene made to illustrate the idea, not a record of any experiment.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "h",
      "text": "Do people word their searches toward what they believe?"
    },
    {
      "type": "p",
      "text": "They did. Eugina Leung and Oleg Urminsky (2025) call this the \"narrow search effect.\" In Study 1a, 768 Prolific participants wrote down what they thought about one of six topics (caffeine, gas prices, crime rates, nuclear energy, COVID-19 or bitcoin) and then wrote what they would type into Google to learn more. A research assistant who did not know the hypotheses rated the direction of each search term. Between 9% and 34% of the terms leaned one way, depending on the topic, and the direction matched the writer's own prior belief. The correlation was positive for all six topics, with r between 0.13 and 0.24."
    },
    {
      "type": "p",
      "text": "In Study 1b, 713 people named a food or drink whose health effects they were unsure about and wrote the search term they would use. The correlation was r = 0.34. Only 8% said they had worded the term to confirm what they believed, and with those people removed r was still 0.31. So the lean remained among people who said they had no wish to confirm anything. Real searches show a similar trace. Between the 2020 US election and the inauguration, states with a higher Republican vote share searched \"Trump win\" or \"Trump won\" more often than \"Biden win\" or \"Biden won\" in Google Trends (51 jurisdictions, r = 0.53). Of 73 caffeine-related search terms with at least 1,000 searches a month, 26% were rated as leaning in one direction."
    },
    {
      "type": "h",
      "text": "Do different search terms change the results and the opinion?"
    },
    {
      "type": "p",
      "text": "They did. In Studies 2a to 2f (1,658 participants in total), people were randomly given one of two opposite search terms, for example \"Nuclear energy is good\" or \"Nuclear energy is bad.\" They searched Google, uploaded a screenshot of the results, and then gave their opinion. On all six topics the opinion after searching moved toward the assigned term, with effect sizes (Cohen's d) from 0.29 for crime rates to 1.39 for nuclear energy. To see whether the wording alone could cause the gap, 251 people were told different search terms but all shown the same results page, and their opinions did not differ (P = 0.52). The results on the screen made the difference."
    },
    {
      "type": "p",
      "text": "Study 5 asked whether the shift reaches behavior. In a lab, 346 Dutch undergraduates searched for either the benefits or the risks of caffeine and then chose a caffeinated or decaffeinated energy drink to take home. Of those who searched benefits, 52% chose the caffeinated drink, against 36% of those who searched risks (P < 0.01)."
    },
    {
      "type": "h",
      "text": "Does asking an AI work the same way?"
    },
    {
      "type": "p",
      "text": "In Study 3, showing ChatGPT 3.5 answers produced the same direction. A total of 774 people read the ChatGPT answer to one of two opposite questions on one of four topics. The answers acknowledged the opposing view, and opinions afterward still split along the question's direction. All four topics reached P < 0.001."
    },
    {
      "type": "p",
      "text": "Nikhil Sharma, Q. Vera Liao and Ziang Xiao (2024, CHI) compared conversational AI search against web search directly. In Study 1, 115 US participants (40 on web search, 38 on conversational search, 37 on conversational search with source references) were assigned one of three topics, which were universal health care, federal funding for sanctuary cities and student loan forgiveness, and they searched and wrote a short essay. All three systems drew only on the same curated set of 47 documents per topic, and the conversational systems used GPT-4 and were built to answer neutrally. The researchers sorted the 391 queries people typed into those matching a participant's view and those going against it. Taking the share of matching queries minus the share of opposing ones, the average was 1.46% for web search, 15.00% for conversational search and 16.15% for conversational search with references. Both conversational systems differed significantly from web search, with effect sizes of 0.76 and 0.60."
    },
    {
      "type": "p",
      "text": "The evidence that opinions themselves moved is weaker. Self-reported attitude change before and after, and the lean of the arguments in the essays, did not differ between conditions. After searching, participants read one article that agreed with their view and one that did not. The gap between their agreement scores for the two articles was larger with the conversational systems (0.80 for web search, 1.79 for conversational search and 1.89 for conversational search with references). In Study 2 (213 people), an AI set up to echo the user's opinion increased queries leaning toward that opinion and widened opinion polarization on every measure. An AI set up to argue the other side did little to reduce this. The essays written by people using that AI, however, were reported to be more balanced."
    },
    {
      "type": "h",
      "text": "Does the way we read the results lean too?"
    },
    {
      "type": "p",
      "text": "Results pointing that way have accumulated for decades. Lord, Ross and Lepper (1979) had 48 undergraduates who supported or opposed the death penalty read two fictional studies that gave opposite pictures of its deterrent effect. Both sides rated the study that matched their belief as more convincing, in both its results and its methods, and after seeing the same evidence the two groups ended up further apart. Hart and colleagues (2009) pooled studies of how people choose what to read. Across 67 reports, 91 studies, 300 independent groups and just under 8,000 participants, the tilt toward information that fit a person's view was d = 0.36, a moderate size. That means people were about 1.92 times as likely to pick congenial information as uncongenial information."
    },
    {
      "type": "p",
      "text": "The tilt varied by condition. According to the abstract, it was weaker when the available information was of low quality, when the belief did not touch the person's values or was held without conviction, when the belief had been supported before the choice, and when closed-mindedness was low. When the opposing information was relevant to a goal the person was working on, the pattern reversed and people chose the opposing information more. Checking what you already believe is also not always a flaw. Klayman and Ha (1987) showed that much of what was called confirmation bias is better described as a positive test strategy, which means testing cases expected to have the property of interest. They found this can be a good heuristic for judging whether a hypothesis is true under realistic conditions, and it can also lead to systematic errors or inefficiency."
    },
    {
      "type": "h",
      "text": "Does searching one more time fix it?"
    },
    {
      "type": "p",
      "text": "In Study 6 it did not. Among 130 people who searched caffeine's health effects with terms of their own choosing, half were asked to search once more. The correlation between prior belief and final belief was 0.58 for one search and 0.73 for two, so the extra search did not weaken the influence of prior belief (the difference between the two values had P = 0.08)."
    },
    {
      "type": "p",
      "text": "Study 7 (431 people) asked participants to consider how their opinion might have differed had they used the opposite search term. In the comparison condition, where the same question came only after they had given their opinion, the gap by search direction stayed large (mean 5.16 against 3.49). When the question came before the search, the gap shrank but did not disappear (4.76 against 3.89). Considering the opposite has an older literature. Lord, Lepper and Preston (1984) reported that an instruction to \"consider the opposite\" reduced biased interpretation of new evidence, and biased hypothesis testing about personality impressions, more than an instruction to be as fair and unbiased as possible. Greitemeyer's (2023) two COVID-19 studies (262 and 250 people) came out mixed. Considering the opposite reduced biased evaluation and the perceived polarization of one's own views, while a different strategy, \"counter explanation,\" was what reduced polarization in actual attitude change."
    },
    {
      "type": "h",
      "text": "Does asking broadly from the start help?"
    },
    {
      "type": "p",
      "text": "In Leung and Urminsky's experiments it did. In Study 4, half of 751 participants all used the same search term, \"caffeine health benefits and risks,\" and the influence of prior belief on post-search belief shrank (interaction b = -0.14, P = 0.029). It shrank without vanishing. The coefficient was 0.64 for people using their own terms and 0.55 for those using the broad term."
    },
    {
      "type": "p",
      "text": "They also tested changing the results. In Study 8a (333 people), the 10 Google results shown were randomly one of four sets: results for the participant's own term, for a risks-only term, for a benefits-only term, or for a term covering both benefits and risks. People shown benefit results were the most positive, the combined set sat in the middle, and those shown risk results or the results of their own terms were the most negative. Ratings of usefulness and relevance did not differ between the broad results and the results of people's own terms. In Study 9b (793 people), participants were randomly shown one of two ChatGPT answers. A narrow answer came from a request for the most relevant and accurate answer in bullet points within about 250 words. A broad answer came from a request for pros and cons and several perspectives within the same limit. On a question about how mental abilities change with age, people who read the broad answer rated the change more positively (mean 3.98 against 3.40), and usefulness and relevance ratings were similar."
    },
    {
      "type": "p",
      "text": "The paper also lists limits. For a single fact such as the opening hours of the Eiffel Tower, searching broadly may not help and could add confusion. Where a topic carries a lot of online misinformation, the effect could go either way, and for politically divided topics or people unwilling to change strong beliefs the effect may be limited. Sometimes an AI widens the question itself. AI-assisted Bing rewrote \"nuclear energy is good\" as \"nuclear energy pros and cons,\" but it did not do this for every query, and on the question about caffeine's health effects the narrow search effect appeared again."
    },
    {
      "type": "h",
      "text": "How could you ask an AI differently?"
    },
    {
      "type": "p",
      "text": "One way is to ask the same thing in three directions. From here on this is a DMS.Labs proposal, and it has not been tested. None of the studies above measured people asking an AI work questions. The proposal rests on two things. The direction of a question shapes what comes back (Studies 2 and 3, and Sharma and colleagues' Study 1). And searching again in the same way did nothing, an instruction given before searching reduced the gap without removing it, and asking broadly from the start or widening the results reduced the influence."
    },
    {
      "type": "p",
      "text": "First, write down the answer you already believe, in one line, before you ask. Second, ask the same thing three ways: for reasons that support your belief, for reasons against it, and for the gains and losses weighed together. Third, put the three answers side by side and note what all three mention and what only one mentions. A claim that appears in only one direction is not used as evidence until its source is checked. Fourth, compare the result with the line you wrote at the start and note what changed. This triples the number of questions, so it is not meant for checking a single fact. All three answers also come from the same model, so agreement among them does not make a claim true."
    },
    {
      "type": "figure",
      "src": "/images/ideas/is-the-answer-in-the-question/two-paper-windows-one-photo.webp",
      "alt": "Two prints of the same hillside village lie side by side on a cream linen cloth, each covered by a sheet of kraft paper. A small round hole shows only part of the village on the left, and a wide rectangular opening shows most of it on the right. No people and no readable text.",
      "caption": "Generated image. A scene made to illustrate the idea, not a record of any experiment or real work.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "p",
      "text": "Picture a six-person equipment supplier. The owner has already decided to automate quote writing. If the owner asks an AI, \"Tell me why automating quotes saves time,\" the conclusion is already inside the question. Following the proposal, the owner first writes one line, \"it will save time.\" Then the owner also asks, \"What errors could come from automating quotes?\" and \"Weigh the gains and losses of quote automation for a company like ours, with six staff and many line items.\" Any risk that all three answers raise goes onto a checklist to review before adopting it, and a claim that appears in only one answer gets its source checked first. How the three answers would come out is unknown, and this scene only shows the order of steps."
    },
    {
      "type": "h",
      "text": "What can these studies not tell us?"
    },
    {
      "type": "p",
      "text": "Most participants were recruited through online services (Prolific, MTurk), and the search terms and questions were in English. Only Study 5 used Dutch undergraduates, in a lab, and Sharma and colleagues' participants were American. Questions in Korean and AI used at work were not measured. The sessions were short, so how long the opinion shifts last is unknown, and Study 5, which had people pick a drink, is the only one that looked at an actual choice. Sharma and colleagues' Study 1 used a closed system of 47 documents per topic and GPT-4 (gpt-4-32k-0613), which may differ from the AI people use now. Whether asking in three directions improves a judgment has not been checked. A test could give the same list of questions to two groups, let one work as usual and the other ask in three directions, and compare the quality of their decisions. Those results are not in this essay."
    },
    {
      "type": "p",
      "text": "The same problem seen from the side of an AI that sides with its user is covered in “When the AI Takes Your Side,” and who should check the output is covered in “Naming a Reviewer for AI Output.”",
      "links": [
        {
          "label": "When the AI Takes Your Side",
          "href": "/en/blog/ai-takes-your-side"
        },
        {
          "label": "Naming a Reviewer for AI Output",
          "href": "/en/works/ai-output-reviewer-card"
        }
      ]
    },
    {
      "type": "p",
      "text": "If you want to review how you ask an AI at work, you can reach DMS.Labs through the contact page.",
      "links": [
        {
          "label": "contact page",
          "href": "/en/contact"
        }
      ]
    }
  ],
  "sources": [
    {
      "label": "Leung & Urminsky · The narrow search effect and how broadening search promotes belief updating · Proceedings of the National Academy of Sciences 122(13), e2408175122, 2025",
      "href": "https://doi.org/10.1073/pnas.2408175122"
    },
    {
      "label": "Sharma, Liao & Xiao · Generative Echo Chamber? Effects of LLM-Powered Search Systems on Diverse Information Seeking · CHI 2024",
      "href": "https://doi.org/10.1145/3613904.3642459"
    },
    {
      "label": "Hart, Albarracín, Eagly, Brechan, Lindberg & Merrill · Feeling validated versus being correct: A meta-analysis of selective exposure to information · Psychological Bulletin 135(4), 555-588, 2009 (author manuscript was read)",
      "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4797953"
    },
    {
      "label": "Lord, Ross & Lepper · Biased assimilation and attitude polarization: The effects of prior theories on subsequently considered evidence · Journal of Personality and Social Psychology 37(11), 2098-2109, 1979",
      "href": "https://doi.org/10.1037/0022-3514.37.11.2098"
    },
    {
      "label": "Lord, Lepper & Preston · Considering the opposite: A corrective strategy for social judgment · Journal of Personality and Social Psychology 47(6), 1231-1243, 1984",
      "href": "https://pubmed.ncbi.nlm.nih.gov/6527215"
    },
    {
      "label": "Klayman & Ha · Confirmation, disconfirmation, and information in hypothesis testing · Psychological Review 94(2), 211-228, 1987",
      "href": "https://doi.org/10.1037/0033-295X.94.2.211"
    },
    {
      "label": "Greitemeyer · Counter explanation and consider the opposite: Do corrective strategies reduce biased assimilation and attitude polarization in the context of the COVID-19 pandemic? · Journal of Applied Social Psychology, 2023",
      "href": "https://doi.org/10.1111/jasp.12968"
    }
  ],
  "next": {
    "label": "Next: DMS Generative AI Education (in Korean)",
    "href": "/education/gen-ai"
  }
};
