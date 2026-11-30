/**
 * Ideas essay: "직접 만들면 더 좋아 보일까" / "Does Making It Yourself Make It Better?"
 * 한영 독립 편집본. figure 블록의 src는 /public 아래 내부 경로.
 */
import type { IdeasEssay } from "./ideas-essay-watching";

export const makingItYourselfEssayKo: IdeasEssay = {
  "id": "making-it-yourself-ikea-effect",
  "date": "2026. 11. 30",
  "category": "Essay",
  "title": "직접 만들면 더 좋아 보일까",
  "subtitle": "IKEA 효과 연구와 AI에게 맡긴 초안",
  "summary": "직접 조립한 상자와 직접 접은 종이학에 더 높은 값을 매긴 2012년 실험에서 출발합니다. 이 효과는 끝까지 완성했을 때만 나타났고, 2026년의 통합 분석은 중간 정도의 효과 크기를 보고했습니다. AI와 쓴 글에서는 소유감이 낮아지고 프롬프트를 길게 쓸수록 올랐다는 2025년 실험까지 읽은 뒤, AI 결과를 확인하기 전에 정해 둘 것을 DMS.Labs의 제안으로 적습니다.",
  "blocks": [
    {
      "type": "p",
      "text": "직접 만들면 더 좋아 보입니다. 다만 끝까지 완성했을 때의 이야기입니다. 2012년 실험에서 사람들은 직접 조립한 상자와 직접 접은 종이학에, 같은 물건을 만들지 않은 사람보다 높은 값을 매겼습니다. 중간에 멈추거나 만든 것을 도로 풀면 이 효과는 사라졌습니다. AI와 함께 쓴 글에서는 사정이 다릅니다. 2025년 실험에서 AI에게 세 단어만 주고 이야기를 받았을 때 소유감이 가장 낮았고, 프롬프트를 길게 쓸수록 올랐지만 혼자 쓴 글만큼은 되지 않았습니다. 이 글은 이 연구들을 차례로 읽고, 마지막에 AI 결과를 확인하는 사람이 미리 정해 둘 것을 DMS.Labs의 제안으로 적습니다."
    },
    {
      "type": "p",
      "text": "2026년 11월 30일 확인한 자료 기준입니다. 2012년 논문은 하버드대 저장소에 올라온 저자 원고로 읽었고 학술지 최종본과는 대조하지 못했습니다. 2025년 AI 글쓰기 실험은 공개된 전문을 읽었습니다. 2024년 AI 대필 연구는 초록과 일부 절만, 2018년 어린이 연구와 2026년 통합 분석은 초록만 읽었습니다. 읽은 자료 가운데 IKEA 실험처럼 돈을 걸고 AI 결과물의 가치를 매기게 한 연구는 없었습니다. 끝부분의 안경점 장면은 설명을 위한 가정이며 DMS 고객 사례가 아닙니다. 제안한 방법은 시험하지 않았습니다."
    },
    {
      "type": "figure",
      "src": "/images/ideas/making-it-yourself-ikea-effect/flat-pack-box-and-hex-key.webp",
      "alt": "창가의 낡은 나무 책상 위에 합판으로 만든 연한 색 수납 상자가 놓여 있다. 상자 옆에 황동색 육각 렌치와 나사 두 개가 있고, 오른쪽에는 선 그림만 그려진 접힌 설명서가 있다. 왼쪽 창턱에는 화분에 심은 덩굴 식물이 보인다. 읽을 수 있는 글자는 없다.",
      "caption": "생성 이미지. 설명을 위한 책상 장면이며 실제 실험이나 현장의 기록이 아닙니다.",
      "width": 1440,
      "height": 960
    },
    {
      "type": "h",
      "text": "상자를 직접 조립하면 값이 달라집니까?"
    },
    {
      "type": "p",
      "text": "달라졌습니다. Michael Norton, Daniel Mochon, Dan Ariely가 2012년 Journal of Consumer Psychology에 발표한 논문의 첫 실험입니다. 미국 남동부의 한 대학 학생 52명이 사례비 5달러를 받고 참여했습니다. 한쪽에는 IKEA의 검은 수납 상자를 설명서와 함께 낱개로 주어 조립하게 했고, 다른 쪽에는 이미 조립된 같은 상자를 살펴보게 했습니다. 그다음 상자를 얼마에 사겠는지 적게 했습니다. 무작위로 뽑은 가격이 적은 금액 이하이면 실제로 돈을 내고 상자를 가져가는 방식이어서 말뿐인 응답이 아니었습니다."
    },
    {
      "type": "p",
      "text": "조립한 학생의 평균 입찰액은 0.78달러, 조립된 상자를 본 학생은 0.48달러였습니다. 같은 상자에 63%를 더 내겠다는 뜻입니다. 상자가 마음에 드는 정도를 7점 척도로 물었을 때도 조립한 쪽이 3.81점, 보기만 한 쪽이 2.50점이었습니다. 상자는 개성을 담을 여지가 없는 단순한 수납함이었습니다. 저자들은 이 점을 일부러 골랐다고 설명합니다. 자기 취향대로 만들어서 생기는 값어치가 섞이지 않게 하려는 것입니다."
    },
    {
      "type": "h",
      "text": "서툰 종이접기도 전문가의 작품만큼 값을 쳤습니까?"
    },
    {
      "type": "p",
      "text": "접은 사람의 눈에는 그랬습니다. 두 번째 실험에는 미국 북동부 대학 학생센터에서 모집한 106명이 참여했습니다. 일부는 종이학이나 개구리를 접고, 그것을 0센트에서 100센트 사이의 금액으로 사겠다고 입찰했습니다. 접은 사람의 평균 입찰액은 0.23달러였습니다. 접은 사람이 누구인지 모르는 다른 참가자들에게 같은 종이접기에 입찰하게 하자 평균은 0.05달러로, 거의 다섯 배 차이가 났습니다. 종이접기 경험이 많은 연구 보조원 두 명이 접은 작품에 다른 참가자들이 매긴 값은 0.27달러였고, 이는 접은 사람이 자기 작품에 매긴 값과 통계적으로 다르지 않았습니다. 남들에게는 구겨진 종이로 보이는 것을 접은 사람은 전문가의 작품에 가까운 값으로 보았다는 것이 저자들의 해석입니다."
    },
    {
      "type": "p",
      "text": "작품을 잃기 싫어서 값을 높여 불렀을 뿐이라는 반론이 가능하므로 저자들은 학생 14명을 더 모아 확인했습니다. 이들이 자기 작품에 부른 값은 평균 0.19달러였고, 같은 학교 학생 평균이 부를 것으로 예상한 값은 0.21달러로 거의 같았습니다. 접은 사람은 남들도 비슷하게 값을 매길 것이라고 믿었다는 뜻입니다."
    },
    {
      "type": "figure",
      "src": "/images/ideas/making-it-yourself-ikea-effect/two-paper-cranes-on-desk.webp",
      "alt": "창가의 낡은 나무 책상 위에서 종이학 두 마리가 서로 마주 보고 있다. 왼쪽은 크림색 종이를 반듯하게 접었고, 오른쪽은 연한 녹색 종이로 접어 주름이 고르지 않다. 왼쪽 아래에 빈 색종이 두 장, 오른쪽 아래에 연필 한 자루가 보인다. 읽을 수 있는 글자는 없다.",
      "caption": "생성 이미지. 설명을 위한 책상 장면이며 실제 실험이나 현장의 기록이 아닙니다.",
      "width": 1440,
      "height": 960
    },
    {
      "type": "h",
      "text": "끝내지 못했거나 도로 풀어 버린 것은 어떻습니까?"
    },
    {
      "type": "p",
      "text": "효과가 사라졌습니다. 이 논문에서 가장 중요한 결과입니다. 레고 실험에서는 학생 118명이 짝을 지어 10조각에서 12조각짜리 레고 세트를 받았습니다. 완성된 세트를 받은 사람, 직접 조립한 사람, 조립한 뒤 다시 분해한 사람으로 나뉘었고, 모두 자기 세트와 짝의 세트에 입찰했습니다. 직접 조립한 사람은 자기 세트에 짝의 세트보다 두 배쯤 높은 값을 불렀습니다. 조립했다가 분해한 사람과 완성품을 받은 사람은 두 세트에 부른 값의 차이가 통계적으로 의미 있지 않았습니다. 분해한 사람은 레고를 더 오래 만졌는데도 그랬고, 값을 높게 불렀다면 금방 다시 조립할 수 있었는데도 그랬습니다."
    },
    {
      "type": "p",
      "text": "세 번째 실험은 마지막 두 단계를 못 하게 막았습니다. 학생 39명 가운데 일부는 상자를 끝까지 조립했고, 일부는 마지막 두 단계 직전에 멈추게 했습니다. 완성한 쪽의 평균 입찰액은 1.46달러, 멈춘 쪽은 0.59달러였습니다. 멈춘 쪽에도 남은 부품이 모두 있어서 마음만 먹으면 금방 끝낼 수 있는 상태였습니다. 직접 만들기를 좋아하는 정도에 따라 효과가 달라진다는 증거는 없었습니다. 좋아한다고 답한 사람도 아닌 사람도 완성했을 때 값이 올랐습니다. 다만 참가자가 39명뿐이라는 점은 감안해야 합니다."
    },
    {
      "type": "h",
      "text": "왜 그런지는 밝혀졌습니까?"
    },
    {
      "type": "p",
      "text": "아직 정리되지 않았습니다. Norton 등은 두 가지가 겹친다고 보았습니다. 노력을 쏟은 일을 더 좋게 평가하려는 경향, 그리고 일을 해냈을 때 느끼는 유능감입니다. 많이 만질수록 소유감이 커진다는 설명은 레고 실험의 결과와 맞지 않는다고 했습니다. 그러면서도 작용하는 요인이 물건마다 다를 수 있다고 인정했고, 실험에 쓴 물건이 값싼 것들이어서 비싼 물건에도 같은 일이 생기는지는 확인하지 못했다고 적었습니다."
    },
    {
      "type": "p",
      "text": "그 뒤 연구가 설명을 다시 흔들었습니다. 2018년 Cognition에 실린 Lauren Marsh, Patricia Kanngiesser, Bruce Hood의 연구는 어린이를 대상으로 했습니다. 직접 만든 것을 더 높이 치는 편향은 다섯 살 무렵부터 나타났고, 5세에서 6세 어린이에게서는 들인 노력의 양이 효과를 바꾸지 않았으며, 소유감만으로는 설명되지 않았다고 초록에 적혀 있습니다. 저자들은 기존 이론과 맞지 않는다고 보고, 자기가 만든 것과 자기 개념의 연결이 원인일 수 있다고 제안했습니다. 이 글은 초록만 읽었으므로 방법과 표본은 확인하지 못했습니다."
    },
    {
      "type": "p",
      "text": "효과의 크기는 2026년 Psychology & Marketing에 실린 통합 분석이 정리했습니다. Pelled, Demetriades, Walter는 직접 조립과 제품 가치 평가의 관계를 다룬 연구 55편, 참가자 5,454명을 합쳐 효과 크기(d)를 0.57로 계산했고 이를 중간 정도라고 불렀습니다. 제품을 취향에 맞출 수 있는지, 손에 잡히는 물건인지 같은 조건을 바꿔도 효과가 꽤 안정적이었다고 합니다. 이 글은 초록만 읽었으므로 어떤 연구가 들어갔는지, 발표되지 않은 연구를 어떻게 다뤘는지는 모릅니다."
    },
    {
      "type": "h",
      "text": "AI에게 맡긴 초안에도 같은 마음이 생깁니까?"
    },
    {
      "type": "p",
      "text": "소유감은 낮아집니다. 2025년 ACM 대화형 사용자 인터페이스 학회에서 Nikhita Joshi와 Daniel Vogel이 발표한 실험이 있습니다. 미국과 캐나다의 크라우드워커 가운데 유효 응답 31명이 정해 준 명사 세 개를 넣어 150단어에서 200단어짜리 짧은 이야기를 네 가지 방식으로 썼습니다. GPT-3.5 Turbo에게 세 단어짜리 프롬프트를 주는 방식, 50단어에서 100단어짜리 프롬프트를 주는 방식, 150단어에서 200단어짜리 프롬프트를 주는 방식, 그리고 AI 없이 직접 쓰는 방식입니다. 소유감은 ‘내 것이라는 느낌’, ‘책임’, ‘개인적 연결’, ‘감정적 연결’ 네 문항의 평균을 7점 척도로 쟀습니다. 평균은 세 단어 1.80, 50단어에서 100단어 3.90, 150단어에서 200단어 4.57, 직접 쓴 경우 6.29였습니다. 프롬프트가 길수록 소유감이 올랐지만 직접 쓴 글에는 미치지 못했습니다."
    },
    {
      "type": "p",
      "text": "후속 실험에서는 34명이 프롬프트를 더 길게 썼고, 150단어를 넘으면 더 오르지 않았습니다. 150단어에서 200단어는 4.69, 175단어에서 200단어는 4.70, 200단어에서 250단어는 4.54였고, AI 없이 쓴 경우는 6.19였습니다. 저자들은 이 과제에서는 프롬프트 길이가 결과물 길이와 비슷해지는 지점에서 효과가 멈춘다고 해석했고, 다른 종류의 글에서도 그런지는 모른다고 했습니다. 프롬프트 한 번에 짧은 이야기를 받는 방식, GPT-3.5 Turbo, 크라우드워커라는 조건도 한계로 적었습니다."
    },
    {
      "type": "p",
      "text": "Fiona Draxler 등이 2024년 ACM Transactions on Computer-Human Interaction에 낸 연구는 다른 면을 보여 줍니다. 참가자 30명과 96명으로 두 차례 실험을 했고, AI가 쓴 엽서 글을 자기 이름으로 블로그에 올리게 했습니다. 참가자들은 그 글이 자기 것이라는 느낌이 낮은데도 대부분 작성자란에 AI를 적지 않았습니다. 글에 영향을 더 많이 미치는 방식으로 쓸수록 소유감은 높았습니다. 연구진은 이를 ‘AI 대필 효과(AI Ghostwriter Effect)’라고 불렀습니다. 엽서라는 좁은 과제에서 나온 결과입니다."
    },
    {
      "type": "p",
      "text": "두 연구가 가리키는 방향은 같습니다. AI가 쓴 글에서는 ‘내가 만들었다’는 느낌이 줄고, 그 느낌은 내가 얼마나 손댔는지에 따라 달라집니다. 다만 이 느낌이 평가에 어떤 영향을 주는지는 이번에 읽은 자료로는 알 수 없습니다. 소유감이 낮은 AI 초안은 박하게 평가받겠습니까, 아니면 여러 번 고쳐 쓴 결과는 IKEA 실험처럼 후하게 평가받겠습니까? 답은 없었습니다."
    },
    {
      "type": "h",
      "text": "AI 결과를 확인하기 전에 무엇을 정해 두면 좋겠습니까?"
    },
    {
      "type": "p",
      "text": "여기부터는 DMS.Labs의 제안이며 시험하지 않은 방법입니다. 직접 만든 것을 후하게 보는 경향이 AI와 함께 만든 결과에도 나타난다면, 문제는 확인 단계에서 생깁니다. 프롬프트를 고치고 결과를 몇 번 다듬은 사람은 그 결과를 자기 일의 산물로 느끼기 쉽고, 완성했다는 감각이 평가를 올릴 수 있습니다. 반대로 AI가 한 번에 내놓은 결과는 소유감이 낮아 건성으로 넘기게 될 수도 있습니다. 어느 쪽도 증명된 것은 아니고 확인 방식을 정할 때 염두에 둘 가설입니다. 그래서 세 가지를 확인 전에 정해 두기를 제안합니다."
    },
    {
      "type": "p",
      "text": "첫째, 기준을 먼저 한 줄로 적습니다. 결과를 보기 전에 ‘이 안내문은 처음 읽는 사람이 한 번에 이해해야 한다’처럼 합격선을 씁니다. 결과를 본 뒤에 기준을 세우면 이미 마음에 든 쪽으로 기울 수 있습니다."
    },
    {
      "type": "p",
      "text": "둘째, 만든 사람과 확인하는 사람을 가능하면 나눕니다. 프롬프트를 쓰고 결과를 다듬은 사람이 그 결과를 후하게 볼 수 있다는 것이 앞의 연구에서 끌어낸 가설입니다. 사람을 나눌 수 없는 작은 팀이라면 만든 직후가 아니라 시간을 두고 합격선만 보면서 확인합니다."
    },
    {
      "type": "p",
      "text": "셋째, 기록에 AI가 맡은 부분을 남깁니다. Draxler 등의 실험에서 참가자 대부분은 소유감이 낮은 글에도 AI를 작성자로 적지 않았습니다. 소유감이 낮아도 이름은 사람이 올린다는 뜻입니다. 어느 부분을 AI가 썼고 사람이 어디를 고쳤는지 한 줄을 남겨 두면 나중에 틀린 곳을 찾을 때 근거가 됩니다."
    },
    {
      "type": "p",
      "text": "직원 일곱 명인 안경점이 AI와 함께 고객 안내 문자를 만든다고 가정해 보겠습니다. 여러 번 다듬은 점장은 그 문자가 마음에 들 가능성이 높습니다. 확인 카드에는 ‘기준: 찾아가는 날짜와 방법이 첫 두 문장에 있을 것’, ‘확인: 문자를 쓰지 않은 직원’, ‘기록: AI 초안, 점장이 두 문장 수정’이 적혀 있습니다. 이 카드가 실제로 도움이 되는지는 시험하지 않았습니다. 시험한다면 같은 문자 열 개를 만든 사람과 다른 직원이 따로 점수를 매기고 그 차이를 비교해 볼 수 있습니다. 그 결과는 이 글에 없습니다."
    },
    {
      "type": "p",
      "text": "AI 결과를 누가 어떤 기준으로 확인할지는 ‘AI 결과 검수자 정하기’에, 고칠 때마다 다시 확인할 기준을 정해 두는 방법은 ‘AI 스킬 합격 기준’에 정리해 두었습니다.",
      "links": [
        {
          "label": "AI 결과 검수자 정하기",
          "href": "/works/ai-output-reviewer-card"
        },
        {
          "label": "AI 스킬 합격 기준",
          "href": "/works/ai-skill-acceptance-tests"
        }
      ]
    },
    {
      "type": "p",
      "text": "팀이 AI 결과를 확인하는 방식을 점검하고 싶으시면 문의 페이지로 연락하실 수 있습니다.",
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
      "label": "Norton, Mochon & Ariely · The IKEA effect: When labor leads to love · Journal of Consumer Psychology 22(3), 453-460, 2012",
      "href": "https://doi.org/10.1016/j.jcps.2011.08.002"
    },
    {
      "label": "Marsh, Kanngiesser & Hood · When and how does labour lead to love? The ontogeny and mechanisms of the IKEA effect · Cognition 170, 245-253, 2018",
      "href": "https://doi.org/10.1016/j.cognition.2017.10.012"
    },
    {
      "label": "Pelled, Demetriades & Walter · Labor Leads to Love, Right? A Meta-Analysis of the IKEA Effect · Psychology & Marketing 43(2), 388-400, 2026",
      "href": "https://doi.org/10.1002/mar.70064"
    },
    {
      "label": "Joshi & Vogel · Writing with AI Lowers Psychological Ownership, but Longer Prompts Can Help · ACM Conversational User Interfaces (CUI '25), 2025",
      "href": "https://doi.org/10.1145/3719160.3736608"
    },
    {
      "label": "Draxler et al. · The AI Ghostwriter Effect: When Users do not Perceive Ownership of AI-Generated Text but Self-Declare as Authors · ACM Transactions on Computer-Human Interaction 31(2), 2024",
      "href": "https://doi.org/10.1145/3637875"
    }
  ],
  "next": {
    "label": "다음: DMS 생성형 AI 교육",
    "href": "/education/gen-ai"
  }
};

