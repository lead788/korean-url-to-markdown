export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface UrlToMarkdownInput {
	/** 변환할 페이지 주소입니다. http 또는 https로 시작해야 하며, 내부망·루프백 주소는 거절합니다. 예: https://example.com/article */
	url: string;
	/** markdown, json, both 중 하나입니다. 생략하면 both입니다. */
	format?: string;
	/** 본문 최대 글자 수입니다. 1,000~200,000 범위이며 생략하면 100,000입니다. 넘는 부분은 잘리고 `truncated`가 true가 됩니다. */
	max_chars?: number;
}
/** URL 마크다운 변환 */
export function urlToMarkdown(input: UrlToMarkdownInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	urlToMarkdown(input: UrlToMarkdownInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof urlToMarkdown;
export default main;
