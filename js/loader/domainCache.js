// loadDomain's cache, shared with the quiz chunk loader: "<cert>--<domain>" -> Promise of the
// domain's questions. A domain file already fetched (or on its way) is reused, never fetched twice.
export const domainCache = {};
