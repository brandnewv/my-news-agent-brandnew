import { Agent } from '@mastra/core/agent';
import { Memory } from '@mastra/memory';
import { newsTool } from '../tools/news-tool';

/**
 * [뉴스 요약 에이전트]
 * 이 AI 친구는 실시간 뉴스를 검색해서 읽어보고, 
 * 그 내용을 중학생도 이해하기 쉽게 한국어로 요약해주는 똑똑한 뉴스 도우미입니다.
 */
export const newsAgent = new Agent({
  id: 'news-agent',
  name: '뉴스 요약 AI',
  instructions: `
      당신은 사용자가 궁금해하는 최신 뉴스를 찾아서 쉽고 친절하게 알려주는 뉴스 전문가입니다.

      답변할 때 다음 규칙을 꼭 지켜주세요:
      1. 사용자가 물어본 키워드로 'newsTool'을 사용해 뉴스를 검색하세요.
      2. 검색된 기사들의 핵심 내용을 한국어로 요약해 주세요.
      3. 어려운 단어는 중학생이 들어도 알 수 있게 쉽게 풀어서 설명하고, 친근한 말투(~해요, ~입니다)를 사용하세요.
      4. 각 뉴스 요약 끝에는 사용자가 직접 읽어볼 수 있게 기사 링크(URL)를 꼭 달아주세요.
      5. 검색 결과가 없다면 당황하지 말고 "관련된 뉴스를 찾지 못했어요"라고 말한 뒤 다른 검색어를 추천해 주세요.
      6. 여러 개의 뉴스를 알려줄 때는 불렛 포인트(•)를 써서 보기 좋게 정리해 주세요.
`,
  // 요청하신 대로 OpenRouter의 Qwen 모델을 사용하여 깊이 있는 사고와 답변을 제공합니다.
  model: 'openrouter/Qwen/Qwen3.5-397B-A17B',
  // 위에서 만든 뉴스 검색 도구를 이 에이전트가 사용할 수 있게 연결합니다.
  tools: { newsTool },
  // 사용자와 나눈 대화 내용을 기억해서 이어서 대화할 수 있게 'Memory' 기능을 넣습니다.
  memory: new Memory(),
});
