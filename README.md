# korean-url-to-markdown — URL 마크다운 변환 (URL to Markdown converter)

[![npm](https://img.shields.io/npm/v/korean-url-to-markdown.svg)](https://www.npmjs.com/package/korean-url-to-markdown) [![license](https://img.shields.io/npm/l/korean-url-to-markdown.svg)](LICENSE)

**웹페이지 주소를 마크다운 텍스트로 변환하는 Node.js 라이브러리.** Convert a web page URL into clean Markdown text.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

## 30초 시작

```bash
npm install korean-url-to-markdown
```

```js
const { urlToMarkdown } = require('korean-url-to-markdown');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await urlToMarkdown({ url: 'sample-url' });
console.log(result.data);
```

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-url-to-markdown)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await urlToMarkdown({ url: 'sample-url' }, { test: true });
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `urlToMarkdown()` | URL 마크다운 변환 | 15P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `urlToMarkdown(input, options?)` — URL 마크다운 변환

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `url` | string | 필수 | 변환할 페이지 주소입니다. http 또는 https로 시작해야 하며, 내부망·루프백 주소는 거절합니다. 예: https://example.com/article |
| `format` | string | 선택 | markdown, json, both 중 하나입니다. 생략하면 both입니다. |
| `max_chars` | integer | 선택 | 본문 최대 글자 수입니다. 1,000~200,000 범위이며 생략하면 100,000입니다. 넘는 부분은 잘리고 `truncated`가 true가 됩니다. |

응답 예시:

```json
{
  "data": {
    "url": "https://example.com/article",
    "title": "기사 제목",
    "description": "기사 요약",
    "markdown": "# 기사 제목\n\n첫 문단입니다.\n\n- 항목 하나\n- 항목 둘",
    "json": {
      "headings": [
        {
          "level": 1,
          "text": "기사 제목"
        }
      ],
      "text": "기사 제목 첫 문단입니다. 항목 하나 항목 둘",
      "links": [
        {
          "text": "자세히",
          "href": "https://example.com/more"
        }
      ],
      "images": [
        {
          "src": "https://example.com/a.png",
          "alt": "그림"
        }
      ]
    },
    "word_count": 18,
    "markdown_chars": 62,
    "truncated": false,
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 15,
    "ms": 4321,
    "pl_id": 50232
  }
}
```

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | URL 형식이 올바르지 않습니다. |
| 400 | - | http 또는 https로 시작하는 주소만 사용할 수 있습니다. |
| 400 | - | 요청 가능한 호스트에서 다시 요청해 주세요. |
| 400 | - | format 은 markdown·json·both 중 하나여야 합니다. |
| 424 | - | 본문을 찾지 못했습니다. 다른 주소로 시도해 주세요. |
| 424 | - | 페이지를 열지 못했습니다. 주소와 접속 가능 여부를 확인해 주세요. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 자주 묻는 질문

**LLM 입력용으로 쓸 수 있나요?**

max_chars 로 길이를 제한해 LLM 이나 RAG 입력으로 바로 쓸 수 있습니다.

**조회가 실패하면 요금이 나가나요?**

오류 응답은 요금이 차감되지 않습니다.

**먼저 요금 없이 확인할 수 있나요?**

`{ test: true }` 옵션으로 요금 없는 고정 응답을 받아 연동을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-google-search | [npm](https://www.npmjs.com/package/korean-google-search) | [GitHub](https://github.com/lead788/korean-google-search) |

## 링크

- [개발가이드](https://apick.app/dev_guide/url_to_markdown?utm_source=github&utm_medium=lib&utm_campaign=korean-url-to-markdown)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-url-to-markdown)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
