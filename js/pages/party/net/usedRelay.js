// Did any of these PeerJS data connections run through the TURN relay? Reads each one's
// RTCPeerConnection getStats(): the selected candidate pair (the transport's
// selectedCandidatePairId, else a nominated succeeded pair) and whether its local or remote
// candidate is of type 'relay'. Resolves false when nothing can be read. Nothing leaves here
// but the one true/false.
export async function usedRelay(conns) {
  for (const conn of conns) {
    try {
      const stats = await conn?.peerConnection?.getStats();
      if (!stats) continue;
      const all = [...stats.values()];
      const tr = all.find(s => s.type === 'transport' && s.selectedCandidatePairId);
      const pair = (tr && stats.get(tr.selectedCandidatePairId))
        || all.find(s => s.type === 'candidate-pair' && s.nominated && s.state === 'succeeded');
      if (!pair) continue;
      const ends = [stats.get(pair.localCandidateId), stats.get(pair.remoteCandidateId)];
      if (ends.some(c => c?.candidateType === 'relay')) return true;
    } catch (_) {}
  }
  return false;
}
