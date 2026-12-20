/**
 * Ideas essay: "끝이 좋으면 다 좋을까" / "Is All Well That Ends Well?"
 * 한영 독립 편집본. figure 블록의 src는 /public 아래 내부 경로.
 */
import type { IdeasEssay } from "./ideas-essay-watching";

export const endingMemoryEssayKo: IdeasEssay = {
  "id": "is-all-well-that-ends-well",
  "date": "2026. 12. 20",
  "category": "Essay",
  "title": "끝이 좋으면 다 좋을까",
  "subtitle": "피크엔드 법칙 연구와 AI와 일한 날을 돌아보는 법",
  "summary": "지난 경험을 평가할 때 가장 강했던 순간과 마지막 순간에 크게 기대고 시간 길이는 거의 따지지 않는다는 ‘피크엔드 법칙’ 연구를 읽습니다. 찬물 실험과 대장내시경 무작위 시험에서는 마지막 장면이 기억을 바꿨습니다. 2024년에 정정된 메타분석에서 가장 강한 순간과 끝의 평균은 상관 0.535, 경험 전체의 평균은 0.602였습니다. 하루처럼 긴 경험에서는 마지막이 평가를 예측하지 못한 연구도 있습니다. AI와 일한 기록을 남기는 방법은 DMS.Labs의 제안으로 적었고 시험하지 않았습니다.",
  "blocks": [
    {
      "type": "p",
      "text": "일부는 그렇습니다. 지난 경험을 한마디로 평가할 때 사람은 가장 강했던 순간과 마지막 순간에 크게 기대고, 얼마나 오래 걸렸는지는 거의 따지지 않는다는 결과가 여러 실험에서 나왔습니다. 이를 피크엔드 법칙(peak-end rule)이라고 부릅니다. 손을 찬물에 담그는 실험에서는 더 오래 담근 쪽을 다시 하겠다고 고른 사람이 다수였습니다. 2024년에 정정된 메타분석에서 가장 강한 순간과 마지막 순간의 평균은 나중의 평가와 상관계수 0.535로 이어졌고, 경험 전체의 평균은 0.602였습니다. 두 값은 서로 다른 연구 묶음에서 나온 것이라 어느 쪽이 더 잘 맞힌다고 가르기는 어렵습니다. 하루처럼 여러 장면이 이어진 경험에서는 마지막 장면이 평가를 예측하지 못했다는 결과도 있습니다. 이 글은 연구를 차례로 읽고, 마지막에 AI와 일한 기록을 어떻게 남기면 마지막 한 장면에 덜 끌려갈지 DMS.Labs의 제안으로 적습니다."
    },
    {
      "type": "p",
      "text": "2026년 12월 20일 확인한 자료 기준입니다. Kahneman 등(1993)은 초록만 읽었고, Fredrickson과 Kahneman(1993)은 초록과 서론이 있는 첫 부분을 읽었습니다. Redelmeier와 Kahneman(1996), Redelmeier 등(2003)은 PubMed에 실린 초록을 읽었습니다. Alaybek 등(2022)의 메타분석은 초록을 읽었고, 2024년 정정문은 ScienceDirect 화면이 로봇 확인에 막혀 검색으로 가져온 본문 발췌와 표 2를 읽었습니다. Miron-Shatz(2009)는 출판 전 원고본의 초록과 서론을 읽었습니다. Cockburn 등(2015), Doi 등(2022), Mah와 Bernstein(2019)은 초록을 읽었습니다. 거대언어모델 실험은 동료 심사를 거치지 않은 스프린트 보고서의 초록과 결과 부분을 읽었습니다. 아래 연구 가운데 AI와 일한 하루의 기억을 직접 잰 것은 없습니다. 끝부분의 안경원 장면은 설명을 위한 가정이며 DMS 고객 사례가 아닙니다. 제안한 방법은 시험하지 않았습니다."
    },
    {
      "type": "figure",
      "src": "/images/ideas/is-all-well-that-ends-well/cold-water-bowl-and-timer.webp",
      "alt": "창가의 낡은 오크 탁자 위에 찬물이 담긴 투명한 유리 그릇이 놓여 있고, 오른쪽에 숫자가 없는 흰색 아날로그 타이머와 접힌 크림색 린넨 수건이 있다. 왼쪽 창턱에는 초록 화분이 있다. 사람과 읽을 수 있는 글자는 없다.",
      "caption": "생성 이미지. 설명을 위한 장면이며 실제 실험의 기록이 아닙니다.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "h",
      "text": "더 오래 아픈 쪽을 다시 고르는 일이 있습니까?"
    },
    {
      "type": "p",
      "text": "있었습니다. Daniel Kahneman, Barbara Fredrickson, Charles Schreiber, Donald Redelmeier(1993)는 참가자에게 찬물 경험을 두 번 하게 했습니다. 짧은 쪽은 한 손을 14도 물에 60초 담그는 것이었고, 긴 쪽은 다른 손을 14도 물에 60초 담근 뒤 30초를 더 두는 것이었습니다. 덧붙인 30초 동안 물 온도는 15도까지 천천히 올랐습니다. 여전히 아팠지만 대부분의 참가자에게는 눈에 띄게 덜 아픈 상태였습니다. 나중에 둘 중 하나를 다시 하라고 하자 상당한 다수가 긴 쪽을 골랐습니다. 이미 겪은 불편에 30초가 더 붙은 쪽입니다. 저자들은 회고 평가가 가장 나빴던 순간과 마지막 순간의 불편에 좌우되고 시간 길이의 역할은 작다고 해석합니다. 초록에는 참가자 수가 없어서 여기에도 적지 않습니다."
    },
    {
      "type": "p",
      "text": "같은 해에 Fredrickson과 Kahneman은 영상으로 비슷한 시험을 했습니다. 연구 1에서는 32명이 불쾌한 영상과 유쾌한 영상을 길이와 강도를 달리해 보면서 영상마다 실시간으로 기분을 평가하고, 끝난 뒤에 전체 평가를 했습니다. 연구 2에서는 96명이 같은 영상을 보고 나중에 순위를 매겼습니다. 영상 길이가 회고 평가에 미친 영향은 작았습니다. 그 영향은 실시간 감정의 변화로 모두 설명됐고, 기억에 의존할 때 더 줄었습니다. 저자들은 기억이 영화보다 사진 모음에 가깝다고 설명하고, 서론에서 쿤데라의 소설 『불멸』을 인용해 같은 그림을 보여 줍니다. 두 논문은 모두 실험실 안의 짧은 경험을 다뤘습니다."
    },
    {
      "type": "h",
      "text": "병원에서도 같은 일이 있었습니까?"
    },
    {
      "type": "p",
      "text": "있었다고 보고됐습니다. Redelmeier와 Kahneman(1996)은 환자들이 침습이 적은 시술 두 가지를 받는 동안 1분마다 통증을 적게 하고, 시술이 끝난 뒤 전체 통증을 물었습니다. 초록에 따르면 전체 통증 평가는 가장 아팠던 순간의 강도, 그리고 마지막 3분 동안의 강도와 강하게 이어졌습니다. 시술 시간은 크게 달랐는데도 오래 걸린 시술이 특별히 나쁘게 기억되지는 않았습니다."
    },
    {
      "type": "p",
      "text": "2003년에는 Redelmeier, Katz, Kahneman이 무작위 시험으로 확인했습니다. 대장내시경을 받는 외래 환자 682명을 둘로 나눠, 한쪽에는 시술 끝에 내시경 끝을 직장에 그대로 둔 짧은 시간을 덧붙였습니다. 덧붙인 시간의 불편은 작았습니다. 시술이 더 길었던 환자들은 마지막 순간의 통증을 10점 척도에서 1.7로 평가해 대조군의 2.5보다 낮았고, 시술 전체의 불쾌함도 10센티미터 척도에서 4.4 대 4.9로 낮았습니다. 다른 일곱 가지 불쾌한 경험과 견줘 순위를 매기게 한 결과도 4.1 대 4.6이었습니다(8이 가장 나쁨). 추적 기간의 중앙값은 5.3년이었고, 그동안 재검사를 받으러 온 비율은 평균 50.4%였습니다. 시술을 늘린 쪽이 약간 높았습니다(오즈비 1.41, p=0.038). 이전 대장내시경 경험, 검사 이유, 이상 소견은 통제한 값입니다."
    },
    {
      "type": "p",
      "text": "차이는 작습니다. 시술 전체의 불쾌함은 10센티미터 척도에서 0.5 차이였고, 어느 쪽이든 환자의 절반은 돌아오지 않았습니다. 이 시험은 한 종류의 시술에서 마지막 장면이 기억을 바꿨다는 증거입니다. 불편을 늘려도 좋다는 근거가 되지는 않습니다. 시험이 잰 것은 기억과 재방문이며, 환자가 겪은 불편의 총량이 아닙니다."
    },
    {
      "type": "h",
      "text": "이 효과는 얼마나 단단합니까?"
    },
    {
      "type": "p",
      "text": "연구마다 크기가 크게 달랐고, 정정된 계산에서도 경험 전체의 평균이 비슷하게 잘 맞았습니다. Balca Alaybek 등(2022)은 피크엔드 법칙을 다룬 연구를 모아 174개의 효과 크기를 메타분석했습니다. 초록에 처음 실린 결과는 피크엔드 효과가 r=0.581(95% 신뢰구간 0.487에서 0.661)로 크고 시간 길이의 효과는 사실상 없다는 것이었습니다. 여기서 r은 두 값이 함께 움직이는 정도를 0에서 1 사이로 나타낸 상관계수입니다."
    },
    {
      "type": "p",
      "text": "이 계산은 2024년에 정정됐습니다. 정정문의 편집자 주에 따르면 Piet van de Mosselaar와 Jacob Orquin이 효과 크기의 부호를 뒤집는 기준을 문제 삼았고, 저자들은 모든 변수에 하나의 같은 기준을 적용해 다시 계산했습니다. 새 표 2의 값은 이렇습니다. 가장 강했던 순간 0.510(분석 85건, 참가자 합계 15,754명), 마지막 순간 0.436(95건, 16,672명), 둘의 평균 0.535(25건, 3,273명, 구간 0.426에서 0.629), 시간 길이 0.040(36건, 9,974명, 구간 −0.003에서 0.082), 경험 전체의 평균 0.602(97건, 25,976명, 구간 0.547에서 0.652)입니다. 처음 순간은 0.360, 가장 낮았던 순간은 0.386이었습니다. 정정 전후의 효과 크기는 절댓값 기준으로 평균 0.031 차이가 났습니다."
    },
    {
      "type": "p",
      "text": "읽는 방법은 이렇습니다. 시간 길이는 0.040으로 0에 가까웠고, 이는 사람들이 길이를 따지지 않는다는 쪽과 맞습니다. 그런데 가장 큰 값은 경험 전체의 평균 0.602였습니다. 피크엔드 평균 0.535와 전체 평균은 서로 다른 연구 묶음(25건과 97건)에서 나온 값이라 순위를 매길 수 없습니다. 연구 사이의 차이를 나타내는 I²도 가장 강한 순간, 마지막 순간, 둘의 평균, 전체 평균에서 92%에서 97%로 높았습니다. 환경에 따라 결과가 크게 달랐다는 뜻입니다. 이 값들은 나중의 평가와 함께 움직인 정도이며, 마지막이 평가를 일으켰다는 증명은 아닙니다. 그래서 이 글은 마지막이 모든 것을 정한다고 쓰지 않습니다. 근거가 받쳐 주는 말은 이 정도입니다. 마지막과 가장 강한 순간은 평가와 함께 움직이는 경향이 있고, 전체 평균도 비슷하게 잘 맞습니다."
    },
    {
      "type": "h",
      "text": "하루나 여러 장면으로 이어진 일에서도 마지막이 중요합니까?"
    },
    {
      "type": "p",
      "text": "그렇지 않았다는 결과가 있습니다. Talya Miron-Shatz(2009, Emotion)는 미국 810명, 프랑스 820명, 덴마크 805명에게 전날 에피소드마다 느낀 감정을 적게 하는 하루 재구성법(Day Reconstruction Method)을 썼습니다. 시간 길이로 가중한 감정의 평균이 전날에 대한 회고 평가를 가장 잘 예측했습니다. 참가자가 스스로 꼽은 가장 나빴던 순간은 예측에 보탬이 됐고, 가장 좋았던 순간은 그보다 덜했습니다. 마지막 에피소드는 회고 평가를 예측하지 못했습니다. 여기서 읽은 것은 출판 전 원고본의 초록과 서론이라서, 출판본의 수치는 다를 수 있습니다."
    },
    {
      "type": "p",
      "text": "단순한 긍정 경험에서는 이전 결과가 다시 나오지 않았습니다. Eric Mah와 Daniel Bernstein(2019)은 작은 선물을 받는 것 같은 단순한 긍정 경험에서 앞서 보고된 피크엔드 효과를 다시 확인하려 했습니다. 2세에서 97세까지 988명이 세 번의 실험에 참여했고, 논문 제목은 그 규칙이 관찰되지 않았다고 밝힙니다. 초록의 앞부분만 읽어서 실험 설계는 적지 않습니다."
    },
    {
      "type": "h",
      "text": "화면 앞에서 하는 일은 어떻습니까?"
    },
    {
      "type": "p",
      "text": "Andy Cockburn, Philip Quinn, Carl Gutwin(2015)은 총 작업량이 같은 두 순서 가운데 어느 쪽을 더 좋아하는지 물었습니다. 두 순서 모두 다섯 쪽에 걸쳐 슬라이더 25개를 목표값에 맞추는 일이었고, 슬라이더를 쪽마다 어떻게 나누느냐만 달랐습니다. 가장 강한 순간만, 또는 마지막만 바꿨을 때는 선호가 유의하게 달라지지 않았습니다. 둘을 함께 바꿨을 때 선호가 달라졌습니다."
    },
    {
      "type": "p",
      "text": "스마트폰 앱 사용 경험을 다룬 Doi, Doi, Yamaoka(2022)에서는 가장 인상적이었던 순간들과 마지막 순간이 전체 만족도와 상관을 보였습니다. 다만 회귀모형에서는 긍정과 부정의 가장 강한 순간이 만족도를 지배적으로 설명하지는 않았고, 가장 최근에 있었던 일의 영향이 유의했습니다."
    },
    {
      "type": "h",
      "text": "AI에게 대화가 어땠는지 물어도 마찬가지입니까?"
    },
    {
      "type": "p",
      "text": "한 보고서는 그럴 수 있다고 말합니다. 다만 아직 동료 심사를 거치지 않았고 규모가 작습니다. Siddharth Reddy Bakkireddy와 Rakesh Reddy Bakkireddy는 Apart Research의 2026년 8월 스프린트에서 여러 차례 주고받는 대화 여섯 개를 만들고, 모델에게 각 대화가 어땠는지 점수를 매기게 했습니다. 가장 강한 순간과 끝의 평균은 모델의 회고 점수와 r=0.79(p=0.062)로 이어졌고, 턴마다 매긴 점수의 평균은 r=0.71(p=0.116)이었습니다. 대화가 여섯 개뿐이라 두 값 모두 통상의 0.05 기준에 못 미치고, 둘의 차이도 확정하기 어렵습니다. 보고서는 대화가 나쁘게 끝나면 앞부분이 좋았어도 가장 낮은 점수가 나왔다고 적었습니다. 읽은 부분에서는 실험에 쓴 모델의 이름과 개수를 확인하지 못했습니다. 이 결과는 모델이 대화를 평가하는 방식에 관한 것이고, 사람이 하루를 기억하는 방식에 관한 것이 아닙니다."
    },
    {
      "type": "h",
      "text": "AI와 일한 날은 어떻게 돌아봐야 합니까?"
    },
    {
      "type": "p",
      "text": "기억보다 기록을 판단의 근거로 삼는 방법입니다. 여기부터는 DMS.Labs의 제안이며 시험하지 않았습니다. 위 연구 가운데 AI와 일한 사람의 기억을 직접 잰 것은 없습니다. 다만 도구를 계속 쓸지 판단할 때 마지막 한 건의 인상이 기록보다 앞설 수 있다는 점은 위 결과에서 가늠해 볼 수 있습니다. 그래서 판단의 근거를 기억에서 기록으로 옮기는 방법을 적어 둡니다."
    },
    {
      "type": "p",
      "text": "첫째, 일이 끝난 직후 한 줄을 남깁니다. 무엇을 맡겼는지, 결과를 그대로 썼는지 고쳐 썼는지 버렸는지, 고친 곳이 어디인지를 적습니다. 둘째, 주에 한 번 기록의 개수로 평가합니다. 그대로 쓴 것이 몇 건, 고친 것이 몇 건, 버린 것이 몇 건인지 셉니다. 셋째, 마지막 기록을 빼고 한 번 더 셉니다. 결론이 달라지면 마지막 한 건이 평가를 끌고 간 것입니다. 넷째, 가장 강하게 기억나는 사건은 따로 적어 둡니다. 그 한 건도 중요한 정보이니 버리지 말고, 평균과는 섞지 않습니다."
    },
    {
      "type": "figure",
      "src": "/images/ideas/is-all-well-that-ends-well/paper-run-log-late-afternoon.webp",
      "alt": "늦은 오후의 햇빛이 드는 나무 책상 위에 줄 쳐진 종이 기록장이 펼쳐져 있고, 칸마다 연필로 작은 체크 표시가 줄지어 있다. 연필 한 자루가 기록장 위에 놓여 있고, 옆에 찻잔과 닫힌 노트북이 있다. 사람과 읽을 수 있는 글자는 없다.",
      "caption": "생성 이미지. 설명을 위한 장면이며 실제 업무나 고객의 기록이 아닙니다.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "p",
      "text": "직원 다섯 명의 안경원을 가정해 보겠습니다. 매일 아침 AI가 그날 예약 고객에게 보낼 안내 문자 초안을 만들고, 직원이 읽어 본 뒤 보냅니다. 한 주에 초안이 25건 나왔다고 하겠습니다. 21건은 그대로 보냈고 3건은 고쳐서 보냈고 1건은 버렸습니다. 버린 한 건은 금요일 오후 마지막에 나온 것으로, 예약 시간이 틀려 있었습니다. 금요일 저녁 주인은 이 도구가 못 미덥다고 느낍니다. 기록으로 보면 25건 중 21건이 그대로 나갔고(84%), 마지막 건을 빼면 24건 중 21건(87.5%)입니다. 시간이 틀린 초안이 보내기 전에 걸러졌다는 점도 기록에 남습니다. 이 숫자는 설명을 위한 가정이며 실제 가게의 기록이 아닙니다."
    },
    {
      "type": "p",
      "text": "기록이 있어도 주인의 인상이 바뀔지는 알 수 없습니다. 그대로 쓰는 비율이 몇 퍼센트여야 계속 쓸지는 가게마다 다르고, 이 글은 기준을 제시하지 않습니다. 이 순서가 판단을 나아지게 하는지는 확인하지 않았습니다. 시험한다면 같은 한 주의 기록을 두 집단에 주고, 한쪽은 기억으로 다른 쪽은 기록으로 평가하게 해 비교할 수 있습니다. 그 결과는 이 글에 없습니다."
    },
    {
      "type": "p",
      "text": "실행 기록을 한 줄로 남기는 방법은 ‘자동화가 한 일, 한 줄로 남기기’에, 안 돌아간 날을 알아채는 방법은 ‘안 돌아간 날, 누가 압니까’에 정리해 두었습니다.",
      "links": [
        {
          "label": "자동화가 한 일, 한 줄로 남기기",
          "href": "/works/automation-run-record"
        },
        {
          "label": "안 돌아간 날, 누가 압니까",
          "href": "/works/automation-missed-run-check"
        }
      ]
    },
    {
      "type": "p",
      "text": "이미 쓰고 있는 자동화의 기록 방식을 점검하고 싶으시면 문의 페이지로 연락하실 수 있습니다.",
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
      "label": "Kahneman, Fredrickson, Schreiber & Redelmeier · When More Pain Is Preferred to Less: Adding a Better End · Psychological Science 4(6), 401-405, 1993",
      "href": "https://doi.org/10.1111/j.1467-9280.1993.tb00589.x"
    },
    {
      "label": "Fredrickson & Kahneman · Duration Neglect in Retrospective Evaluations of Affective Episodes · Journal of Personality and Social Psychology 65(1), 45-55, 1993",
      "href": "https://doi.org/10.1037/0022-3514.65.1.45"
    },
    {
      "label": "Redelmeier & Kahneman · Patients' memories of painful medical treatments: real-time and retrospective evaluations of two minimally invasive procedures · Pain 66(1), 3-8, 1996",
      "href": "https://pubmed.ncbi.nlm.nih.gov/8857625"
    },
    {
      "label": "Redelmeier, Katz & Kahneman · Memories of colonoscopy: a randomized trial · Pain 104(1-2), 187-194, 2003",
      "href": "https://pubmed.ncbi.nlm.nih.gov/12855328"
    },
    {
      "label": "Alaybek, Dalal, Fyffe, Aitken, Zhou, Qu, Roman & Baines · All's well that ends (and peaks) well? A meta-analysis of the peak-end rule and duration neglect · Organizational Behavior and Human Decision Processes 170, 104149, 2022",
      "href": "https://doi.org/10.1016/j.obhdp.2022.104149"
    },
    {
      "label": "Alaybek 등 · Corrigendum to “All's well that ends (and peaks) well?” · Organizational Behavior and Human Decision Processes 180, 104278, 2024",
      "href": "https://doi.org/10.1016/j.obhdp.2023.104278"
    },
    {
      "label": "Miron-Shatz · Evaluating multiepisode events: Boundary conditions for the peak-end rule · Emotion 9(2), 206-213, 2009 (출판 전 원고본을 읽음)",
      "href": "https://doi.org/10.1037/a0015295"
    },
    {
      "label": "Mah & Bernstein · No peak-end rule for simple positive experiences observed in children and adults · Journal of Applied Research in Memory and Cognition 8(3), 337-346, 2019",
      "href": "https://doi.org/10.1037/h0101838"
    },
    {
      "label": "Cockburn, Quinn & Gutwin · Examining the Peak-End Effects of Subjective Experience · CHI 2015, 357-366",
      "href": "https://doi.org/10.1145/2702123.2702139"
    },
    {
      "label": "Doi, Doi & Yamaoka · The peak-end rule in evaluating product user experience · Human Factors and Ergonomics in Manufacturing & Service Industries 32(3), 256-267, 2022",
      "href": "https://doi.org/10.1002/hfm.20951"
    },
    {
      "label": "Bakkireddy & Bakkireddy · The Colonoscopy Test for LLMs: Peak-End Bias in Retrospective Self-Report · Apart Research Digital Minds Sprint, 2026년 8월 (동료 심사 전 보고서)",
      "href": "https://pys8vc40ox3z7qxp.public.blob.vercel-storage.com/files/c313850a706d0bc7-a3-5014-4c27-b7aa-8d276cd991bb-Colonoscopy_Test_Peak-End_Bias_Submission--2-.pdf"
    }
  ],
  "next": {
    "label": "다음에 볼 것: DMS 업무 자동화",
    "href": "/automation"
  }
};