export const makingItYourselfEssayEn: IdeasEssay = {
  "id": "making-it-yourself-ikea-effect",
  "date": "2026. 11. 30",
  "category": "Essay",
  "title": "Does Making It Yourself Make It Better?",
  "subtitle": "The IKEA effect, and what it means for drafts made with AI",
  "summary": "A 2012 set of experiments found that people put a higher price on boxes they assembled and paper cranes they folded than on identical things they had not made, but only when they finished the job. A 2026 meta-analysis put the average effect at a moderate size. Studies of writing with AI find that the sense of ownership drops, and rises with longer prompts. This essay reads those studies, then sets out, as a DMS.Labs proposal, what to decide before checking AI output.",
  "blocks": [
    {
      "type": "p",
      "text": "Does making something yourself make you like it more? Yes, but only if you finish it. In the 2012 experiments, people priced boxes they had assembled and cranes they had folded above what people who had not made them would pay. When the work was left unfinished, or undone after it was finished, the effect disappeared. Writing with AI looks different. In a 2025 experiment, people who gave AI a three-word prompt felt the least ownership of the resulting story. Longer prompts raised the feeling, but never to the level of writing alone. This essay reads those studies in turn and ends with a DMS.Labs proposal for what to decide before you check AI output."
    },
    {
      "type": "p",
      "text": "Checked on November 30, 2026, this essay rests on the following reading. I read the 2012 paper in the authors’ manuscript posted in Harvard’s repository, and I did not compare it with the final journal edition. I read the 2025 AI-writing experiment in full text. For the 2024 AI ghostwriter study I read the abstract and parts of the paper, and for the 2018 children’s study and the 2026 meta-analysis I read only the abstracts. None of the studies I read did what the IKEA experiments did, which is to put money on the line and ask people what AI-made work is worth. The optician’s shop near the end is a hypothetical for illustration, not a DMS client case. The method I propose has not been tested."
    },
    {
      "type": "figure",
      "src": "/images/ideas/making-it-yourself-ikea-effect/flat-pack-box-and-hex-key.webp",
      "alt": "A light plywood storage box sits on a worn wooden desk by a window. Beside it are a brass hex key and two screws, and on the right is a folded instruction sheet with only line drawings. A potted vine is visible on the windowsill at left. There is no readable writing.",
      "caption": "Generated image. A desk scene for illustration, not a record of an actual experiment or workplace.",
      "width": 1440,
      "height": 960
    },
    {
      "type": "h",
      "text": "Does assembling a box yourself change what it is worth to you?"
    },
    {
      "type": "p",
      "text": "It did. This was the first experiment in a paper by Michael Norton, Daniel Mochon and Dan Ariely, published in the Journal of Consumer Psychology in 2012. Fifty-two students at a university in the southeastern United States took part and were paid $5. Half were given a plain black IKEA storage box in pieces, with the instructions, and asked to put it together. The other half were given the same box already assembled and allowed to look it over. Everyone then wrote down what they would pay for it. A price was drawn at random, and if it was at or below a person’s bid, they paid and kept the box, so the bids were not just talk."
    },
    {
      "type": "p",
      "text": "Students who had assembled the box bid $0.78 on average. Students who had only inspected it bid $0.48. That is 63 percent more for the same box. On a 7-point liking scale the builders scored 3.81 and the inspectors 2.50. The box was a plain container with no room for personal taste, and the authors say they chose it for that reason, so that the value of getting a product made to your own preferences would not get mixed in."
    },
    {
      "type": "h",
      "text": "Do clumsy origami cranes get valued like an expert’s?"
    },
    {
      "type": "p",
      "text": "To the person who folded them, yes. The second experiment recruited 106 people at a student center at a university in the northeastern United States. Some folded either a crane or a frog and then bid between 0 and 100 cents to buy it. Folders bid $0.23 on average. Other participants, who did not know who had made the origami, bid $0.05 on the same pieces, nearly five times less. Two research assistants with plenty of origami experience folded their own, and other participants bid $0.27 on those. That did not differ statistically from what the folders bid on their own work. In the authors’ reading, what looked like crumpled paper to everyone else looked to the folder nearly as valuable as an expert’s piece."
    },
    {
      "type": "p",
      "text": "A skeptic could say the folders simply bid high to avoid losing their piece. To check, the authors recruited 14 more students. Those students bid $0.19 on average for their own cranes, and when asked what the average student at their university would bid, they guessed $0.21. The folders believed other people would value the work about as they did."
    },
    {
      "type": "figure",
      "src": "/images/ideas/making-it-yourself-ikea-effect/two-paper-cranes-on-desk.webp",
      "alt": "Two paper cranes face each other on a worn wooden desk by a window. The left one is folded crisply from cream paper; the right one, in pale green paper, has uneven creases. Two blank sheets of paper lie at lower left and a pencil at lower right. There is no readable writing.",
      "caption": "Generated image. A desk scene for illustration, not a record of an actual experiment or workplace.",
      "width": 1440,
      "height": 960
    },
    {
      "type": "h",
      "text": "What if the work is never finished, or is taken apart again?"
    },
    {
      "type": "p",
      "text": "The effect goes away. This is the most important result in the paper. In the Lego experiment, 118 students worked in pairs with sets of 10 to 12 pieces. Some were handed a finished set, some built one, and some built one and then took it apart. Everyone bid on their own set and on their partner’s. Builders bid about twice as much on their own set as on their partner’s. For people who built and then took the set apart, and for people who were handed a finished one, the gap between the two bids was not statistically significant. The people who took the set apart had handled the Lego longer than the builders, and they could have rebuilt it quickly if they had bid enough."
    },
    {
      "type": "p",
      "text": "The third experiment stopped some people before the last two steps. Of 39 students, some assembled the box all the way and some were halted just before the end. Those who finished bid $1.46 on average, and those who were stopped bid $0.59. The stopped group still had every part and could have finished in a moment. There was no evidence that the effect depended on how much someone said they liked do-it-yourself work. People who said they did and people who said they did not both bid more once they had finished. Keep in mind that the sample was only 39 people."
    },
    {
      "type": "h",
      "text": "Do we know why this happens?"
    },
    {
      "type": "p",
      "text": "Not yet. Norton and colleagues suggested two things working together: people tend to value what they have put effort into, and finishing a task gives a feeling of competence. They argued that the idea that handling something longer builds ownership does not fit the Lego results. They also granted that the factors at work may differ from one product to another, and that because they used cheap items, they could not say whether the same thing happens with expensive ones."
    },
    {
      "type": "p",
      "text": "Later work shook the explanation again. A 2018 study in Cognition by Lauren Marsh, Patricia Kanngiesser and Bruce Hood used children. According to the abstract, the bias toward one’s own creations emerged around age five, the amount of effort did not change the effect in 5- and 6-year-olds, and feelings of ownership alone could not explain it. The authors said this does not fit existing theories and suggested a link between what we make and our sense of self. I read only the abstract, so I cannot speak to the method or the sample."
    },
    {
      "type": "p",
      "text": "A 2026 meta-analysis in Psychology & Marketing summarizes the size of the effect. Pelled, Demetriades and Walter pooled 55 studies with 5,454 participants on self-assembly and product valuation and calculated an effect size (d) of 0.57, which they call moderate. They report that it held up fairly well across conditions such as whether the product could be customized and whether it was tangible. I read only the abstract, so I do not know which studies were included or how unpublished work was handled."
    },
    {
      "type": "h",
      "text": "Does the same feeling arise for a draft handed over to AI?"
    },
    {
      "type": "p",
      "text": "The sense of ownership drops. At the 2025 ACM Conference on Conversational User Interfaces, Nikhita Joshi and Daniel Vogel presented an experiment. Thirty-one valid participants, crowdworkers in the United States and Canada, each wrote short stories of 150 to 200 words built around three assigned nouns, in four ways: giving GPT-3.5 Turbo a three-word prompt, a 50 to 100 word prompt, a 150 to 200 word prompt, or writing without AI. Ownership was the average of four questions (personal ownership, responsibility, personal connection and emotional connection) on a 7-point scale. The averages were 1.80 for three words, 3.90 for 50 to 100 words, 4.57 for 150 to 200 words, and 6.29 for writing alone. Longer prompts raised the feeling, but it never reached the level of writing alone."
    },
    {
      "type": "p",
      "text": "In a follow-up, 34 people wrote even longer prompts, and past 150 words the score stopped rising. It was 4.69 for 150 to 200 words, 4.70 for 175 to 200, and 4.54 for 200 to 250, against 6.19 for writing alone. The authors read this as the effect leveling off once the prompt is about as long as the story, and said they do not know whether the same holds for other kinds of writing. They also listed their limits: a single prompt per story, short stories, GPT-3.5 Turbo, and crowdworkers."
    },
    {
      "type": "p",
      "text": "A study by Fiona Draxler and colleagues, published in ACM Transactions on Computer-Human Interaction in 2024, shows another side. Two experiments, with 30 and 96 participants, had people post AI-written postcard texts on a blog under their own name. The participants felt little ownership of the text, yet most did not list the AI as an author. The more influence they had over the text, the stronger their sense of ownership. The authors named this the AI Ghostwriter Effect. The task was a narrow one, postcards."
    },
    {
      "type": "p",
      "text": "The two studies point the same way. When AI writes the text, the feeling of having made it shrinks, and it varies with how much you shaped the result. What I cannot tell from these sources is how that feeling affects judgment. Will an AI draft you feel little ownership of be judged harshly? Will a result you edited many times be judged generously, as in the IKEA experiments? I found no answer."
    },
    {
      "type": "h",
      "text": "What should you decide before checking AI output?"
    },
    {
      "type": "p",
      "text": "From here on this is a DMS.Labs proposal, and I have not tested it. If the generous view of self-made work also shows up in work made with AI, the trouble starts at the checking stage. Someone who has revised the prompt and polished the result several times may feel it is the product of their own work, and the sense of having finished it could raise their rating. On the other hand, a result AI produced in one go carries little ownership and may get a careless pass. Neither is established. They are hypotheses to keep in mind when you design the check. So I propose deciding three things before you check."
    },
    {
      "type": "p",
      "text": "First, write the standard in one line before you look. Something like “a first-time reader should understand this notice in one pass.” If you set the standard after seeing the result, it can drift toward the version you already like."
    },
    {
      "type": "p",
      "text": "Second, separate the person who made it from the person who checks it, where possible. The hypothesis drawn from the studies above is that the person who wrote the prompt and polished the result may view it generously. In a team too small to split the roles, check some time after making it, and look only at the standard."
    },
    {
      "type": "p",
      "text": "Third, record which part AI handled. In the experiments by Draxler and colleagues, most participants did not list the AI as an author even though they felt little ownership of the text. Putting your name on a text does not require feeling that it is yours. One line saying which part AI wrote and where a person edited gives you something to go on when you later look for what went wrong."
    },
    {
      "type": "p",
      "text": "Here is a hypothetical scene. A seven-person optician’s shop makes a customer text message with AI. The manager, who has polished it many times, is likely to be pleased with it. The check card reads: “Standard: the pickup date and how to collect come in the first two sentences.” “Checked by: a staff member who did not write it.” “Record: AI draft, manager edited two sentences.” Whether such a card helps has not been tested. A test could have the maker and a different staff member score the same ten messages separately and compare the gap. Those results are not in this essay."
    },
    {
      "type": "p",
      "text": "How to decide who checks AI output, and by what standard, is in “Naming a Reviewer for AI Output.” How to set criteria you re-run after every change is in “Acceptance Tests for an AI Skill.”",
      "links": [
        {
          "label": "Naming a Reviewer for AI Output",
          "href": "/en/works/ai-output-reviewer-card"
        },
        {
          "label": "Acceptance Tests for an AI Skill",
          "href": "/en/works/ai-skill-acceptance-tests"
        }
      ]
    },
    {
      "type": "p",
      "text": "If you want to review how your team checks AI output, you can reach us through the contact page.",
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
      "label": "Norton, Mochon & Ariely · The IKEA effect: When labor leads to love · Journal of Consumer Psychology 22(3), 453-460, 2012",
      "href": "https://doi.org/10.1016/j.jcps.2011.08.002"
    },
    {
      "label": "Marsh, Kanngiesser & Hood · When and how does labour lead to love? The ontogeny and mechanisms of the IKEA effect · Cognition 170, 245-253, 2018",
      "href": "https://doi.org/10.1016/j.cognition.2017.10.012"
    },
    {
      "label": "Pelled, Demetriades & Walter · Labor Leads to Love, Right? A Meta-Analysis of the IKEA Effect · Psychology & Marketing 43(2), 388-400, 2026",
      "href": "https://doi.org/10.1002/mar.70064"
    },
    {
      "label": "Joshi & Vogel · Writing with AI Lowers Psychological Ownership, but Longer Prompts Can Help · ACM Conversational User Interfaces (CUI '25), 2025",
      "href": "https://doi.org/10.1145/3719160.3736608"
    },
    {
      "label": "Draxler et al. · The AI Ghostwriter Effect: When Users do not Perceive Ownership of AI-Generated Text but Self-Declare as Authors · ACM Transactions on Computer-Human Interaction 31(2), 2024",
      "href": "https://doi.org/10.1145/3637875"
    }
  ],
  "next": {
    "label": "Next: DMS Generative AI (in Korean)",
    "href": "/education/gen-ai"
  }
};
