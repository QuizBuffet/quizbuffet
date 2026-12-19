// FNV-1a over a string or a byte list: the quiz ID and the result code checksum.
export function fnv32(input) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= typeof input === 'string' ? input.charCodeAt(i) : input[i];
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