export const endingMemoryEssayEn: IdeasEssay = {
  "id": "is-all-well-that-ends-well",
  "date": "December 20, 2026",
  "category": "Essay",
  "title": "Is All Well That Ends Well?",
  "subtitle": "Peak-end rule research and how we look back on work with AI",
  "summary": "People who sum up an experience lean on its most intense moment and its last moment, and give little weight to how long it lasted. This essay reads the research on that peak-end rule. In a cold-water study and a randomized colonoscopy trial, the final scene changed what people remembered. In a meta-analysis corrected in 2024, the average of peak and end correlated at 0.535 with later ratings, and the average of the whole experience at 0.602. For a day-long experience, one study found that the last episode did not predict the evaluation. A way to keep records of work done with AI is offered as an untested DMS.Labs proposal.",
  "blocks": [
    {
      "type": "p",
      "text": "In part, yes. When people sum up an experience afterward, they lean on its most intense moment and its final moment, and they give little weight to how long it lasted. Several experiments found this, and it is called the peak-end rule. In a cold-water study, most people who had to pick one trial to repeat chose the one with more total time in the water. In a meta-analysis corrected in 2024, the average of the peak and the end correlated with the later summary rating at r = 0.535, and the average of the whole experience at r = 0.602. The two figures come from different sets of studies, so they cannot rank one rule above the other. For an experience as long and mixed as a day, one study found that the final episode did not predict the evaluation at all. This essay reads that research in order and ends with a DMS.Labs proposal for keeping records of work done with AI, so that the last scene does not carry the verdict."
    },
    {
      "type": "p",
      "text": "This reflects the sources I checked on December 20, 2026. I read only the abstract of Kahneman et al. (1993) and the first pages of Fredrickson and Kahneman (1993), which cover the abstract and introduction. The two Redelmeier papers (1996, 2003) I read as abstracts on PubMed. For the Alaybek et al. meta-analysis (2022) I read the abstract. For its 2024 corrigendum I read the text excerpts and Table 2 that a search returned, because the ScienceDirect page stopped me with a robot check. For Miron-Shatz (2009) I read the abstract and introduction of the manuscript before publication. Cockburn et al. (2015), Doi et al. (2022) and Mah and Bernstein (2019) I read as abstracts. The language-model study is an unreviewed sprint report, and I read its abstract and results. None of these studies measured how people remember a day of working with AI. The optician's shop near the end is an assumption for illustration, not a DMS client. The method proposed is untested."
    },
    {
      "type": "figure",
      "src": "/images/ideas/is-all-well-that-ends-well/cold-water-bowl-and-timer.webp",
      "alt": "A clear glass bowl of cold water on a worn oak table by a window. To the right are a white analog timer with no numbers and a folded cream linen towel, and a green potted plant sits on the windowsill at left. No people and no readable text.",
      "caption": "Generated image. An illustrative scene, not a record of a real experiment.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "h",
      "text": "Do people ever choose the longer pain?"
    },
    {
      "type": "p",
      "text": "They did. Kahneman, Fredrickson, Schreiber and Redelmeier (1993) had people go through two cold-water trials. In the short trial, one hand went into 14 °C water for 60 seconds. In the long trial, the other hand went into 14 °C water for 60 seconds and then stayed 30 seconds longer while the water was slowly warmed to 15 °C. That was still painful, though distinctly less so for most people. Asked later which trial to repeat, a significant majority chose the long one. The authors conclude that duration plays a small part in retrospective evaluations of aversive experiences, which are dominated by the discomfort at the worst and final moments. The abstract does not give the number of participants, so I do not either."
    },
    {
      "type": "p",
      "text": "Fredrickson and Kahneman ran a related test with film clips that year. In Study 1, 32 people watched unpleasant and pleasant clips of different length and intensity, rated their feelings in real time, and gave a global rating after each clip. In Study 2, 96 people watched the same clips and later ranked them. Clip length had only a small effect on the global evaluations. Changes in real-time feeling fully explained that effect, and it shrank further when people judged from memory. The authors compare memory to a set of snapshots rather than a film, and their introduction cites Milan Kundera's novel Immortality for the same image. Both papers studied short experiences in a lab."
    },
    {
      "type": "h",
      "text": "Did the same thing happen in a clinic?"
    },
    {
      "type": "p",
      "text": "It was reported there too. Donald Redelmeier and Kahneman (1996) had patients rate their pain every 60 seconds during two minimally invasive procedures, then asked for a rating of total pain afterward. According to the abstract, those total ratings tracked the peak pain and the pain in the last 3 minutes. The procedures varied a lot in length, yet longer ones were not remembered as especially unpleasant."
    },
    {
      "type": "p",
      "text": "In 2003, Redelmeier, Katz and Kahneman tested the idea in a randomized trial. They took 682 outpatients undergoing colonoscopy and, for half of them, added a short interval at the end during which the tip of the colonoscope stayed in the rectum. Discomfort in that added interval was small. Patients who got the longer procedure rated the final moments as less painful, 1.7 against 2.5 on a ten-point scale. They rated the whole procedure as less unpleasant, 4.4 against 4.9 on a 10 cm scale, and ranked it as less aversive against seven other unpleasant experiences, 4.1 against 4.6, with eight as the worst. Over a median follow-up of 5.3 years, an average of 50.4% of patients came back for a repeat colonoscopy, and the rate was slightly higher after the longer procedure (odds ratio 1.41, p = 0.038). That figure controls for prior colonoscopy, indication and abnormal findings."
    },
    {
      "type": "p",
      "text": "The gaps are small. The difference in overall unpleasantness was 0.5 on a 10 cm scale, and about half the patients did not return in either group. The trial shows that the last scene changed memory for one kind of procedure. It is no argument for adding discomfort. What it measured was memory and return visits, not the total discomfort people lived through."
    },
    {
      "type": "h",
      "text": "How solid is the effect?"
    },
    {
      "type": "p",
      "text": "It varied a lot between studies. In the corrected calculation, the whole-experience average predicts about as well. Balca Alaybek and colleagues (2022) meta-analyzed 174 effect sizes from research on the peak-end rule. The abstract's original headline was that the peak-end effect was large, r = 0.581 (95% confidence interval 0.487 to 0.661), and that duration had essentially no effect. Here r is a correlation coefficient: how closely two measures move together, on a scale from 0 to 1."
    },
    {
      "type": "p",
      "text": "That calculation was corrected in 2024. According to the editor's note, two researchers, Piet van de Mosselaar and Jacob Orquin, raised concerns about the rule used to flip the sign of effect sizes, and the authors recalculated with one uniform rule for every variable. Table 2 of the corrigendum now gives these values: the peak 0.510 (85 analyses, 15,754 participants in total), the end 0.436 (95 analyses, 16,672 participants), the average of peak and end 0.535 (25 analyses, 3,273 participants, interval 0.426 to 0.629), duration 0.040 (36 analyses, 9,974 participants, interval −0.003 to 0.082), and the average of the whole experience 0.602 (97 analyses, 25,976 participants, interval 0.547 to 0.652). The beginning scored 0.360 and the lowest moment 0.386. The corrected values differed from the originals by 0.031 on average in absolute terms."
    },
    {
      "type": "p",
      "text": "Duration sits near zero at 0.040, which fits the idea that people ignore length. But the largest value belongs to the whole-experience average, 0.602. The peak-end average at 0.535 and the whole-experience average come from different groups of studies (25 and 97 analyses), so the two numbers cannot be ranked against each other. The I² statistic, which describes how much results differ between studies, was 92% to 97% for the peak, the end, their average and the overall average. Results depended heavily on the setting. These are correlations with later ratings, not proof that the ending caused the rating. This essay does not claim that the ending decides everything. The evidence supports this much: the end and the most intense moment tend to move with the later rating, and the whole-experience average predicts about as well."
    },
    {
      "type": "h",
      "text": "Does the ending matter for a whole day, or for a job with many scenes?"
    },
    {
      "type": "p",
      "text": "One large study found that it did not. Talya Miron-Shatz (2009, Emotion) used the Day Reconstruction Method, in which people record how they felt in each episode of the previous day, with 810 participants in the United States, 820 in France and 805 in Denmark. The duration-weighted average of those feelings was the best predictor of how people rated the day. The worst moment each person named added to the prediction, and the best moment added less. The final episode did not predict the rating. What I read was the abstract and introduction of the manuscript before publication, so the published numbers may differ."
    },
    {
      "type": "p",
      "text": "A replication attempt for simple pleasant experiences did not reproduce the earlier result either. Eric Mah and Daniel Bernstein (2019) tried to confirm an earlier peak-end finding for small, simple positive experiences such as receiving small gifts. Three experiments with 988 participants aged 2 to 97 took part, and the title of the paper states that no peak-end rule was observed. I read only the first part of the abstract, so I do not describe the design."
    },
    {
      "type": "h",
      "text": "What about work done on a screen?"
    },
    {
      "type": "p",
      "text": "Only a combined change moved preferences. Andy Cockburn, Philip Quinn and Carl Gutwin (2015) asked people to choose between two sequences containing the same total work. Both sequences required setting 25 sliders to target values across five pages, and they differed only in how the sliders were spread over the pages. Changing only the peak or only the end did not significantly change which sequence people preferred. Changing both together did."
    },
    {
      "type": "p",
      "text": "In a study of smartphone apps, Doi, Doi and Yamaoka (2022) found that the most impressive episodes and the last episode correlated with overall satisfaction. In their regression models, though, positive and negative peaks did not dominate the explanation of satisfaction, while the influence of the most recent event was significant."
    },
    {
      "type": "h",
      "text": "Does asking an AI how a conversation went work the same way?"
    },
    {
      "type": "p",
      "text": "One report says it may. It has not been peer reviewed, and it is small. Siddharth Reddy Bakkireddy and Rakesh Reddy Bakkireddy wrote it at an Apart Research sprint in August 2026. They built six multi-turn conversations and asked a model to rate how each had gone. The average of the peak and the end tracked the model's overall rating at r = 0.79 (p = 0.062), against r = 0.71 (p = 0.116) for the mean of the turn-by-turn ratings. With six conversations, neither correlation reaches the usual 0.05 threshold, and the gap between them cannot be called settled. The report adds that when a conversation ended badly, the model's rating dropped to the lowest score even if the earlier turns were positive. In the parts I read, the model's name and the number of models tested are not given. This concerns how a model rates a conversation, not how a person remembers a day."
    },
    {
      "type": "h",
      "text": "How should you look back on a day of working with AI?"
    },
    {
      "type": "p",
      "text": "Judge by a record instead of by memory. From here on this is a DMS.Labs proposal, and it has not been tested. None of the studies above measured how people remember working with AI. What they do suggest is that when you decide whether to keep using a tool, the impression left by the last item can outweigh the record. So the method below moves the evidence for that decision from memory to a log."
    },
    {
      "type": "p",
      "text": "First, write one line right after each task ends: what you handed over, whether you used the result as is, edited it or threw it away, and where you edited. Second, once a week, judge by counting the log: how many were used as is, how many edited, how many discarded. Third, count again without the last entry. If the conclusion changes, the last item was driving the verdict. Fourth, write down the item you remember most vividly, but keep it out of the average. It is useful information, and keeping it separate shows what went into the judgment."
    },
    {
      "type": "figure",
      "src": "/images/ideas/is-all-well-that-ends-well/paper-run-log-late-afternoon.webp",
      "alt": "A ruled paper logbook lies open on a wooden desk in late afternoon sun, with rows of small pencil check marks in its columns. A pencil rests across the page, and a cup of tea and a closed laptop sit beside it. No people and no readable text.",
      "caption": "Generated image. An illustrative scene, not a record of real work or a client.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "p",
      "text": "Picture an optician's shop with five employees. Every morning an AI drafts the appointment reminder texts for that day's customers, and a staff member reads each one before sending. Assume 25 drafts in one week. Twenty-one were sent as written, 3 were edited and sent, and 1 was discarded. The discarded one came last, on Friday afternoon, with the wrong appointment time. On Friday evening the owner feels the tool cannot be trusted. The log says 21 of 25 went out as written (84%), and without the last entry, 21 of 24 (87.5%). The log also shows that the wrong time was caught before it was sent. These numbers are an assumption for illustration and not a real shop's record."
    },
    {
      "type": "p",
      "text": "Whether a log would change the owner's impression is unknown. What share of as-is use justifies keeping the tool differs from shop to shop, and this essay offers no threshold. I have not checked whether these steps improve decisions. A test could give two groups the same week of records and have one group judge from memory and the other from the log. There are no results here."
    },
    {
      "type": "p",
      "text": "Writing a one-line run record is covered in “One Line for Every Automation Run”, and noticing the day a job did not run in “Who Notices the Day It Didn't Run?”.",
      "links": [
        {
          "label": "One Line for Every Automation Run",
          "href": "/en/works/automation-run-record"
        },
        {
          "label": "Who Notices the Day It Didn't Run?",
          "href": "/en/works/automation-missed-run-check"
        }
      ]
    },
    {
      "type": "p",
      "text": "If you want a record method you already use reviewed, you can reach DMS.Labs through the contact page.",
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
      "label": "Kahneman, Fredrickson, Schreiber & Redelmeier · When More Pain Is Preferred to Less: Adding a Better End · Psychological Science 4(6), 401-405, 1993",
      "href": "https://doi.org/10.1111/j.1467-9280.1993.tb00589.x"
    },
    {
      "label": "Fredrickson & Kahneman · Duration Neglect in Retrospective Evaluations of Affective Episodes · Journal of Personality and Social Psychology 65(1), 45-55, 1993",
      "href": "https://doi.org/10.1037/0022-3514.65.1.45"
    },
    {
      "label": "Redelmeier & Kahneman · Patients' memories of painful medical treatments: real-time and retrospective evaluations of two minimally invasive procedures · Pain 66(1), 3-8, 1996",
      "href": "https://pubmed.ncbi.nlm.nih.gov/8857625"
    },
    {
      "label": "Redelmeier, Katz & Kahneman · Memories of colonoscopy: a randomized trial · Pain 104(1-2), 187-194, 2003",
      "href": "https://pubmed.ncbi.nlm.nih.gov/12855328"
    },
    {
      "label": "Alaybek, Dalal, Fyffe, Aitken, Zhou, Qu, Roman & Baines · All's well that ends (and peaks) well? A meta-analysis of the peak-end rule and duration neglect · Organizational Behavior and Human Decision Processes 170, 104149, 2022",
      "href": "https://doi.org/10.1016/j.obhdp.2022.104149"
    },
    {
      "label": "Alaybek et al. · Corrigendum to “All's well that ends (and peaks) well?” · Organizational Behavior and Human Decision Processes 180, 104278, 2024",
      "href": "https://doi.org/10.1016/j.obhdp.2023.104278"
    },
    {
      "label": "Miron-Shatz · Evaluating multiepisode events: Boundary conditions for the peak-end rule · Emotion 9(2), 206-213, 2009 (manuscript before publication was read)",
      "href": "https://doi.org/10.1037/a0015295"
    },
    {
      "label": "Mah & Bernstein · No peak-end rule for simple positive experiences observed in children and adults · Journal of Applied Research in Memory and Cognition 8(3), 337-346, 2019",
      "href": "https://doi.org/10.1037/h0101838"
    },
    {
      "label": "Cockburn, Quinn & Gutwin · Examining the Peak-End Effects of Subjective Experience · CHI 2015, 357-366",
      "href": "https://doi.org/10.1145/2702123.2702139"
    },
    {
      "label": "Doi, Doi & Yamaoka · The peak-end rule in evaluating product user experience · Human Factors and Ergonomics in Manufacturing & Service Industries 32(3), 256-267, 2022",
      "href": "https://doi.org/10.1002/hfm.20951"
    },
    {
      "label": "Bakkireddy & Bakkireddy · The Colonoscopy Test for LLMs: Peak-End Bias in Retrospective Self-Report · Apart Research Digital Minds Sprint, August 2026 (not peer reviewed)",
      "href": "https://pys8vc40ox3z7qxp.public.blob.vercel-storage.com/files/c313850a706d0bc7-a3-5014-4c27-b7aa-8d276cd991bb-Colonoscopy_Test_Peak-End_Bias_Submission--2-.pdf"
    }
  ],
  "next": {
    "label": "Next: DMS Work Automation (in Korean)",
    "href": "/automation"
  }
};
