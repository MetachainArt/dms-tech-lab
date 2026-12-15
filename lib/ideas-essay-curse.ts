/**
 * Ideas essay: "아는 만큼 설명이 어려워질까" / "Does Knowing More Make It Harder to Explain?"
 * 한영 독립 편집본. figure 블록의 src는 /public 아래 내부 경로.
 */
import type { IdeasEssay } from "./ideas-essay-watching";

export const knowledgeCurseEssayKo: IdeasEssay = {
  "id": "knowing-more-harder-to-explain",
  "date": "2026. 12. 15",
  "category": "Essay",
  "title": "아는 만큼 설명이 어려워질까",
  "subtitle": "지식의 저주 연구와 AI에게 주는 지시문",
  "summary": "많이 아는 사람일수록 모르는 사람이 어디서 막히는지 가늠하기 어렵다는 ‘지식의 저주’ 연구를 읽습니다. 박자만 두드린 120곡 가운데 맞힌 곡은 3곡이었고, 초보자가 걸릴 시간을 전문가는 12.86분으로 예상했지만 실제 평균은 31.5분이었습니다. 지시문에 적지 않은 요구를 AI가 알아서 맞히는 비율은 41.1퍼센트였습니다. 지시문을 쓴 사람이 빠진 것을 알아채는 방법은 DMS.Labs의 제안으로 적었고 시험하지 않았습니다.",
  "blocks": [
    {
      "type": "p",
      "text": "네, 아는 것이 많을수록 모르는 사람이 어디서 막히는지를 가늠하기 어려워집니다. 이 현상을 경제학자 Colin Camerer, George Loewenstein, Martin Weber가 1989년 논문에서 지식의 저주(curse of knowledge)라고 불렀습니다. 박자만 두드리고 곡 이름을 맞히게 한 실험에서는 두드린 사람들이 상대가 맞힐 확률을 적어도 절반으로 예상했지만, 실제로 맞힌 것은 120곡 중 3곡이었습니다. 복잡한 과제를 처음 하는 사람이 걸릴 시간은 가장 잘 아는 사람의 예상이 가장 낮았고, 중간쯤 아는 사람의 예상이 실제에 가장 가까웠습니다. 다만 이 연구들은 노래, 시간 예측, 상자 속 바이올린 같은 과제에서 이뤄졌고 AI에게 주는 지시문을 직접 잰 것은 아닙니다. 이 글은 연구를 차례로 읽고, 마지막에 지시문을 쓰는 사람이 해 볼 수 있는 일을 DMS.Labs의 제안으로 적습니다."
    },
    {
      "type": "p",
      "text": "2026년 12월 15일 확인한 자료 기준입니다. Birch와 Bloom(2007)의 논문은 PDF 전문을 읽었습니다. Camerer 등(1989)은 초록만 읽었습니다. Hinds(1999)는 초록과 검색으로 가져온 본문 일부(연구 1의 정확도 부분, 연구 2의 예측 결과)만 읽었고 전문은 열지 못했습니다. Ryskin과 Brown-Schmidt(2014)는 초록과 본문 일부를 읽었습니다. Newton(1990)의 박사 학위 논문은 읽지 못해서, 이를 소개한 Heath 형제 책의 서평(2008)에서 가져왔습니다. Yang 등의 논문은 arXiv 3판의 실험 부분과 한계 부분을 읽었습니다. 아래 연구 가운데 사람이 AI 지시문을 쓰다가 빠뜨리는 일을 지식의 저주로 직접 잰 것은 없습니다. 끝부분의 가게 장면은 설명을 위한 가정이며 DMS 고객 사례가 아닙니다. 제안한 방법은 시험하지 않았습니다."
    },
    {
      "type": "figure",
      "src": "/images/ideas/knowing-more-harder-to-explain/tapping-rhythm-on-oak-table.webp",
      "alt": "창가의 낡은 오크 탁자 위에서 한 사람의 손이 손가락 끝으로 탁자를 두드리고 있다. 맞은편에서는 베이지색 스웨터를 입은 사람이 두 손을 포개고 앉아 있고, 그 앞에 크림색 공책과 연필 한 자루가 놓여 있다. 왼쪽 창가에 초록 잎이 보이고 얼굴과 읽을 수 있는 글자는 없다.",
      "caption": "생성 이미지. 설명을 위한 장면이며 실제 실험이나 현장의 기록이 아닙니다.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "h",
      "text": "지식의 저주는 무엇을 가리키는 말입니까?"
    },
    {
      "type": "p",
      "text": "경제학에서 시작한 말입니다. 더 많이 아는 쪽이 덜 아는 쪽의 판단을 그대로 되짚을 수 있다는 가정에 이의를 제기하는 뜻이었습니다. Camerer 등의 1989년 논문 초록에 따르면, 더 많이 아는 사람은 그 정보를 무시하는 편이 이익일 때에도 무시하지 못했습니다. 개인 실험과 시장 실험을 비교하니 시장이 이 오류를 약 50퍼센트 줄였지만 없애지는 못했습니다. 이후 Birch와 Bloom은 이 말을 ‘지금 알고 있는 것에 끌려서 더 모르는 쪽의 관점을 헤아리지 못하는 경향’으로 씁니다. 그 관점은 다른 사람의 것일 수도 있고, 결과를 알기 전의 자기 관점일 수도 있습니다. 결과를 알고 나서 ‘그럴 줄 알았다’고 느끼는 사후 확신 편향도 같은 갈래로 봅니다."
    },
    {
      "type": "h",
      "text": "박자만 두드려 주면 곡 이름을 맞힐 수 있습니까?"
    },
    {
      "type": "p",
      "text": "거의 맞히지 못했습니다. Elizabeth Newton이 1990년 스탠퍼드 박사 학위 논문에서 쓴 실험으로 가장 자주 소개됩니다. 한 사람이 ‘생일 축하합니다’ 같은 널리 아는 노래 25곡의 목록에서 하나를 골라 리듬만 탁자에 두드립니다. 듣는 사람은 곡 이름을 맞힙니다. 두드리는 사람은 시작하기 전에 상대가 맞힐 확률을 예상합니다. 서평에 따르면 두드린 곡은 모두 120곡이었고 듣는 사람이 맞힌 것은 3곡이었습니다. 두드린 사람들이 예상한 성공률은 적어도 50퍼센트였습니다. 두드리는 쪽의 머릿속에서는 노래가 흐르고 있었고, 듣는 쪽에는 탁자 소리만 있었습니다. 원문을 읽지 못해서 참가자 수와 사람별 예상값은 적지 않습니다."
    },
    {
      "type": "h",
      "text": "많이 아는 사람이 초보자가 걸릴 시간을 더 잘 맞힙니까?"
    },
    {
      "type": "p",
      "text": "그렇지 않았습니다. Pamela Hinds(1999)의 연구 1에서는 전문가, 중간 사용자, 초보자가 같은 복잡한 과제를 처음 하는 초보자가 몇 분 걸릴지 예상했습니다. 실제 초보자는 평균 31.5분(범위 10분에서 52분, 중앙값 33분)이 걸렸습니다. 도움 없이 낸 예상은 전문가 12.86분, 중간 사용자 20.09분, 초보자 15.71분이었습니다. 전문가와 초보자가 중간 사용자보다 더 낮게 예상했다는 가설이 지지됐고, 전문가와 초보자의 예상 사이에는 유의한 차이가 없었습니다. 모두 실제보다 낮았지만 중간 사용자가 가장 가까웠습니다."
    },
    {
      "type": "p",
      "text": "경험을 떠올리게 하는 방법과 목록을 이용하는 방법으로 예상을 보정해 보았는데, 두 방법을 합친 결과에서 중간 사용자는 예상이 20퍼센트 나아졌고 전문가는 오히려 2퍼센트 나빠졌습니다. 전문성을 실험으로 조작한 연구 2에서도 방향은 같았습니다. 전문성이 높은 집단은 초보자가 평균 8.5분 걸릴 것으로 예상해 실제보다 약 4분 낮았고, 전문성이 낮은 집단은 12.9분으로 예상해 실제보다 약 35초 높았습니다. 과제의 세부는 읽지 못한 부분에 있어서 적지 않습니다."
    },
    {
      "type": "h",
      "text": "어른이 남의 착각을 읽을 때도 같은 일이 생깁니까?"
    },
    {
      "type": "p",
      "text": "한 실험에서는 생겼습니다. Birch와 Bloom(2007)은 예일대 심리학 입문 수강생 155명을 세 집단으로 나눠 짧은 이야기를 읽혔습니다. Vicki가 바이올린을 파란 상자에 넣고 밖으로 나간 사이에 동생 Denise가 바이올린을 다른 상자로 옮기고 상자들의 자리를 바꿔 놓습니다. Vicki가 돌아와서 처음 어느 상자를 찾을지 백분율로 적게 했습니다. 어디로 옮겼는지 듣지 못한 집단은 파란 상자에 71퍼센트, 원래 파란 상자가 있던 자리에 놓인 빨간 상자에 23퍼센트를 주었습니다. ‘빨간 상자로 옮겼다’고 들은 집단은 파란 상자 59퍼센트, 빨간 상자 34퍼센트를 주었습니다. 빨간 상자 쪽의 효과 크기(d)는 0.47이었습니다. Vicki는 옮겨진 곳을 모르므로 두 집단의 답은 같아야 합니다."
    },
    {
      "type": "p",
      "text": "‘보라 상자로 옮겼다’고 들은 집단은 달랐습니다. 보라 상자는 Vicki가 처음 찾을 것 같지 않은 자리에 있었고, 이 집단의 답은 어디로 옮겼는지 듣지 못한 집단과 유의하게 다르지 않았습니다. 저자들은 아는 내용으로 행동을 설명할 그럴듯한 이유가 있을 때 저주가 나타났다고 해석합니다."
    },
    {
      "type": "figure",
      "src": "/images/ideas/knowing-more-harder-to-explain/instruction-sheet-with-blank-gap.webp",
      "alt": "밝은 나무 책상 위에 연필로 휘갈긴 짧은 줄이 위쪽에 세 줄, 아래쪽에 두 줄 적힌 종이 한 장이 놓여 있고, 두 묶음 사이는 비어 있다. 한 사람의 손이 종이 가장자리를 잡고 다른 사람의 손가락이 그 빈 곳을 가리킨다. 왼쪽에 연필 한 자루, 오른쪽 창가에 화분이 있다. 얼굴과 읽을 수 있는 글자는 없다.",
      "caption": "생성 이미지. 설명을 위한 장면이며 실제 업무나 고객의 기록이 아닙니다.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "h",
      "text": "이 효과는 얼마나 큽니까?"
    },
    {
      "type": "p",
      "text": "처음 보고된 것보다 작습니다. Ryskin과 Brown-Schmidt(2014)는 같은 과제로 일곱 번의 실험을 했고 참가자는 모두 3,074명이었습니다. 방향은 원래 연구와 같았지만 효과는 원래 보고된 크기의 절반에 못 미쳤고, 원래 연구는 이 정도 크기를 찾아낼 검정력이 33퍼센트도 되지 않았다고 저자들은 계산합니다. 현실에서 남의 관점을 헤아리는 일에 미치는 영향은 다시 평가할 필요가 있다고도 적었습니다. 이 재현은 상자 과제를 다시 한 것이어서, 노래 실험이나 시간 예측에 같은 크기를 적용할 수는 없습니다. 세 과제는 단위가 달라 크기를 서로 견줄 수도 없습니다."
    },
    {
      "type": "h",
      "text": "AI에게 일을 시킬 때도 말하지 않은 것은 알아서 채워집니까?"
    },
    {
      "type": "p",
      "text": "일부만 채워지고, 그 정도는 모델이 바뀌면 달라졌습니다. Yang 등은 지시문에서 일부러 뺀 요구를 모델이 얼마나 지키는지 쟀습니다. 과제는 여행 추천, 상품 설명 쓰기, 코드 설명 세 가지이고 요구 사항은 60개, 모델은 Llama-3.3-70B-Instruct, gpt-4o-2024-08-06, o3-mini 세 가지였습니다. 요구를 지시문에 적지 않으면 정확도가 평균 22.6퍼센트 낮아졌고 많게는 93.1퍼센트까지 떨어졌습니다. 그런데 적지 않은 요구의 41.1퍼센트는 모델이 98퍼센트가 넘는 정확도로 알아서 지켰습니다. 형식 요구(예: 처음에 요약을 둔다)는 70.7퍼센트가 알아서 지켜졌고, ‘날씨 경고를 준다’ 같은 조건부 요구는 22.9퍼센트였습니다."
    },
    {
      "type": "p",
      "text": "모델이 바뀌면 이 차이가 커졌습니다. gpt-4o 세 버전과 Llama-3 세 버전을 비교하니, 지시문에 적지 않은 요구 가운데 5.9퍼센트가 모델 갱신 뒤 정확도가 20퍼센트 넘게 떨어졌습니다. 적어 둔 요구보다 거의 두 배 많았습니다. gpt-4o를 05-13판에서 08-06판으로 바꾸자 ‘훑어보기 쉬운 출력을 만든다’는 요구를 지킬 가능성이 평균 48퍼센트 낮아졌습니다. 그렇다고 요구를 전부 적으면 되는 것도 아니었습니다. 요구를 하나씩 적었을 때 평균 98.7퍼센트였던 정확도가, 19개를 한꺼번에 적은 지시문에서는 gpt-4o 기준 85.0퍼센트였습니다. 저자들은 요구 60개, 합성한 지시문 240개로 한 실험이고 판정을 언어 모델이 맡았으며 사용자 연구는 하지 않았다고 한계를 적었습니다."
    },
    {
      "type": "p",
      "text": "이 논문은 사람이 요구를 빠뜨리는 이유를 지식의 저주로 설명하지 않습니다. 논문은 개발자가 그 요구를 굳이 적을 필요가 없다고 여겼을 수도 있고, 현재의 개발·평가 관행으로는 빠뜨린 것을 알아채기 어려웠을 수도 있다고 말합니다. 앞의 연구들과 이 결과를 이어서 읽는 것은 이 글의 짐작이며, 확인된 연결이 아닙니다."
    },
    {
      "type": "h",
      "text": "지시문을 쓴 사람은 빠진 것을 어떻게 알아챌 수 있습니까?"
    },
    {
      "type": "p",
      "text": "여기부터는 DMS.Labs의 제안이며 시험하지 않은 방법입니다. Hinds의 연구에서 경험을 떠올리게 해도 목록을 이용하게 해도 전문가의 예상은 나아지지 않았으므로, 쓴 사람이 다시 읽는 것보다 그 일을 해 본 적 없는 사람이 읽는 편이 낫다고 짐작합니다."
    },
    {
      "type": "p",
      "text": "첫째, 그 일을 해 본 적 없는 사람에게 지시문만 주고 ‘이대로 하면 어디서 멈추겠습니까’를 묻습니다. 고치려 들지 말고 멈춘 곳을 모두 적습니다. 둘째, 멈춘 곳을 세 칸에 나눕니다. 매번 같은 것(형식과 용어), 이럴 때는 어떻게 하느냐는 예외, 결과를 받는 사람이 하는 일입니다. Yang 등의 결과에서 형식은 모델이 잘 짐작했고 조건부 요구는 짐작하지 못했으므로, 예외 칸부터 채웁니다. 셋째, 모델이나 설정을 바꾸기 전후에 같은 입력을 넣어 적지 않은 요구가 어떻게 나오는지 비교합니다. 갱신 때 적지 않은 요구가 더 자주 나빠졌기 때문입니다."
    },
    {
      "type": "p",
      "text": "직원 일곱 명인 소품 가게를 가정해 보겠습니다. 주인이 ‘주문 메일에서 상품명, 수량, 배송지를 뽑아 표로 만든다’는 지시문을 썼습니다. 주인은 같은 상품이 한 메일에 두 번 나오면 합친다는 것, 배송지가 비면 ‘확인 필요’라고 적는다는 것, 선물 포장 요청은 따로 표시한다는 것을 당연히 알고 있어서 쓰지 않았습니다. 이 지시문만 받은 새 직원이라면 ‘두 개씩 세 상자라고 쓰여 있으면 몇 개로 적습니까’ 하고 물을 수 있습니다. 그 질문이 예외 칸에 들어갑니다. 이 장면은 가정이며 어떤 고객의 사례도 아닙니다."
    },
    {
      "type": "p",
      "text": "이 순서가 빠진 요구를 실제로 줄이는지는 확인하지 않았습니다. 시험한다면 같은 지시문을 그 일을 아는 사람과 모르는 사람에게 읽히고 멈춘 곳의 수를 비교해 볼 수 있습니다. 그 결과는 이 글에 없습니다."
    },
    {
      "type": "p",
      "text": "지시문을 쓰기 전에 업무 설명서를 적는 방법은 ‘AI에게 일을 시키기 전에, 업무 설명서 한 장부터 씁니다’에, 결과를 확인하는 기준은 ‘AI 스킬 합격 기준’에 정리해 두었습니다.",
      "links": [
        {
          "label": "AI에게 일을 시키기 전에, 업무 설명서 한 장부터 씁니다",
          "href": "/works/ai-skill-job-sheet"
        },
        {
          "label": "AI 스킬 합격 기준",
          "href": "/works/ai-skill-acceptance-tests"
        }
      ]
    },
    {
      "type": "p",
      "text": "이미 쓰고 있는 지시문을 점검하고 싶으시면 문의 페이지로 연락하실 수 있습니다.",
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
      "label": "Camerer, Loewenstein & Weber · The Curse of Knowledge in Economic Settings: An Experimental Analysis · Journal of Political Economy 97(5), 1232-1254, 1989",
      "href": "https://www.journals.uchicago.edu/doi/10.1086/261651"
    },
    {
      "label": "Birch & Bloom · The Curse of Knowledge in Reasoning About False Beliefs · Psychological Science 18(5), 382-386, 2007",
      "href": "https://journals.sagepub.com/doi/10.1111/j.1467-9280.2007.01909.x"
    },
    {
      "label": "Ryskin & Brown-Schmidt · Do Adults Show a Curse of Knowledge in False-Belief Reasoning? A Robust Estimate of the True Effect Size · PLoS ONE 9(3), e92406, 2014",
      "href": "https://doi.org/10.1371/journal.pone.0092406"
    },
    {
      "label": "Hinds · The Curse of Expertise: The Effects of Expertise and Debiasing Methods on Prediction of Novice Performance · Journal of Experimental Psychology: Applied 5(2), 205-221, 1999",
      "href": "https://doi.org/10.1037/1076-898X.5.2.205"
    },
    {
      "label": "Castellion · Review of Made to Stick: Why Some Ideas Survive and Others Die (Heath & Heath) · Journal of Product Innovation Management, 2008 (Newton 1990 tapping study as described in the review)",
      "href": "https://onlinelibrary.wiley.com/doi/10.1111/j.1540-5885.2007.00285.x"
    },
    {
      "label": "Yang, Shi, Ma, Liu, Kästner & Wu · What Prompts Don't Say: Understanding and Managing Underspecification in LLM Prompts · arXiv:2505.13360 (v3, 2026); ACL Findings 2026",
      "href": "https://arxiv.org/abs/2505.13360"
    }
  ],
  "next": {
    "label": "다음에 볼 것: DMS 업무 자동화",
    "href": "/automation"
  }
};

