'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	urlToMarkdown: { path: "/rest/url_to_markdown", method: "POST" },
};

/** URL 마크다운 변환 */
function urlToMarkdown(input, options) {
	return request(OPS.urlToMarkdown, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		urlToMarkdown: bind(urlToMarkdown),
	};
}

module.exports = urlToMarkdown;
module.exports.default = urlToMarkdown;
Object.assign(module.exports, { urlToMarkdown, createClient, ApickError });
