/**
 * Ideas essay: "익숙한 방법이 더 나은 길을 가릴까" / "Can a Familiar Method Hide a Better One?"
 * 한영 독립 편집본. figure 블록의 src는 /public 아래 내부 경로.
 */
import type { IdeasEssay } from "./ideas-essay-watching";

export const familiarMethodEssayKo: IdeasEssay = {
  "id": "familiar-method-hides-better-one",
  "date": "2026. 12. 12",
  "category": "Essay",
  "title": "익숙한 방법이 더 나은 길을 가릴까",
  "subtitle": "아인슈텔룽 효과 연구와 이미 있는 업무 순서를 그대로 자동화하는 일",
  "summary": "먼저 떠오른 익숙한 해법이 더 나은 해법을 가리는 아인슈텔룽 효과를 읽습니다. 체스 선수 34명을 잰 실험에서 익숙하지만 최선은 아닌 수를 고른 사람이 전문가 8명, 초보 8명이었고, 이미지 생성 AI를 쓴 집단은 예시를 따라 하는 정도가 가장 높았습니다. 이미 있는 업무 순서를 그대로 자동화하는 일을 직접 잰 연구는 찾지 못했고, 자동화 전에 적어 볼 것을 DMS.Labs의 제안으로 적습니다.",
  "blocks": [
    {
      "type": "p",
      "text": "네, 가릴 수 있습니다. 이미 아는 좋은 방법이 먼저 떠오르면 그보다 나은 방법이 바로 앞에 있어도 놓치는 현상을 아인슈텔룽(Einstellung, 영어로는 mental set) 효과라고 부릅니다. 체스 전문가에게서도 확인됐고, 시선을 재 보니 선수들은 더 나은 길을 찾고 있다고 믿으면서도 처음 떠올린 해법과 이어진 칸을 계속 보고 있었습니다. 다만 이 연구들은 물주전자 계산과 체스판에서 이뤄졌습니다. 이미 있는 업무 순서를 그대로 자동화할 때도 같은 일이 생기는지는 직접 잰 연구를 찾지 못했습니다. 이 글은 연구를 차례로 읽고, 마지막에 이미 있는 업무 순서를 자동화하기 전에 적어 볼 것을 DMS.Labs의 제안으로 적습니다."
    },
    {
      "type": "p",
      "text": "2026년 12월 12일 확인한 자료 기준입니다. Sheridan과 Reingold(2013)의 논문은 공개된 전문을 읽었고, Wadinambiarachchi 등(2024)의 논문은 공개된 arXiv 판에서 방법, 결과, 한계 부분을 읽었습니다. Bilalić, McLeod, Gobet의 2008년 Cognition 논문은 접속이 막혀 검색 결과에 실린 발췌만 읽었고, 그 발췌가 설명하는 같은 저자들의 Cognitive Psychology 논문(2008)은 읽지 못했습니다. 같은 저자 두 명이 2014년 Scientific American에 쓴 글은 전문을 읽었습니다. 1942년 Luchins의 원문은 읽지 못해 위 글들이 설명한 내용을 옮겼고, Hammer(1990)는 공개된 도입부만 읽었습니다. 아래 연구 가운데 업무 자동화를 직접 다룬 것은 없습니다. 끝부분의 사무실 장면은 설명을 위한 가정이며 DMS 고객 사례가 아닙니다. 제안한 방법은 시험하지 않았습니다."
    },
    {
      "type": "figure",
      "src": "/images/ideas/familiar-method-hides-better-one/three-glass-jugs-on-table.webp",
      "alt": "창가 쪽 낡은 나무 탁자 위에 크기가 다른 유리 주전자 세 개가 나란히 서 있다. 가운데 주전자에는 물이 절반쯤 차 있고 나머지 둘은 비어 있다. 왼쪽에는 베이지색 표지의 공책 한 권과 연필 한 자루가 놓여 있고, 오른쪽 창가에 초록 잎이 보인다. 읽을 수 있는 글자는 없다.",
      "caption": "생성 이미지. 설명을 위한 장면이며 실제 실험이나 현장의 기록이 아닙니다.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "h",
      "text": "이미 아는 방법이 먼저 떠오르면 어떤 일이 생깁니까?"
    },
    {
      "type": "p",
      "text": "더 짧은 길이 있어도 익숙한 길을 계속 가게 됩니다. 1942년 Abraham Luchins는 물주전자 문제로 이를 보였습니다. 용량이 21, 127, 3인 주전자로 물 100을 재려면 127짜리를 가득 채워 21을 덜어 내고 3을 두 번 덜어 내면 됩니다. 참가자들은 이렇게 풀리는 문제를 여러 개 풀며 같은 순서에 익숙해졌습니다. 그다음에 23, 49, 3으로 20을 재는 문제가 나왔습니다. 23짜리에서 3만 덜면 되는데도 많은 참가자가 49에서 23을 덜고 3을 두 번 덜어 내는 익숙한 순서를 따랐습니다. 이어서 익숙한 순서로는 풀리지 않고 짧은 방법으로만 풀리는 문제를 받자 풀 수 없다고 말한 참가자가 많았습니다. 앞의 연습 문제 없이 같은 문제를 받은 대조 집단은 쉽게 풀었다고 합니다. Luchins의 원문은 읽지 못해 인원과 비율은 적지 않습니다."
    },
    {
      "type": "h",
      "text": "전문가도 같은 일을 겪는다는 것이 실험으로 확인됐습니까?"
    },
    {
      "type": "p",
      "text": "체스에서 확인됐습니다. Bilalić, McLeod, Gobet(2008, Cognitive Psychology)는 후보 마스터, 마스터, 국제 마스터 수준의 선수들에게 흰 말이 가장 적은 수로 체크메이트하는 방법을 찾게 했습니다. 판에는 널리 알려진 다섯 수짜리 해법(질식 메이트, smothered mate)과 덜 알려진 세 수짜리 해법이 함께 있었습니다. 익숙한 해법만 찾고 짧은 해법은 놓친 선수들에게 익숙한 해법이 막힌 비슷한 판을 보여 주자 모두 세 수짜리를 찾았습니다. 짧은 해법 자체는 어렵지 않았다는 뜻입니다. 읽은 발췌에 따르면 익숙한 해법이 먼저 떠오른 전문가의 성적은 기량이 표준편차로 약 3만큼 낮은 선수의 수준까지 내려갔습니다. 최고 등급인 그랜드마스터는 이 판에서는 짧은 해법을 모두 찾았고, 찾기 더 어려운 판에서는 같은 효과를 보였다고 합니다."
    },
    {
      "type": "h",
      "text": "그때 선수들의 눈은 어디를 보고 있었습니까?"
    },
    {
      "type": "p",
      "text": "처음 떠올린 해법과 이어진 칸이었습니다. 저자 두 명이 2014년 Scientific American에 쓴 글에 따르면, 전문가 다섯 명의 시선을 적외선 카메라로 쟀을 때 평균 37초가 지나자 모두 질식 메이트가 가장 빠른 길이라고 말했습니다. 선수들은 더 짧은 길을 찾고 있다고 믿었지만 시선은 이미 찾은 해법에 걸린 칸을 떠나지 않았습니다. 짧은 해법만 가능한 판을 주면 어려움 없이 찾았습니다. 같은 짧은 해법이 앞의 판에서도 가능했다고 알려 주자 한 선수는 이렇게 말했다고 합니다. ‘불가능합니다. 다른 문제일 겁니다. 그렇게 단순한 해법이었다면 제가 알아챘을 겁니다.’ (영어 원문을 옮긴 번역입니다.)"
    },
    {
      "type": "p",
      "text": "Sheridan과 Reingold(2013)는 선수 34명(전문가 17명, 초보 17명)으로 같은 장면을 다시 쟀습니다. 익숙한 수가 좋은 수이긴 해도 최선은 아닌 판에서 그 수를 고른 사람은 전문가 8명, 초보 8명이었습니다. 전문가 9명은 최선의 수를 골랐고, 이들의 시선은 시간이 갈수록 익숙한 수가 있던 구역을 벗어났습니다. 익숙한 수를 고른 선수들은 시간이 가도 그 구역에서 벗어나지 못했고, 이 점은 전문가와 초보가 같았습니다. 판이 나타난 뒤 첫 시선이 그 구역에 닿기까지는 네 문제 평균으로 전문가 407밀리초, 초보 719밀리초가 걸렸습니다. 저자들은 이를 두 집단 모두 익숙한 수부터 살폈다는 뜻으로 읽습니다."
    },
    {
      "type": "figure",
      "src": "/images/ideas/familiar-method-hides-better-one/worn-shortcut-across-lawn.webp",
      "alt": "이른 아침 한적한 공원의 잔디밭을 좁은 흙길이 비스듬히 가로지르고, 길을 따라 풀이 눌려 있다. 그 옆에는 돌 가장자리가 직각으로 꺾이는 자갈길이 이어져 두 길이 같은 모퉁이에서 만난다. 뒤쪽에 나무들이 서 있고 사람과 글자는 없다.",
      "caption": "생성 이미지. 설명을 위한 장면이며 실제 실험이나 현장의 기록이 아닙니다.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "h",
      "text": "익숙한 방법이 분명히 틀렸다고 드러나면 어떻게 됩니까?"
    },
    {
      "type": "p",
      "text": "그때는 효과가 크게 줄었습니다. 같은 연구에서 익숙한 수가 명백한 실수가 되도록 만든 판 세 개에서는 전문가 모두와 초보 대부분이 그 수를 피했고, 시선도 시간이 지나며 그 구역에서 벗어났습니다. 저자들은 가능한 설명 하나를 듭니다. 실수는 곧바로 드러나 익숙한 방법이 통하지 않는다는 신호가 되고, 그럭저럭 좋은 수에는 그런 신호가 없어 다른 길을 찾을 이유가 생기지 않는다는 것입니다. 지금 방법이 최선이 아니라고 알려 주는 사람이 없으면 효과가 더 끈질길 수 있다고도 적습니다. 이 설명은 저자들의 해석이며 이 실험이 직접 검증하지는 않았습니다. 익숙한 수를 고른 16명 가운데 전문가 2명과 초보 4명은 그 수로 체크메이트가 가능한지를 끝내 배제하지 못했다고 답했습니다."
    },
    {
      "type": "h",
      "text": "AI 도구를 쓰면 이 효과가 줄어듭니까?"
    },
    {
      "type": "p",
      "text": "한 실험에서는 오히려 커졌습니다. Wadinambiarachchi 등(2024)은 시각 디자인 경험이 있는 참가자 60명에게 챗봇 캐릭터를 20분 동안 되도록 많이 스케치하게 했습니다. 모두에게 특징 14개가 든 예시 캐릭터 한 장을 먼저 보여 주었습니다. 20명은 아무 도움 없이, 20명은 구글 이미지 검색을 쓰며, 20명은 이미지 생성 도구 Midjourney V4를 쓰며 그렸습니다. 스케치에 예시의 특징이 얼마나 되풀이됐는지 나타내는 점수는 Midjourney 집단이 가장 높았고 이미지 검색 집단이 그다음이었습니다. 논문 초록은 AI를 쓴 집단이 기준 집단보다 아이디어 수가 적고 다양성과 독창성도 낮았다고 요약합니다. 논문의 통계 모형은 이 효과가 부정적이었을 확률을 아이디어 수 76퍼센트, 다양성 86퍼센트, 독창성 97퍼센트로 계산하므로 항목마다 확신의 정도가 다릅니다."
    },
    {
      "type": "p",
      "text": "참가자들이 넣은 프롬프트는 모두 117개였습니다. 과제 설명의 단어를 그대로 가져오거나 예시 캐릭터에서 힌트를 얻은 프롬프트가 많았고, 이런 프롬프트가 만든 이미지의 44퍼센트는 예시와 개념이 비슷했습니다. 저자들이 적은 한계도 있습니다. 참가자는 평균 나이 25.8세의 학생이었고 과제는 20분짜리 스케치였으며, 2023년 5월의 도구는 결과를 바로 내놓지 못해 시간이 더 들었을 수 있습니다. 이미지 검색 집단도 기준 집단보다 아이디어 수가 적었습니다. 이 결과는 스케치 과제에서 나왔습니다."
    },
    {
      "type": "h",
      "text": "낡은 업무 순서를 그대로 자동화하면 같은 일이 생깁니까?"
    },
    {
      "type": "p",
      "text": "아직 모릅니다. 이번 검색에서는 업무 순서를 그대로 자동화하는 선택을 아인슈텔룽 효과로 직접 잰 연구를 찾지 못했습니다. 비슷한 주장은 1990년에 있었습니다. Michael Hammer는 하버드 비즈니스 리뷰에서 기업들이 정보기술을 써서 낡은 업무 방식을 기계화하고, 기존 절차는 그대로 둔 채 컴퓨터로 속도만 높인다고 주장했습니다. ‘소가 다니던 길을 포장하는 일은 이제 그만두어야 한다’(영어 원문을 옮긴 번역)는 표현이 이 글에 나옵니다. 다만 이것은 컨설턴트의 주장이고 실험으로 확인한 결과는 아닙니다. 2003년 컴퓨터월드의 한 글은 해머의 주장이 과장됐고 사실로 뒷받침되지 않았다고 비판했습니다. 이 글은 두 갈래의 연구가 같은 방향을 가리킨다고 짐작하지만, 확인된 것은 아닙니다."
    },
    {
      "type": "h",
      "text": "이미 있는 업무 순서를 자동화하기 전에 무엇을 적어 보면 좋겠습니까?"
    },
    {
      "type": "p",
      "text": "여기부터는 DMS.Labs의 제안이며 시험하지 않은 방법입니다. 위 연구에서 읽은 세 가지를 업무로 옮겨 보았습니다."
    },
    {
      "type": "p",
      "text": "첫째, 지금 순서를 적기 전에 결과물을 한 문장으로 적습니다. 누가 무엇을 언제까지 받아야 하는지만 쓰고, 오늘 쓰는 도구 이름과 단계 이름은 넣지 않습니다. 위 실험에서는 과제 설명이나 예시의 단어를 그대로 쓴 프롬프트가 많았고, 그 이미지의 44퍼센트가 예시와 비슷했습니다. 현재 절차를 그대로 붙여 넣은 지시문도 같은 길을 되풀이하기 쉬울 것이라고 짐작합니다."
    },
    {
      "type": "p",
      "text": "둘째, 같은 결과에 닿는 다른 길을 하나 이상 적습니다. 단계 하나를 없애는 안, 두 단계를 합치는 안, 사람이 결과를 받는 시점을 바꾸는 안도 됩니다. 체스 실험에서 그럭저럭 좋은 수에는 틀렸다는 신호가 나오지 않았으므로, 지금 순서가 그럭저럭 돌아가는 업무에서는 이 칸을 일부러 만들어 두어야 합니다."
    },
    {
      "type": "p",
      "text": "셋째, 그 일을 해 본 적 없는 사람에게 결과물 문장만 주고 어떻게 하겠느냐고 묻습니다. Cognition 논문의 두 번째 실험에서 익숙한 해법을 본 적 없는 선수들은, 읽은 발췌에 따르면 이미 본 선수들의 절반쯤 되는 시간에 짧은 해법을 찾았습니다. 업무에는 새로 온 사람이 모르는 사정이 있으므로 그 사람의 답은 정답이 아니라 후보로 적습니다."
    },
    {
      "type": "p",
      "text": "직원 아홉 명인 도매 사무실을 가정해 보겠습니다. 월요일마다 담당자가 엑셀에서 아직 확정되지 않은 주문을 거래처별로 거르고, 거래처마다 확인 메일을 보내고, 답장이 오면 표에 표시합니다. 이 순서를 그대로 자동화해 달라고 하면 메일 발송과 답장 표시가 자동화 대상이 됩니다. 결과물을 먼저 적으면 ‘월요일 오전 열 시까지 담당자가 어느 거래처의 주문이 아직 확정되지 않았는지 안다’가 됩니다. 이 문장에는 메일이 없습니다. 거래처가 공유 표에서 직접 확정을 표시하는 안이 둘째 칸에 올라올 수 있습니다. 그 안이 더 낫다는 보장은 없습니다. 거래처가 표를 쓰지 않을 수도 있고, 확인 메일이 거래 관행일 수도 있습니다. 이 장면은 가정이며 어떤 고객의 사례도 아닙니다."
    },
    {
      "type": "p",
      "text": "이 순서가 더 나은 설계로 이어지는지는 확인하지 않았습니다. 시험한다면 같은 업무를 두 팀에 주되 한 팀에는 현재 순서를, 다른 팀에는 결과물 문장만 주고 나온 설계안이 얼마나 다양한지 비교해 볼 수 있습니다. 그 결과는 이 글에 없습니다."
    },
    {
      "type": "p",
      "text": "무엇을 자동화할지 고르는 기준은 ‘자동화할 첫 업무 고르기’에, AI에게 일을 시키기 전에 적는 업무 설명서는 ‘AI에게 일을 시키기 전에, 업무 설명서 한 장부터 씁니다’에 정리해 두었습니다.",
      "links": [
        {
          "label": "자동화할 첫 업무 고르기",
          "href": "/works/choosing-first-automation-task"
        },
        {
          "label": "AI에게 일을 시키기 전에, 업무 설명서 한 장부터 씁니다",
          "href": "/works/ai-skill-job-sheet"
        }
      ]
    },
    {
      "type": "p",
      "text": "이미 돌아가는 업무를 자동화하기 전에 점검하고 싶으시면 문의 페이지로 연락하실 수 있습니다.",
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
      "label": "Sheridan & Reingold · The Mechanisms and Boundary Conditions of the Einstellung Effect in Chess: Evidence from Eye Movements · PLoS ONE 8(10), e75796, 2013",
      "href": "https://doi.org/10.1371/journal.pone.0075796"
    },
    {
      "label": "Bilalić, McLeod & Gobet · Why good thoughts block better ones: The mechanism of the pernicious Einstellung (set) effect · Cognition 108(3), 652-661, 2008",
      "href": "https://doi.org/10.1016/j.cognition.2008.05.005"
    },
    {
      "label": "Bilalić & McLeod · Why Your First Idea Can Blind You to a Better One · Scientific American, 2014",
      "href": "https://www.scientificamerican.com/article/why-your-first-idea-can-blind-you-to-better-idea"
    },
    {
      "label": "Bilalić, McLeod & Gobet · Inflexibility of experts: Reality or myth? Quantifying the Einstellung effect in chess masters · Cognitive Psychology 56, 73-102, 2008",
      "href": "https://doi.org/10.1016/j.cogpsych.2007.02.001"
    },
    {
      "label": "Wadinambiarachchi, Kelly, Pareek, Zhou & Velloso · The Effects of Generative AI on Design Fixation and Divergent Thinking · CHI 2024 (arXiv version)",
      "href": "https://arxiv.org/abs/2403.11164"
    },
    {
      "label": "Hammer · Reengineering Work: Don't Automate, Obliterate · Harvard Business Review, July-August 1990",
      "href": "https://hbr.org/1990/07/reengineering-work-dont-automate-obliterate"
    },
    {
      "label": "Luchins · Mechanization in problem solving: The effect of Einstellung · Psychological Monographs 54(6), 1942",
      "href": "https://doi.org/10.1037/h0093502"
    }
  ],
  "next": {
    "label": "다음: DMS 업무 자동화",
    "href": "/automation"
  }
};