export const knowledgeCurseEssayEn: IdeasEssay = {
  "id": "knowing-more-harder-to-explain",
  "date": "December 15, 2026",
  "category": "Essay",
  "title": "Does Knowing More Make It Harder to Explain?",
  "subtitle": "The curse of knowledge and the instructions we write for AI",
  "summary": "People who know a task well often misjudge where a newcomer will get stuck. This essay reads the research behind that “curse of knowledge”: listeners named 3 of 120 tapped songs, and experts guessed a novice would need 12.86 minutes for a task that took novices 31.5 minutes on average. In a recent test, models guessed 41.1 percent of the requirements a prompt left out. How to spot what is missing from your own instructions is a DMS.Labs proposal and has not been tested.",
  "blocks": [
    {
      "type": "p",
      "text": "Yes. The more you know about a task, the harder it gets to see where someone new will stumble. Economists Colin Camerer, George Loewenstein, and Martin Weber named this the curse of knowledge in a 1989 paper. In a tapping experiment, people who knocked out the rhythm of a well-known song expected listeners to name it at least half the time. Listeners named 3 of 120 songs. When people predicted how long a novice would need for a complex task, the most experienced group gave the lowest estimate, and the group with middling experience came closest. These studies used songs, time estimates, and a violin in a box. None of them measured instructions written for AI. This essay reads the research in order and ends with a DMS.Labs proposal for people who write such instructions."
    },
    {
      "type": "p",
      "text": "This reflects sources checked on December 15, 2026. I read Birch and Bloom (2007) in full as a PDF. For Camerer and colleagues (1989) I read only the abstract. For Hinds (1999) I read the abstract and the passages a search returned (the accuracy section of Study 1 and the prediction results of Study 2), but I could not open the full text. For Ryskin and Brown-Schmidt (2014) I read the abstract and parts of the text. I could not read Newton's 1990 dissertation, so the tapping study comes from a 2008 review of the Heath brothers' book. For Yang and colleagues I read the experiment and limitations sections of arXiv version 3. None of the studies below measured a person leaving a requirement out of an AI prompt and attributed it to the curse of knowledge. The shop scene near the end is an assumption, not a DMS client case. The method I propose has not been tested."
    },
    {
      "type": "figure",
      "src": "/images/ideas/knowing-more-harder-to-explain/tapping-rhythm-on-oak-table.webp",
      "alt": "On a worn oak table by a window, one person's hand taps the wood with the tips of its fingers. Across the table a person in a beige sweater sits with both hands folded, a cream notebook and a pencil in front of them. A green leaf shows at the window on the left. No faces and no readable text.",
      "caption": "Generated image. An illustrative scene, not a record of a real experiment.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "h",
      "text": "What does the curse of knowledge mean?"
    },
    {
      "type": "p",
      "text": "The phrase began in economics. It challenged the assumption that a better-informed person can reproduce the judgment of a less-informed one. According to the abstract of the 1989 paper by Camerer and colleagues, better-informed people could not ignore what they knew, even when ignoring it would have paid. Comparing individual and market experiments, the authors found that markets cut the bias by about 50 percent without removing it. Birch and Bloom later use the term for the tendency to be pulled by what you now know when you try to see things from a more naive perspective. That perspective can belong to someone else or to your own earlier self. The sense of “I knew it all along” after learning an outcome, known as hindsight bias, belongs to the same family."
    },
    {
      "type": "h",
      "text": "Can listeners name a song from its rhythm alone?"
    },
    {
      "type": "p",
      "text": "Almost never. Elizabeth Newton's 1990 Stanford dissertation is the usual source for this experiment. One person picks a well-known song from a list of 25, such as “Happy Birthday,” and taps its rhythm on a table. The listener tries to name it. Before the listener answers, the tapper predicts the chance of success. According to the review, 120 songs were tapped and listeners named 3. The tappers' predictions were at least 50 percent. In the tapper's head a song was playing. The listener had only knocks on a table. I could not read the original, so I leave out the number of participants and the individual predictions."
    },
    {
      "type": "h",
      "text": "Do experts predict a novice's time better?"
    },
    {
      "type": "p",
      "text": "They did not. In Study 1 of Pamela Hinds (1999), experts, intermediate users, and novices each predicted how many minutes a novice would need to do the same complex task for the first time. The novices actually took 31.5 minutes on average (range 10 to 52, median 33). Unaided predictions averaged 12.86 minutes for experts, 20.09 for intermediate users, and 15.71 for novices. The hypothesis that experts and novices would underestimate more than intermediate users was supported, and the difference between experts and novices was not significant. Every group guessed low, but the intermediate users came closest."
    },
    {
      "type": "p",
      "text": "Hinds also tried to correct the estimates with a method that prompted participants to recall their experience and a method that used a list. Pooling the two methods, intermediate users improved their predictions by 20 percent, while experts did slightly worse, by 2 percent. Study 2 manipulated expertise experimentally and pointed the same way. The high-expertise group predicted that a novice would need 8.5 minutes, about 4 minutes under the real time, and the low-expertise group predicted 12.9 minutes, about 35 seconds over. I did not read the part of the paper that describes the task in detail, so I leave it out."
    },
    {
      "type": "h",
      "text": "Does an adult misread someone else's mistaken belief too?"
    },
    {
      "type": "p",
      "text": "In one experiment, yes. Birch and Bloom (2007) split 155 students in an introductory psychology course at Yale into three groups and gave them a short story. Vicki puts her violin in the blue container and goes outside. Her sister Denise moves the violin to another container and rearranges the containers. The students wrote the percent chance that Vicki would look in each container first. A group not told where the violin went gave 71 percent to the blue container and 23 percent to the red container, which now sat where the blue one had been. A group told that the violin was in the red container gave 59 percent to blue and 34 percent to red. The effect size (d) for the red container was 0.47. Vicki does not know where the violin went, so both groups should have answered the same."
    },
    {
      "type": "p",
      "text": "A group told that the violin was in the purple container behaved differently. The purple container sat where Vicki was unlikely to look first, and this group did not differ significantly from the group told nothing. The authors read this as knowledge becoming a curse when there is a plausible reason to act on what you know."
    },
    {
      "type": "figure",
      "src": "/images/ideas/knowing-more-harder-to-explain/instruction-sheet-with-blank-gap.webp",
      "alt": "On a light wooden desk lies a sheet of paper with three short lines of pencil scribble near the top and two near the bottom, with an empty gap between the two groups. One person's hand holds the edge of the sheet while another person's fingertip points at the gap. A pencil lies on the left and a potted plant sits by the window on the right. No faces and no readable text.",
      "caption": "Generated image. An illustrative scene, not a record of real work or a client.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "h",
      "text": "How large is the effect?"
    },
    {
      "type": "p",
      "text": "Smaller than first reported. Ryskin and Brown-Schmidt (2014) ran seven experiments with the same task, 3,074 participants in all. The effects pointed the same way as the original, but they were less than half the size, and the authors calculate that the original study had less than 33 percent power to detect an effect that small. They also wrote that the effect on real-life perspective taking may need to be reassessed. That replication redid the container task, so its size cannot be applied to the tapping study or the time predictions. The three tasks use different units, so their effect sizes cannot be compared with one another."
    },
    {
      "type": "h",
      "text": "When you instruct an AI, does it fill in what you leave unsaid?"
    },
    {
      "type": "p",
      "text": "Partly, and the filling-in shifts when the model changes. Yang and colleagues measured how well models meet requirements that were deliberately left out of a prompt. They used three tasks (travel advice, product descriptions, code explanation), 60 requirements, and three models: Llama-3.3-70B-Instruct, gpt-4o-2024-08-06, and o3-mini. When a requirement was not stated, accuracy fell by 22.6 percent on average, and by as much as 93.1 percent. Yet the models met 41.1 percent of the unstated requirements at better than 98 percent accuracy on their own. Format requirements, such as putting a summary first, were met by default 70.7 percent of the time. Conditional requirements, such as warning about the weather, were met 22.9 percent of the time."
    },
    {
      "type": "p",
      "text": "A model update made the gap wider. Comparing three versions of gpt-4o and three of Llama-3, the authors found that 5.9 percent of unstated requirements lost more than 20 percent accuracy after an update, almost twice the rate for stated ones. Moving gpt-4o from the 05-13 version to 08-06 made the model on average 48 percent less likely to produce skimmable output. Stating everything did not fix it either. Stated one at a time, requirements were met at 98.7 percent on average. With 19 stated together, average accuracy for gpt-4o was 85.0 percent. The authors list their limits: 60 requirements, 240 synthetic prompts, a language model as the judge, and no user study."
    },
    {
      "type": "p",
      "text": "The paper does not explain why people leave requirements out by pointing to the curse of knowledge. It says developers may not have thought a requirement worth stating, or that current engineering and evaluation practices make it hard to notice what is missing. Reading the earlier studies and this result together is my guess, not an established link."
    },
    {
      "type": "h",
      "text": "How can the person who wrote the instruction find what is missing?"
    },
    {
      "type": "p",
      "text": "From here on this is a DMS.Labs proposal, and it has not been tested. In Hinds's study, neither recalling experience nor using a list improved the experts' predictions. I therefore suspect that having someone who has never done the job read the instruction works better than rereading it yourself."
    },
    {
      "type": "p",
      "text": "First, give the instruction alone to someone who has never done the task and ask, “Where would you stop if you followed this?” Do not fix anything yet. Write down every place they stop. Second, sort those stops into three columns: what is the same every time (format and terms), exceptions that start with “in this case,” and what the person who receives the result does next. In Yang and colleagues' results, models guessed format well and conditional requirements poorly, so fill in the exceptions column first. Third, before and after you change the model or its settings, run the same input and compare what comes out for the requirements you never wrote down, since unstated requirements got worse more often after updates."
    },
    {
      "type": "p",
      "text": "Picture a shop with seven employees. The owner wrote the instruction “Pull the product name, quantity, and shipping address from each order email and make a table.” The owner leaves out three things because they seem obvious: merge a product that appears twice in one email, write “needs checking” when the address is blank, and mark gift-wrap requests separately. A new employee who receives only the instruction might ask, “If the email says two each in three boxes, how many do I write?” That question goes into the exceptions column. This scene is an assumption, not a case from any client."
    },
    {
      "type": "p",
      "text": "I have not checked whether these steps reduce missing requirements. A test could give the same instruction to people who know the job and people who do not, then compare how many places each group stops. This essay has no such result."
    },
    {
      "type": "p",
      "text": "Writing a job sheet before the instruction is covered in “Before you ask AI to do the job, write the one-page job sheet,” and the standard for judging the result in “Acceptance Tests for an AI Skill.”",
      "links": [
        {
          "label": "Before you ask AI to do the job, write the one-page job sheet",
          "href": "/en/works/ai-skill-job-sheet"
        },
        {
          "label": "Acceptance Tests for an AI Skill",
          "href": "/en/works/ai-skill-acceptance-tests"
        }
      ]
    },
    {
      "type": "p",
      "text": "If you want an instruction you already use reviewed, you can reach DMS.Labs through the contact page.",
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
      "label": "Camerer, Loewenstein & Weber · The Curse of Knowledge in Economic Settings: An Experimental Analysis · Journal of Political Economy 97(5), 1232-1254, 1989",
      "href": "https://www.journals.uchicago.edu/doi/10.1086/261651"
    },
    {
      "label": "Birch & Bloom · The Curse of Knowledge in Reasoning About False Beliefs · Psychological Science 18(5), 382-386, 2007",
      "href": "https://journals.sagepub.com/doi/10.1111/j.1467-9280.2007.01909.x"
    },
    {
      "label": "Ryskin & Brown-Schmidt · Do Adults Show a Curse of Knowledge in False-Belief Reasoning? A Robust Estimate of the True Effect Size · PLoS ONE 9(3), e92406, 2014",
      "href": "https://doi.org/10.1371/journal.pone.0092406"
    },
    {
      "label": "Hinds · The Curse of Expertise: The Effects of Expertise and Debiasing Methods on Prediction of Novice Performance · Journal of Experimental Psychology: Applied 5(2), 205-221, 1999",
      "href": "https://doi.org/10.1037/1076-898X.5.2.205"
    },
    {
      "label": "Castellion · Review of Made to Stick: Why Some Ideas Survive and Others Die (Heath & Heath) · Journal of Product Innovation Management, 2008 (Newton 1990 tapping study as described in the review)",
      "href": "https://onlinelibrary.wiley.com/doi/10.1111/j.1540-5885.2007.00285.x"
    },
    {
      "label": "Yang, Shi, Ma, Liu, Kästner & Wu · What Prompts Don't Say: Understanding and Managing Underspecification in LLM Prompts · arXiv:2505.13360 (v3, 2026); ACL Findings 2026",
      "href": "https://arxiv.org/abs/2505.13360"
    }
  ],
  "next": {
    "label": "Next: DMS Work Automation (in Korean)",
    "href": "/automation"
  }
};
