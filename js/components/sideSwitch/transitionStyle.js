// Which side-switch animation to play: 'hole' (default), 'iris' or 'drain'. A page opened with
// ?bh=<style> remembers the choice in this browser (localStorage qb_bh_style), so the owner can
// compare the three on any page.
const STYLES = ['hole', 'iris', 'drain'];

export function transitionStyle() {
  try {
    const asked = new URLSearchParams(location.search).get('bh');
    if (STYLES.includes(asked)) localStorage.setItem('qb_bh_style', asked);
    const kept = localStorage.getItem('qb_bh_style');
    return STYLES.includes(kept) ? kept : 'hole';
  } catch { return 'hole'; }
}
