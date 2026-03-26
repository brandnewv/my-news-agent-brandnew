import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

/**
 * GNews API에서 반환하는 기사 데이터의 구조입니다.
 */
interface GNewsArticle {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  source: {
    name: string;
    url: string;
  };
}

/**
 * GNews API의 전체 응답 구조입니다.
 */
interface GNewsResponse {
  articles: GNewsArticle[];
}

/**
 * [뉴스 검색 도구]
 * GNews API를 사용하여 실시간 뉴스를 검색합니다.
 * 중학생도 이해할 수 있는 쉬운 뉴스 검색 기능을 제공합니다.
 * 
 * @example
 * // "인공지능" 키워드로 뉴스 검색하기
 * const news = await newsTool.execute({ query: '인공지능' });
 */
export const newsTool = createTool({
  id: 'get-news',
  description: '특정 주제에 대한 최신 뉴스를 검색합니다.',
  inputSchema: z.object({
    query: z.string().describe('검색할 뉴스 키워드 (예: "인공지능", "오늘의 날씨")'),
    language: z.string().default('ko').describe('뉴스의 언어 설정 (기본값: 한국어 "ko")'),
    maxResults: z.number().default(5).describe('가져올 기사의 최대 개수 (기본값: 5개)'),
  }),
  outputSchema: z.object({
    articles: z.array(
      z.object({
        title: z.string().describe('기사 제목'),
        description: z.string().describe('기사 요약 내용'),
        url: z.string().describe('기사 원문 링크'),
        publishedAt: z.string().describe('기사 발행 일시'),
        source: z.string().describe('뉴스 출처 (언론사 이름)'),
      })
    ),
  }),
  execute: async ({ query, language, maxResults }) => {
    // .env 파일에 GNEWS_API_KEY를 설정해야 뉴스 데이터를 가져올 수 있습니다.
    const apiKey = process.env.GNEWS_API_KEY;

    if (!apiKey) {
      throw new Error('GNEWS_API_KEY가 설정되지 않았습니다. .env 파일을 확인해주세요.');
    }

    // GNews API 주소에 검색어, 언어, 개수, API 키를 담아 요청을 보냅니다.
    const url = `https://gnews.io/api/v4/search?q=${encodeURIComponent(
      query
    )}&lang=${language}&max=${maxResults}&apikey=${apiKey}`;

    const response = await fetch(url);
    const data = (await response.json()) as GNewsResponse;

    // 만약 검색 결과가 없다면 빈 목록을 반환합니다.
    if (!data.articles) {
      return { articles: [] };
    }

    // 검색된 뉴스들을 우리가 약속한 깔끔한 형식으로 정리해서 전달합니다.
    return {
      articles: data.articles.map((article) => ({
        title: article.title,
        description: article.description,
        url: article.url,
        publishedAt: article.publishedAt,
        source: article.source.name,
      })),
    };
  },
});
