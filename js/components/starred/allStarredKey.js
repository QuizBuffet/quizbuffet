// Session key of the cross-test starred practice (sessionStorage qbs_<key>*). Ends in --__mix__,
// so handleAnswer reports it as mode mix; answers still save to each question's own
// <cert>--<domain> key (_storageKey).
export const ALL_STARRED_KEY = 'starred--__mix__';