export const familiarMethodEssayEn: IdeasEssay = {
  "id": "familiar-method-hides-better-one",
  "date": "2026. 12. 12",
  "category": "Essay",
  "title": "Can a Familiar Method Hide a Better One?",
  "subtitle": "The Einstellung effect, and automating a work routine exactly as it is",
  "summary": "A familiar solution that comes to mind first can hide a better one, a pattern called the Einstellung effect. In an eye-tracking study of 34 chess players, eight experts and eight novices chose a familiar move that was good but not the best, and in a 2024 experiment the group using an AI image generator copied the example most. I found no study of automating a routine exactly as it stands, so this essay ends with a DMS.Labs proposal for what to write down first.",
  "blocks": [
    {
      "type": "p",
      "text": "Yes, it can. When a good method you already know comes to mind first, a better one in plain view can go unnoticed. This is called the Einstellung (mental set) effect. It has been shown in chess experts, and eye tracking found players looking at the squares tied to their first idea while believing they were searching for something better. These studies used water-jug arithmetic and chess boards. I could not find a study that measured whether the same thing happens when a team automates a work routine exactly as it stands. This essay reads the research in order and ends with a DMS.Labs proposal for what to write down before automating a routine you already have."
    },
    {
      "type": "p",
      "text": "Based on sources checked on December 12, 2026. I read the full text of Sheridan and Reingold (2013). I read the methods, results and limitations sections of the open-access arXiv version of Wadinambiarachchi et al. (2024). Access to the 2008 Cognition paper by Bilalić, McLeod and Gobet was blocked, so I read only the excerpts that search results showed. I did not read their 2008 Cognitive Psychology paper that those excerpts describe. I read in full the 2014 Scientific American article by two of its authors. I did not read Luchins's 1942 original and report what these papers say about it. For Hammer (1990) I read only the opening paragraphs that are publicly available. None of these studies examined business automation. The office scene near the end is an assumed example, not a DMS client case. I did not test the proposed method."
    },
    {
      "type": "figure",
      "src": "/images/ideas/familiar-method-hides-better-one/three-glass-jugs-on-table.webp",
      "alt": "Three glass jugs of different sizes stand in a row on a worn wooden table by a window. The middle jug is about half full of water and the other two are empty. A beige-covered notebook and a pencil lie at the left, and a green leaf shows at the window on the right. There is no readable text.",
      "caption": "Generated image. An illustrative scene, not a record of any experiment or site.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "h",
      "text": "What happens when a familiar method comes to mind first?"
    },
    {
      "type": "p",
      "text": "People keep taking the familiar route even when a shorter one exists. Abraham Luchins showed this in 1942 with water jugs. With jugs that hold 21, 127 and 3 units, you measure 100 by filling the 127 jug, pouring off 21, then pouring off 3 twice. Participants solved several problems that worked the same way and got used to the routine. Then came a problem with jugs of 23, 49 and 3 and a target of 20. Pouring 3 out of the 23 jug is enough. Many participants still used the routine, filling the 49 jug and removing 23 and then 3 twice. When the next problem could be solved only the short way, many said it could not be solved, although a control group that had skipped the earlier problems solved it easily. I did not read Luchins's original, so I give no counts here."
    },
    {
      "type": "h",
      "text": "Does the same thing happen to experts?"
    },
    {
      "type": "p",
      "text": "It does, in chess. In a 2008 study in Cognitive Psychology, Bilalić, McLeod and Gobet asked players at Candidate Master, Master and International Master level to find the shortest way for White to deliver checkmate. The board had a well-known five-move solution, the smothered mate, and a less familiar three-move one. Players who found the familiar solution but missed the short one were then shown a similar board where the familiar solution no longer worked. All of them found the three-move mate, so the short solution was not hard to see. According to the excerpts I read, having the familiar solution come to mind first pulled expert performance down to that of players about three standard deviations lower in skill. Grandmasters found the short solution on this board, but showed the effect on harder ones."
    },
    {
      "type": "h",
      "text": "Where were the players looking?"
    },
    {
      "type": "p",
      "text": "At the squares tied to their first idea. In a 2014 Scientific American article, two of the authors describe tracking five expert players with an infrared camera. After an average of 37 seconds, all of them said the smothered mate was the fastest way. They believed they were searching for something shorter, but their gaze stayed on squares related to the solution they had already found. Given a board where only the short solution worked, they found it without trouble. When told the short mate had also been possible on the earlier board, one player answered, in the authors' account, “No, it is impossible. It is a different problem; it must be. I would have noticed such a simple solution.”"
    },
    {
      "type": "p",
      "text": "Sheridan and Reingold (2013) measured the same thing with 34 players, 17 experts and 17 novices. On a board where a familiar move was good but not optimal, eight experts and eight novices chose it. Nine experts chose the optimal move, and their gaze moved away from the familiar region as the trial went on. Players who chose the familiar move stayed on that region until the end, and experts and novices did not differ in this. Averaged over the four boards, the first glance at the familiar region came after 407 milliseconds for experts and 719 for novices, which the authors read as both groups considering the familiar move first."
    },
    {
      "type": "figure",
      "src": "/images/ideas/familiar-method-hides-better-one/worn-shortcut-across-lawn.webp",
      "alt": "On a quiet park lawn in early morning, a narrow dirt shortcut cuts diagonally across the grass, the grass pressed flat along it. Beside it a gravel path with a stone edge turns at a right angle, and the two routes meet at the same corner. Trees stand in the background. There are no people and no text.",
      "caption": "Generated image. An illustrative scene, not a record of any experiment or site.",
      "width": 1440,
      "height": 960,
      "unoptimized": true
    },
    {
      "type": "h",
      "text": "What changes when the familiar method turns out to be clearly wrong?"
    },
    {
      "type": "p",
      "text": "The effect shrinks a lot. In the same study, three boards were built so that the familiar move was an outright blunder. All the experts and most of the novices avoided it, and their gaze left that region over time. The authors offer one possible explanation: a blunder quickly shows that the familiar approach does not work, which gives a reason to look for another. A move that is merely good enough sends no such signal, and the effect may be especially stubborn when nothing tells the problem solver that the strategy is suboptimal. This is the authors' interpretation, and the experiment did not test it directly. Of the 16 players who chose the good but not optimal move, two experts and four novices said they never ruled out a checkmate there."
    },
    {
      "type": "h",
      "text": "Do AI tools reduce the effect?"
    },
    {
      "type": "p",
      "text": "In one experiment they increased it. Wadinambiarachchi and colleagues (2024) asked 60 participants with visual design experience to sketch as many chatbot characters as they could in 20 minutes. Everyone first saw one example character with 14 distinctive features. Twenty participants worked with no help, 20 could use Google Image Search, and 20 could use the image generator Midjourney V4. The score for how many of the example's features reappeared in the sketches was highest in the Midjourney group, with image search next. The abstract reports that the AI group produced fewer ideas, with less variety and lower originality than the baseline. The paper's own statistical model puts the probability that the effect was negative at 76 percent for the number of ideas, 86 percent for variety and 97 percent for originality, so the confidence differs across the three."
    },
    {
      "type": "p",
      "text": "Participants entered 117 prompts in total. Many copied words from the brief or took hints from the example character, and the images from such prompts were conceptually similar to the example in 44 percent of cases. The authors list limits. Participants were students with a mean age of 25.8, the task was a 20-minute sketching exercise, and the tool in May 2023 did not return images instantly, which may have cost time. The image search group also produced fewer ideas than the baseline. These results come from a sketching task, not from business automation."
    },
    {
      "type": "h",
      "text": "Does automating an old routine as it is repeat the problem?"
    },
    {
      "type": "p",
      "text": "I do not know. I found no study that measured whether automating a routine as it stands is an Einstellung effect. A similar claim appeared in 1990. In Harvard Business Review, Michael Hammer argued that companies use information technology to mechanize old ways of doing business, leaving existing processes intact and using computers simply to speed them up. “It is time to stop paving the cow paths,” he wrote. That was a consultant's argument, not an experiment, and a 2003 Computerworld piece called his claims overblown and unsupported by fact. I suspect the two lines of work point in the same direction, but that is a guess."
    },
    {
      "type": "h",
      "text": "What could you write down before automating a routine you already have?"
    },
    {
      "type": "p",
      "text": "From here on this is a DMS.Labs proposal, and it has not been tested. I carried three things from the studies above into a work setting."
    },
    {
      "type": "p",
      "text": "First, write the result in one sentence before writing the current steps. State who needs what by when, and leave out the names of today's tools and steps. In the experiment, many prompts reused words from the brief or the example, and 44 percent of the images they produced were similar to the example. I guess that an instruction pasting in the current procedure tends to repeat the same route."
    },
    {
      "type": "p",
      "text": "Second, write at least one other way to reach the same result. It can drop a step, merge two steps or change when a person receives the output. A routine that works well enough sends no failure signal, which is what the chess boards suggest, so this column has to be created on purpose."
    },
    {
      "type": "p",
      "text": "Third, give the one-sentence result to someone who has never done the job and ask how they would do it. In the second experiment of the Cognition paper, according to the excerpt I read, players who had never seen the familiar solution found the short one in about half the time of players who had. Work carries context that a newcomer lacks, so write their answer down as a candidate, not as the answer."
    },
    {
      "type": "p",
      "text": "Take an assumed wholesale office of nine people. Every Monday a staff member filters unconfirmed orders by supplier in a spreadsheet, emails each supplier, and marks the reply in the sheet. Asking for this sequence to be automated makes email sending and reply marking the targets. Writing the result first gives “By 10 a.m. Monday, the person in charge knows which suppliers' orders are still unconfirmed.” That sentence has no email in it. A shared sheet where suppliers mark confirmation themselves could show up in the second column. Nothing says it is better. Suppliers may not use a sheet, and a confirmation email may be a trade custom. This scene is an assumption, not a client case."
    },
    {
      "type": "p",
      "text": "I have not checked whether these steps lead to better designs. A test could give the same routine to two teams, the current steps to one and only the result sentence to the other, then compare how varied their designs are. This essay has no such result."
    },
    {
      "type": "p",
      "text": "How to pick a first task is covered in “Choosing the First Task to Automate”, and how to write a job sheet for an AI in “Before you ask AI to do the job, write the one-page job sheet”.",
      "links": [
        {
          "label": "Choosing the First Task to Automate",
          "href": "/en/works/choosing-first-automation-task"
        },
        {
          "label": "Before you ask AI to do the job, write the one-page job sheet",
          "href": "/en/works/ai-skill-job-sheet"
        }
      ]
    },
    {
      "type": "p",
      "text": "If you want to review a routine before automating it, you can reach DMS.Labs through the contact page.",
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
      "label": "Sheridan & Reingold · The Mechanisms and Boundary Conditions of the Einstellung Effect in Chess: Evidence from Eye Movements · PLoS ONE 8(10), e75796, 2013",
      "href": "https://doi.org/10.1371/journal.pone.0075796"
    },
    {
      "label": "Bilalić, McLeod & Gobet · Why good thoughts block better ones: The mechanism of the pernicious Einstellung (set) effect · Cognition 108(3), 652-661, 2008",
      "href": "https://doi.org/10.1016/j.cognition.2008.05.005"
    },
    {
      "label": "Bilalić & McLeod · Why Your First Idea Can Blind You to a Better One · Scientific American, 2014",
      "href": "https://www.scientificamerican.com/article/why-your-first-idea-can-blind-you-to-better-idea"
    },
    {
      "label": "Bilalić, McLeod & Gobet · Inflexibility of experts: Reality or myth? Quantifying the Einstellung effect in chess masters · Cognitive Psychology 56, 73-102, 2008",
      "href": "https://doi.org/10.1016/j.cogpsych.2007.02.001"
    },
    {
      "label": "Wadinambiarachchi, Kelly, Pareek, Zhou & Velloso · The Effects of Generative AI on Design Fixation and Divergent Thinking · CHI 2024 (arXiv version)",
      "href": "https://arxiv.org/abs/2403.11164"
    },
    {
      "label": "Hammer · Reengineering Work: Don't Automate, Obliterate · Harvard Business Review, July-August 1990",
      "href": "https://hbr.org/1990/07/reengineering-work-dont-automate-obliterate"
    },
    {
      "label": "Luchins · Mechanization in problem solving: The effect of Einstellung · Psychological Monographs 54(6), 1942",
      "href": "https://doi.org/10.1037/h0093502"
    }
  ],
  "next": {
    "label": "Next: DMS Work Automation (in Korean)",
    "href": "/automation"
  }
};
