/**
 * Ideas essay: "미리 채워진 칸이 끝까지 가게 할까" / "Does a Head Start Help Us Finish?"
 * 한영 독립 편집본. figure 블록의 src는 /public 아래 내부 경로.
 */
import type { IdeasEssay } from "./ideas-essay-watching";

export const headStartFinishEssayKo: IdeasEssay = {
  "id": "does-a-head-start-help-us-finish",
  "date": "2026. 12. 26",
  "category": "Essay",
  "title": "미리 채워진 칸이 끝까지 가게 할까",
  "subtitle": "진행 표시 연구와 업무 점검표 설계",
  "summary": "필요한 횟수는 그대로 두고 앞의 두 칸을 미리 찍어 준 카드가 더 많이, 더 빨리 끝났다는 현장 실험이 2006년에 두 건 나왔습니다. 세차장 실험에서는 카드를 보상으로 바꾼 비율이 34%와 19%였고, 카페 실험에서는 열 번을 채우는 데 12.7일과 15.6일이 걸렸습니다. 둘 다 한 가게에서 한 작은 실험입니다. 웹 설문의 진행 막대는 일정한 속도로는 이탈을 줄이지 못했고, 초반이 느려 보이는 막대는 이탈 오즈를 1.56배로 높였습니다. 업무 점검표에 쓰는 다섯 칸 카드는 DMS.Labs의 제안으로 적었고 시험하지 않았습니다.",
  "blocks": [
    {
      "type": "p",
      "text": "어느 정도 그렇습니다. 필요한 구매 횟수는 그대로 두고 칸 수만 늘려 앞의 두 칸을 미리 찍어 준 카드가 더 많이, 더 빨리 끝났다는 현장 실험이 2006년에 두 건 나왔습니다. 세차장에서는 미리 찍어 준 카드의 34%가, 빈 카드의 19%가 보상으로 바뀌었습니다. 대학 구내 카페에서는 108명을 둘로 나눠 열 번을 채우게 했더니 평균 기간이 미리 찍어 준 카드 12.7일, 빈 카드 15.6일이었습니다. 다만 둘 다 한 가게에서 한 작은 실험입니다. 웹 설문의 진행 막대를 모아 분석한 연구에서는 일정한 속도로 차오르는 막대가 이탈을 줄이지 못했고, 초반이 느려 보이는 막대는 이탈할 오즈를 1.56배로 높였습니다. 이 글은 연구를 차례로 읽고, 끝에 업무 점검표에 써 볼 방법을 DMS.Labs의 제안으로 적습니다."
    },
    {
      "type": "p",
      "text": "2026년 12월 26일 확인한 자료 기준입니다. Nunes와 Drèze(2006)는 연구 1부터 3까지 본문을 읽었고, Kivetz, Urminsky, Zheng(2006)은 카페 적립 프로그램과 미리 채워 준 칸(연구진은 ‘착시 진행’이라 부릅니다) 실험 부분을 읽었으며 음악 평가 프로그램은 초록으로만 읽었습니다. Koo와 Fishbach(2012)는 서론과 연구 1의 방법과 결과까지 읽었고 연구 2부터 4는 초록과 서론의 소개로 알고 있습니다. Villar 등(2013)과 Conrad 등(2010)은 검색으로 가져온 초록과 본문 발췌를, Bonezzi 등(2011)과 Lu 등(2022)은 초록만 읽었습니다. 아래 연구 가운데 AI 교육 실습이나 업무 자동화의 점검표를 직접 잰 것은 없습니다. 끝부분의 사무실 장면은 설명을 위한 가정이며 DMS 고객 사례가 아닙니다. 제안한 방법은 시험하지 않았습니다."
    },
    {
      "type": "figure",
      "src": "/images/ideas/does-a-head-start-help-us-finish/stamp-card-two-filled.webp",
      "alt": "창가의 낡은 나무 탁자 위에 크림색 종이 카드가 놓여 있고, 한 줄로 열 개의 동그라미가 인쇄돼 있다. 앞의 두 개에는 초록 잉크로 작은 잎 모양 도장이 이미 찍혀 있고 나머지 여덟 개는 비어 있다. 카드 옆에 나무 손잡이 도장과 뚜껑이 열린 인주가 있고, 창턱에는 화분이 있다. 사람과 읽을 수 있는 글자는 없다.",
      "caption": "생성 이미지. 설명을 위한 장면이며 실제 실험의 기록이 아닙니다.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "h",
      "text": "목표에 가까워지면 사람도 빨라집니까?"
    },
    {
      "type": "p",
      "text": "그런 모습이 보였습니다. 쥐는 먹이에 가까워질수록 빨리 달린다는 Hull(1932)의 목표 기울기 가설을 사람에게 가져온 연구가 Kivetz, Urminsky, Zheng(2006)입니다. 대학 구내 카페에서 ‘열 잔을 사면 한 잔 무료’ 카드를 쓴 회원의 완성된 카드 949장, 커피 구매 약 10,000건을 보니 도장이 쌓일수록 다음 구매까지의 간격이 줄었습니다. 첫 간격과 마지막 간격의 평균 차이는 0.7일(약 20%)이었습니다. 카드 하나를 채우는 데 평균 24.6일이 걸렸는데, 첫 간격의 속도로 갔다면 29.4일이었을 것이어서 약 5일(16%)이 줄어든 셈입니다. 첫 보상을 받은 뒤에는 속도가 다시 느려졌다가 두 번째 카드를 향해 또 빨라졌습니다. 연구진은 이렇게 처음으로 돌아갔다 다시 오르는 모양이 시간 흐름이나 습관으로는 설명되지 않는다고 봤습니다."
    },
    {
      "type": "p",
      "text": "분석의 중심은 보상으로 바꾼 카드입니다. 중간에 그만둔 사람은 빠져 있어서 연구진은 미완성 카드 73장을 따로 사들여 비교했고, 그만둔 쪽에서는 목표 기울기가 덜 나타났습니다. 사람마다도 달랐습니다. 개인별 차이를 반영한 분석에서 가속이 뚜렷한 집단이 58%, 같은 방향이지만 통계적으로 유의하지 않은 집단(집단이 작았습니다)이 29%, 가속이 거의 없는 집단이 둘 합쳐 13%였습니다."
    },
    {
      "type": "h",
      "text": "이미 두 칸이 찍혀 있으면 끝까지 갑니까?"
    },
    {
      "type": "p",
      "text": "Nunes와 Drèze(2006)는 같은 일을 다르게 보여 주면 어떻게 되는지 세차장에서 시험했습니다. 2004년 4월 둘째와 셋째 토요일에 한 세차장이 카드 300장을 무작위로 나눠 줬습니다. 절반은 여덟 번 세차하면 한 번 무료인 빈 카드였고, 나머지 절반은 열 번 세차하면 무료인 카드에 ‘오늘 특별 행사’라며 도장 두 개를 미리 찍어 둔 것이었습니다. 앞으로 해야 할 세차는 두 카드 모두 여덟 번입니다. 이후 9개월 동안 보상으로 바뀐 카드는 80장이었고, 미리 찍힌 쪽은 34%, 빈 카드 쪽은 19%였습니다(P<0.01). 세차 사이의 간격은 평균 2.9일 짧았고, 세차를 거듭할수록 간격이 평균 0.5일씩 줄었습니다."
    },
    {
      "type": "p",
      "text": "같은 해 Kivetz 등은 앞의 카페에서 108명에게 열 칸 카드나 열두 칸 카드를 무작위로 건넸습니다. 열두 칸 카드에는 ‘가입하는 누구에게나 주는 보너스’ 도장 두 개가 미리 찍혀 있었습니다. 필요한 구매는 두 카드 모두 열 번입니다. 열 번을 채우는 데 걸린 평균 기간은 빈 카드 15.6일, 보너스 카드 12.7일이었고 중앙값은 15일과 10일이었습니다(P<0.05)."
    },
    {
      "type": "p",
      "text": "두 결과 모두 한 곳의 한 가게에서 나왔습니다. Nunes와 Drèze도 한계를 적었는데, 이 현장 실험은 여덟 번을 다 채운 사람의 속도는 볼 수 있어도 중간에 그만둔 사람의 노력은 볼 수 없다는 것입니다. 이번에 찾아본 범위에서는 두 연구를 큰 표본으로 사전등록해 다시 해 본 연구를 찾지 못했습니다."
    },
    {
      "type": "h",
      "text": "공짜로 받은 칸이라서 효과가 난 것은 아닙니까?"
    },
    {
      "type": "p",
      "text": "이미 들인 것을 버리기 싫은 마음, 곧 매몰비용 때문이라는 설명이 가능합니다. Nunes와 Drèze의 연구 2(대학생 146명, 가상의 식당 쿠폰 시나리오)에서는 미리 준 칸의 금액을 12.5달러에서 30달러로 바꿔도 프로그램에 대한 인상에 차이가 없었습니다(P=0.27). 반면 진행 비율이 3분의 1일 때가 6분의 1일 때보다 점수가 높았습니다(6.26 대 5.55, P=0.05). Kivetz 등의 설문(열차 대기 승객 118명)에서는 카드를 잃어버렸다고 상상하게 했습니다. 자기가 두 번 사서 두 칸이 찍힌 조건이 보너스 두 칸 조건이나 빈 카드 조건보다 더 속상해했고(2.1 대 1.7), 보너스 조건과 빈 카드 조건은 서로 같았습니다. 연구진은 보너스 칸이 이미 쓴 돈처럼 느껴져서 생긴 효과로 보기 어렵다고 해석했습니다."
    },
    {
      "type": "p",
      "text": "이유를 대는 일이 중요한지도 시험했습니다. 주류 매장 방문객 240명에게 가상의 적립 프로그램을 보여 준 연구 3에서, 구매 횟수로 센 칸을 이유 없이 주면 칸을 주지 않은 경우와 차이가 없었습니다(4.24 대 4.06). ‘오늘 오셨으니’라는 억지스러운 이유든 ‘구매 기록이 있으니’라는 그럴듯한 이유든 이유가 붙으면 점수가 올랐습니다(5.33과 5.20). 포인트로 세면 이유가 없어도 올랐습니다(4.79 대 4.11). 이 결과를 ‘아무 이유나 붙이면 된다’로 읽어서는 안 됩니다. 실험에서 주는 칸은 꾸며 낸 진행이었고, 이 글의 제안과 가장 크게 갈리는 지점이 여기입니다. 아래 제안에서는 실제로 끝낸 일만 칸으로 셉니다."
    },
    {
      "type": "h",
      "text": "채운 칸과 남은 칸 가운데 무엇을 보여 줘야 합니까?"
    },
    {
      "type": "p",
      "text": "같은 진행도 어디를 보여 주느냐에 따라 달라질 수 있습니다. Koo와 Fishbach(2012)는 채운 칸과 남은 칸 가운데 더 작은 쪽에 주의가 가면 동기가 커진다는 ‘작은 영역 가설’을 세웠습니다. 연구 1은 한국의 한 대도시 초밥 뷔페 식당에서 4개월 동안 한 현장 실험입니다. ‘열 끼를 먹으면 한 끼 무료’ 카드 907장을 나눠 주면서, 절반은 식사마다 도장을 찍는 카드(채운 칸을 보게 됨), 절반은 그림 열 개를 하나씩 펀치로 뚫는 카드(남은 칸을 보게 됨)로 했습니다. 카드를 들고 다시 온 사람은 907명 가운데 79명(8.7%)이었습니다."
    },
    {
      "type": "p",
      "text": "결과는 카드를 받은 첫 방문에서 얼마나 채웠느냐에 따라 갈렸습니다. 첫 방문에서 이미 여러 끼를 계산한 사람은 남은 칸을 강조한 카드를 받았을 때 다시 올 확률, 다시 오기까지 걸린 날수, 다시 왔을 때 주문한 끼니 수가 모두 더 좋았고, 적게 채운 사람은 채운 칸을 강조한 카드에서 그랬습니다(모두 P<0.05). 연구진은 시작할 때는 채운 것을, 끝이 가까울 때는 남은 것을 보여 주라고 해석합니다. 한계도 분명합니다. 한 식당이고, 재방문한 79명에 기댄 결과이며, 채운 칸의 효과와 남은 칸의 효과를 따로 떼어 볼 수는 없었다고 저자들이 적었습니다."
    },
    {
      "type": "h",
      "text": "중간에서 힘이 빠지는 일도 있습니까?"
    },
    {
      "type": "p",
      "text": "그럴 수 있다는 연구가 있습니다. Bonezzi, Brendl, De Angelis(2011)는 목표 기울기가 늘 오르기만 하는 것은 아니라고 주장합니다. 초록에 따르면 출발점에서 얼마나 왔는지를 보는지 끝에서 얼마나 남았는지를 보는지에 따라 기울기의 모양이 달라지고, 절반쯤 왔을 때 동기가 가장 낮아지는 ‘가운데에 갇힌’ 형태도 나옵니다. Lu, Bradlow, Hutchinson(2022)은 Coursera의 경영학 강좌 네 개 자료로 학습자의 행동을 모형화했고, 대부분의 학습자에게서 강의의 효용이 현재 진행도에 따라 역U자로 변하는 모습이 나왔다고 요약합니다. 두 논문은 초록만 읽었기 때문에 세부 수치는 전하지 않습니다."
    },
    {
      "type": "h",
      "text": "진행 막대는 늘 도움이 됩니까?"
    },
    {
      "type": "p",
      "text": "그렇지 않았습니다. Villar, Callegaro, Yang(2013)은 웹 설문의 진행 표시 실험을 모아 분석했습니다. 일정한 속도로 차오르는 막대를 비교한 18개 연구에서 이탈은 줄지 않았고, 오히려 약간 늘어나는 쪽이었지만 유의하지는 않았습니다(로그 오즈비 0.072, P=0.365). 초반에 느리게 차오르는 막대는 이탈이 늘었습니다(로그 오즈비 0.447, P=0.001, 이탈 오즈 1.56배). 초반에 빠르게 차오르는 막대는 7개 연구 전체에서 유의한 차이가 없었습니다. 초록은 이 막대가 이탈을 줄였다고 쓰지만 본문 발췌는 전체 효과가 유의하지 않다고 적어서, 여기서는 본문 쪽을 따랐습니다. 소액 보상을 약속한 연구에서는 일정한 막대가 이탈을 늘렸습니다."
    },
    {
      "type": "p",
      "text": "Conrad 등(2010)의 설문 실험도 비슷합니다. 시작한 3,179명 가운데 457명(14.4%)이 중간에 나갔고, 진행 표시가 없을 때 12.7%, 일정한 속도일 때 14.4%, 느리게 시작할 때 21.8%, 빠르게 시작할 때 11.3%였습니다. 저자들은 진행이 사용자의 예상보다 빠르면 경험이 좋아지고, 느리면 경험이 나빠지고 완료율이 떨어진다고 요약합니다."
    },
    {
      "type": "figure",
      "src": "/images/ideas/does-a-head-start-help-us-finish/beads-two-slid-aside.webp",
      "alt": "창가의 나무 책상 위에 나무 틀이 놓여 있고, 금속 막대에 나무 구슬이 꿰어 있다. 왼쪽 끝에 구슬 두 개가 붙어 있고 오른쪽 끝에 구슬 여섯 개가 모여 있다. 앞쪽에 빈 종이와 연필이 있고 뒤쪽에 찻잔과 화분이 있다. 사람과 읽을 수 있는 글자는 없다.",
      "caption": "생성 이미지. 설명을 위한 장면이며 실제 실험이나 업무의 기록이 아닙니다.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "h",
      "text": "일터의 점검표에는 어떻게 써 볼 수 있습니까?"
    },
    {
      "type": "p",
      "text": "여기부터는 DMS.Labs의 제안이며 시험하지 않았습니다. 위 연구 가운데 AI 교육 실습이나 업무 자동화의 점검표를 직접 잰 것은 없습니다. 근거로 삼은 것은 세 가지입니다. 이미 시작했다는 느낌이 끝까지 가는 데 도움이 된 현장 결과(Nunes와 Drèze, Kivetz 등), 초반과 막바지에 보여 줄 숫자를 바꾸라는 한 식당의 결과(Koo와 Fishbach), 초반이 느려 보이는 표시는 해롭다는 설문 분석(Villar 등, Conrad 등)입니다. 이 연구들이 잰 것은 끝까지 간 비율과 속도이지 결과의 질이 아닙니다. 그래서 칸이 채워졌다고 결과를 확인하는 단계를 줄이지 않는 것이 전제입니다."
    },
    {
      "type": "p",
      "text": "첫째, 칸을 실제 일의 단위와 맞춥니다. 열 칸 가운데 두 칸이 ‘파일 이름 정하기’처럼 일이 아닌 칸이면 진행이 부풀어 보입니다. 둘째, 미리 채우는 칸에는 정말 끝낸 일만 넣고 왜 채웠는지 한 줄로 적습니다. 셋째, 시작할 때는 ‘한 일’을, 끝이 가까울 때는 ‘남은 일’을 보여 줍니다. 넷째, 초반이 오래 걸리는 일(처음 설정, 승인 대기)은 칸을 잘게 나눠 초반의 움직임을 드러내거나, 느리다는 점을 미리 알립니다. 다섯째, 끝내는 것이 목적이 아닌 일에는 진행 막대를 쓰지 않습니다. Koo와 Fishbach의 연구 4는 오래 즐기고 싶은 목표에서는 같은 방식이 오히려 속도를 늦춘다고 보고합니다."
    },
    {
      "type": "p",
      "text": "회계 업무를 맡은 직원 다섯 명의 사무실을 가정해 보겠습니다. AI 교육을 마치고 현장 실습을 여덟 칸 점검표로 만들었는데, 첫 두 칸이 ‘업무용 계정으로 로그인’과 ‘샘플 파일 올려 보기’입니다. 두 칸은 교육 시간에 모두가 해 본 일입니다. 제안대로 하면 이 두 칸을 미리 채우고 ‘교육 시간에 마친 단계’라고 적어서, 직원은 여섯 칸을 남기고 시작합니다. 이렇게 했을 때 실제로 실습이 끝까지 가는지는 알 수 없습니다. 이 장면은 순서를 보여 주기 위한 가정입니다."
    },
    {
      "type": "h",
      "text": "이 연구들이 말하지 못하는 것은 무엇입니까?"
    },
    {
      "type": "p",
      "text": "현장 실험은 모두 가게의 적립 카드이고, 사람들이 돈과 시간을 들여 보상을 받는 프로그램입니다. 회사 안의 실습표, 교육 과제, 자동화 점검에서 같은 일이 생기는지는 이 자료로 알 수 없습니다. 표본이 작은 것도 있습니다(카드 300장, 고객 108명). Nunes와 Drèze의 연구 2와 3은 가상의 시나리오를 평가한 것이어서 실제 행동과 다를 수 있습니다. 앞서 적었듯 큰 표본의 사전등록 재현은 찾지 못했고, Bonezzi 등과 Lu 등은 초록만 읽었습니다. 제안한 다섯 칸 카드가 완료율이나 결과의 질을 바꾸는지는 확인하지 않았습니다. 시험한다면 같은 교육 과제를 두 집단에 나눠 한쪽은 일반 점검표를, 한쪽은 이 카드를 쓰게 한 뒤 완료율과 결과의 질을 함께 비교할 수 있습니다. 그 결과는 이 글에 없습니다."
    },
    {
      "type": "p",
      "text": "교육을 마친 뒤 일터에서 점검표를 이어 쓰는 방법은 ‘AI 교육 뒤, 일터가 할 일’에서, 자동화가 한 일을 한 줄로 남기는 기록은 ‘자동화가 한 일, 한 줄로 남기기’에서 다뤘습니다.",
      "links": [
        {
          "label": "AI 교육 뒤, 일터가 할 일",
          "href": "/works/ai-training-workplace-checklist"
        },
        {
          "label": "자동화가 한 일, 한 줄로 남기기",
          "href": "/works/automation-run-record"
        }
      ]
    },
    {
      "type": "p",
      "text": "업무에서 쓰는 점검표나 교육 과제의 진행 방식을 점검하고 싶으시면 문의 페이지로 연락하실 수 있습니다.",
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
      "label": "Nunes & Drèze · The endowed progress effect: How artificial advancement increases effort · Journal of Consumer Research 32(4), 504-512, 2006",
      "href": "https://doi.org/10.1086/500480"
    },
    {
      "label": "Kivetz, Urminsky & Zheng · The goal-gradient hypothesis resurrected: Purchase acceleration, illusionary goal progress, and customer retention · Journal of Marketing Research 43(1), 39-58, 2006",
      "href": "https://doi.org/10.1509/jmkr.43.1.39"
    },
    {
      "label": "Koo & Fishbach · The small-area hypothesis: Effects of progress monitoring on goal adherence · Journal of Consumer Research 39(3), 493-509, 2012",
      "href": "https://doi.org/10.1086/663827"
    },
    {
      "label": "Villar, Callegaro & Yang · Where am I? A meta-analysis of experiments on the effects of progress indicators for web surveys · Social Science Computer Review 31(6), 744-762, 2013 (검색 발췌를 읽음)",
      "href": "https://doi.org/10.1177/0894439313497468"
    },
    {
      "label": "Conrad, Couper, Tourangeau & Peytchev · The impact of progress indicators on task completion · Interacting with Computers 22(5), 417-427, 2010 (검색 발췌를 읽음)",
      "href": "https://doi.org/10.1016/j.intcom.2010.03.001"
    },
    {
      "label": "Bonezzi, Brendl & De Angelis · Stuck in the middle: The psychophysics of goal pursuit · Psychological Science, 2011 (초록을 읽음)",
      "href": "https://doi.org/10.1177/0956797611404899"
    },
    {
      "label": "Lu, Bradlow & Hutchinson · Testing theories of goal progress in online learning · Journal of Marketing Research, 2022 (초록을 읽음)",
      "href": "https://doi.org/10.1177/0022243721991100"
    },
    {
      "label": "Hull · The goal-gradient hypothesis and maze learning · Psychological Review 39(1), 25-43, 1932 (초록을 읽음)",
      "href": "https://doi.org/10.1037/h0072640"
    }
  ],
  "next": {
    "label": "다음에 볼 것: DMS 생성형 AI 교육",
    "href": "/education/gen-ai"
  }
};

export const headStartFinishEssayEn: IdeasEssay = {
  "id": "does-a-head-start-help-us-finish",
  "date": "2026. 12. 26",
  "category": "Essay",
  "title": "Does a Head Start Help Us Finish?",
  "subtitle": "Research on progress displays and how to design work checklists",
  "summary": "In 2006, two field experiments gave customers a longer loyalty card with the first two stamps already filled in, while the remaining work stayed the same. At a car wash, 34% of those cards were redeemed against 19% of plain ones, and at a campus café the ten purchases took 12.7 days against 15.6. Both were small studies at a single business. In web surveys, a progress bar that fills at a steady pace did not reduce drop-offs, and one that looked slow at the start raised the odds of quitting by a factor of 1.56. A five-box card for work checklists is a DMS.Labs proposal and has not been tested.",
  "blocks": [
    {
      "type": "p",
      "text": "To a degree, yes. In two field experiments published in 2006, customers handed a longer card with two stamps already on it, and the same remaining purchases to make, completed the card more often at a car wash and sooner at a café. At the car wash, 34% of the pre-stamped cards were redeemed, against 19% of the plain ones. At a campus café, 108 customers were split in two, and the ten purchases took 12.7 days on the pre-stamped card and 15.6 days on the plain one. Both studies were small and each took place at a single business. Progress displays in web surveys have gone the other way: a meta-analysis found that a progress bar filling at a steady pace did not reduce drop-offs, and a bar that looked slow at the start raised the odds of quitting by a factor of 1.56. This essay reads the studies in turn and ends with a way to use progress displays in work checklists, offered as a DMS.Labs proposal."
    },
    {
      "type": "p",
      "text": "This reflects the sources I checked on December 26, 2026. I read the body of Nunes and Drèze (2006) through Study 3. For Kivetz, Urminsky and Zheng (2006), I read the café loyalty program and the illusory-progress experiments but only the abstract for the music-rating program. For Koo and Fishbach (2012), I read the introduction and the method and results of Study 1, and I know Studies 2 to 4 from the abstract and the introduction's summary. I read search excerpts of the text of Villar and colleagues (2013) and Conrad and colleagues (2010), and only the abstracts of Bonezzi and colleagues (2011), Lu and colleagues (2022) and Hull (1932). None of the studies below measured an AI training exercise or a work automation checklist. The office scene near the end is an assumption for illustration and not a DMS client case. The method I suggest has not been tested."
    },
    {
      "type": "figure",
      "src": "/images/ideas/does-a-head-start-help-us-finish/stamp-card-two-filled.webp",
      "alt": "A cream paper card lies on a worn wooden table by a window. A single row of ten printed circles runs across it; the first two already carry a small leaf-shaped stamp in green ink and the other eight are empty. A wooden-handled stamp and an open ink pad sit beside the card, and a potted plant stands on the windowsill. There are no people and no readable text.",
      "caption": "Generated image. A scene for illustration, not a record of the experiments.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "h",
      "text": "Do people speed up as the goal gets closer?"
    },
    {
      "type": "p",
      "text": "They did in these data. Kivetz, Urminsky and Zheng (2006) carried Hull's goal-gradient idea, that rats run faster the nearer they get to food, over to people. At a university café with a \"buy ten coffees, get one free\" card, they looked at 949 completed cards and about 10,000 coffee purchases, and the gap before the next purchase shrank as stamps piled up. The average difference between the first and last gap was 0.7 days, about 20%. A card took 24.6 days to fill on average, where the first gap's pace would have taken 29.4, so cards finished about five days (16%) sooner. After the first reward, the pace slowed again and then picked up toward the second card. The authors argued that this reset is not explained by a time trend or habit."
    },
    {
      "type": "p",
      "text": "The analysis centers on cards that were redeemed, which leaves out people who quit midway. The authors bought back 73 unfinished cards to compare, and people who had defected showed less of a goal gradient. People also differed. In an analysis that allowed for individual differences, 58% of members showed a clear acceleration, 29% leaned the same way without statistical significance (that group was small), and the two remaining groups, 13% together, showed almost none."
    },
    {
      "type": "h",
      "text": "If two boxes are already stamped, do people finish?"
    },
    {
      "type": "p",
      "text": "Nunes and Drèze (2006) tested this at a car wash. On the second and third Saturdays of April 2004, the car wash handed out 300 cards at random. Half were plain cards: eight washes, one free. The other half asked for ten washes and had two stamps already on them, described as a special promotion that day. Both cards left eight washes to go. Over the next nine months, 80 cards were redeemed. The pre-stamped cards were redeemed at 34% and the plain ones at 19% (P<0.01). The gap between washes was 2.9 days shorter on average, and it shrank by about 0.5 days with each wash."
    },
    {
      "type": "p",
      "text": "The same year, Kivetz and colleagues randomly gave 108 customers of the café a ten-stamp card or a twelve-stamp card with two bonus stamps described as an offer to anyone who joined. Both needed ten purchases. The ten purchases took 15.6 days on average on the plain card and 12.7 days on the bonus card, with medians of 15 and 10 days (P<0.05)."
    },
    {
      "type": "p",
      "text": "Both results come from one business. Nunes and Drèze noted a limit of their own: the field study shows the pace of people who made all eight purchases, but not the effort of people who dropped out. In the sources I could reach, I did not find a large preregistered replication of either study."
    },
    {
      "type": "h",
      "text": "Does the effect come from getting something free?"
    },
    {
      "type": "p",
      "text": "One possible reading is that people hate to waste what they have already put in. In Nunes and Drèze's Study 2 (146 undergraduates, a hypothetical restaurant coupon), changing the value of the head start from $12.50 to $30 made no difference to how people rated the program (P=0.27). The share of the task already done did matter: one third scored higher than one sixth (6.26 against 5.55, P=0.05). In a questionnaire by Kivetz and colleagues (118 train-station travelers), people imagined losing the card. Those whose two stamps came from their own two purchases were sadder than those with two bonus stamps or a plain card (2.1 against 1.7), while the bonus and plain conditions did not differ. The authors read this as evidence against a sunk-cost explanation."
    },
    {
      "type": "p",
      "text": "Study 3 asked whether giving a reason matters. Among 240 shoppers at a liquor store reading about a hypothetical loyalty program, a head start counted in purchases and offered with no reason did not differ from no head start (4.24 against 4.06). Adding a reason raised the score, whether it was a thin one (\"because you are here today\") or a plausible one (\"as someone with your purchase record\"): 5.33 and 5.20. Counted in points, the head start raised the score even without a reason (4.79 against 4.11). This should not be read as \"any reason will do.\" The head start in these experiments was invented progress, and this is where this essay's suggestion parts ways with them. In the proposal below, only work that has actually been finished is counted as a box."
    },
    {
      "type": "h",
      "text": "Should the display show what is done or what is left?"
    },
    {
      "type": "p",
      "text": "The same progress can look different depending on what is shown. Koo and Fishbach (2012) proposed a small-area hypothesis: motivation rises when attention goes to whichever is smaller, the completed part or the remaining part. Their Study 1 was a four-month field experiment at a sushi buffet in a large South Korean city. The restaurant gave out 907 \"ten lunches, one free\" cards. Half were stamped for every meal, so customers saw what was completed. The other half had ten pictures from which one was punched out for each meal, so customers saw what remained. Only 79 of the 907 people (8.7%) came back with the card."
    },
    {
      "type": "p",
      "text": "The result depended on how much a person had already bought on the first visit. People who had paid for several meals on that visit returned sooner, more often and ordered more when their card stressed what remained, and people with little progress did so when the card stressed what was done (all P<0.05). The authors read this as: show what is done at the start, and what is left near the end. The limits are clear. It was one restaurant, the result rests on the 79 who returned, and the authors wrote that the study could not separate the effect of completed boxes from the effect of remaining ones."
    },
    {
      "type": "h",
      "text": "Can motivation sag in the middle?"
    },
    {
      "type": "p",
      "text": "Some work says it can. Bonezzi, Brendl and De Angelis (2011) argue that the goal gradient does not always rise. According to the abstract, the shape depends on whether people track distance from the start or from the end, and one pattern puts motivation lowest about halfway, which they call getting stuck in the middle. Lu, Bradlow and Hutchinson (2022) modeled learner behavior using data from four business courses on Coursera, and they summarize that most learners showed lecture utility changing as an inverted U of current progress. I read only the abstracts of these two papers, so I do not report their details."
    },
    {
      "type": "h",
      "text": "Does a progress bar always help?"
    },
    {
      "type": "p",
      "text": "No. Villar, Callegaro and Yang (2013) pooled experiments on progress indicators in web surveys. Across 18 studies of a bar filling at a constant pace, drop-offs did not decrease, and leaned slightly the other way without significance (log odds ratio 0.072, P=0.365). A bar that filled slowly at first increased drop-offs (log odds ratio 0.447, P=0.001; odds of dropping off 1.56 times those of the control). A bar that filled quickly at first showed no significant overall difference across seven studies. The abstract says this bar reduced drop-offs, while the body excerpt says the overall effect was not significant, so I followed the body. In studies where a small incentive was promised, a constant bar increased drop-offs."
    },
    {
      "type": "p",
      "text": "The survey experiments of Conrad and colleagues (2010) point the same way. Of 3,179 people who started, 457 (14.4%) broke off. Breakoffs were 12.7% with no indicator, 14.4% at constant speed, 21.8% when progress started slowly and 11.3% when it started fast. The authors summarize that when progress outpaces users' expectations, the experience improves, and when it lags behind, the experience worsens and completion falls."
    },
    {
      "type": "figure",
      "src": "/images/ideas/does-a-head-start-help-us-finish/beads-two-slid-aside.webp",
      "alt": "On a wooden desk by a window, a wooden frame holds a metal rod strung with wooden beads. Two beads sit at the left end and six are gathered at the right end. A blank sheet of paper and a pencil lie in front, with a teacup and a potted plant behind. There are no people and no readable text.",
      "caption": "Generated image. A scene for illustration, not a record of the experiments or of any work.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "h",
      "text": "How could a work checklist use this?"
    },
    {
      "type": "p",
      "text": "From here on this is a DMS.Labs proposal, and it has not been tested. None of the studies above measured the checklist of an AI training exercise or a work automation. Three things support it: field results in which a sense of having started helped people finish (Nunes and Drèze, Kivetz and colleagues), one restaurant's result suggesting what to show at the start and near the end (Koo and Fishbach), and survey analyses showing that a display that looks slow at the start does harm (Villar and colleagues, Conrad and colleagues). What these studies measured is the share who finished and how fast, not the quality of the result. So the premise is that a filled box never shortens the step where the result is checked."
    },
    {
      "type": "p",
      "text": "First, match the boxes to real units of work. If two of ten boxes are not work at all, such as \"decide the file name,\" progress looks inflated. Second, put only work that is truly finished in a box that is filled in advance, and write one line on why it is filled. Third, show what is done at the start and what is left near the end. Fourth, when the beginning takes long (first setup, waiting for approval), split it into smaller boxes so early movement is visible, or say in advance that it is slow. Fifth, do not use a progress bar for work whose purpose is not to finish. Koo and Fishbach's Study 4 reports that for goals people want to enjoy for longer, the same approach slows people down."
    },
    {
      "type": "p",
      "text": "Imagine an office of five accounting staff. After an AI training session they turn the hands-on practice into an eight-box checklist. The first two boxes are \"log in with the work account\" and \"try uploading a sample file,\" and everyone did both during the session. Following the proposal, the two boxes are filled in advance with a note: \"steps finished during the session.\" Each person starts with six boxes left. Whether the practice would then actually be finished more often is unknown. The scene shows the order of steps and is an assumption."
    },
    {
      "type": "h",
      "text": "What can these studies not tell us?"
    },
    {
      "type": "p",
      "text": "The field experiments are all loyalty cards at shops, where people spend money and time to earn a reward. Whether the same happens with a practice sheet, a training assignment or an automation check inside a company cannot be known from these data. Some samples are small (300 cards, 108 customers). Studies 2 and 3 of Nunes and Drèze rated hypothetical scenarios, which can differ from real behavior. As noted, I did not find a large preregistered replication, and I read only the abstracts of Bonezzi and colleagues and Lu and colleagues. Whether the five-box card changes completion or the quality of results has not been checked. A test could split the same training assignment between two groups, let one use an ordinary checklist and the other use this card, and compare completion and quality together. Those results are not in this essay."
    },
    {
      "type": "p",
      "text": "How to keep a checklist going at work after training is covered in “What the Workplace Does After AI Training,” and a record of what an automation did is covered in “One Line for Every Automation Run.”",
      "links": [
        {
          "label": "What the Workplace Does After AI Training",
          "href": "/en/works/ai-training-workplace-checklist"
        },
        {
          "label": "One Line for Every Automation Run",
          "href": "/en/works/automation-run-record"
        }
      ]
    },
    {
      "type": "p",
      "text": "If you want to review how a checklist or a training assignment shows progress at work, you can reach DMS.Labs through the contact page.",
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
      "label": "Nunes & Drèze · The endowed progress effect: How artificial advancement increases effort · Journal of Consumer Research 32(4), 504-512, 2006",
      "href": "https://doi.org/10.1086/500480"
    },
    {
      "label": "Kivetz, Urminsky & Zheng · The goal-gradient hypothesis resurrected: Purchase acceleration, illusionary goal progress, and customer retention · Journal of Marketing Research 43(1), 39-58, 2006",
      "href": "https://doi.org/10.1509/jmkr.43.1.39"
    },
    {
      "label": "Koo & Fishbach · The small-area hypothesis: Effects of progress monitoring on goal adherence · Journal of Consumer Research 39(3), 493-509, 2012",
      "href": "https://doi.org/10.1086/663827"
    },
    {
      "label": "Villar, Callegaro & Yang · Where am I? A meta-analysis of experiments on the effects of progress indicators for web surveys · Social Science Computer Review 31(6), 744-762, 2013 (search excerpts were read)",
      "href": "https://doi.org/10.1177/0894439313497468"
    },
    {
      "label": "Conrad, Couper, Tourangeau & Peytchev · The impact of progress indicators on task completion · Interacting with Computers 22(5), 417-427, 2010 (search excerpts were read)",
      "href": "https://doi.org/10.1016/j.intcom.2010.03.001"
    },
    {
      "label": "Bonezzi, Brendl & De Angelis · Stuck in the middle: The psychophysics of goal pursuit · Psychological Science, 2011 (abstract was read)",
      "href": "https://doi.org/10.1177/0956797611404899"
    },
    {
      "label": "Lu, Bradlow & Hutchinson · Testing theories of goal progress in online learning · Journal of Marketing Research, 2022 (abstract was read)",
      "href": "https://doi.org/10.1177/0022243721991100"
    },
    {
      "label": "Hull · The goal-gradient hypothesis and maze learning · Psychological Review 39(1), 25-43, 1932 (abstract was read)",
      "href": "https://doi.org/10.1037/h0072640"
    }
  ],
  "next": {
    "label": "Next: DMS Generative AI Education (in Korean)",
    "href": "/education/gen-ai"
  }
};
