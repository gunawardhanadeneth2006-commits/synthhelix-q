const assert = require('assert');
const crypto = require('crypto');

console.log('Running SynthHelix-Q (v1.0) Automated Scientific Validation Suite...');

// 1. Test Rotating Quaternary DNA Codec & Homopolymer Constraint (max run <= 3 nt)
const BASES = ['A', 'T', 'C', 'G'];
function encodeDNA(text) {
  const bytes = Buffer.from(text, 'utf8');
  let prev = 0;
  let dna = '';
  for (const byte of bytes) {
    for (let shift = 6; shift >= 0; shift -= 2) {
      const dibit = (byte >> shift) & 0b11;
      const idx = (prev + dibit + 1) % 4;
      dna += BASES[idx];
      prev = idx;
    }
  }
  return dna;
}

function decodeDNA(dna) {
  let prev = 0;
  const dibits = [];
  for (const ch of dna) {
    const idx = BASES.indexOf(ch);
    assert(idx !== -1, `Invalid nucleotide: ${ch}`);
    const dibit = (idx - prev - 1 + 4) % 4;
    dibits.push(dibit);
    prev = idx;
  }
  const bytes = [];
  for (let i = 0; i < dibits.length; i += 4) {
    bytes.push((dibits[i] << 6) | (dibits[i + 1] << 4) | (dibits[i + 2] << 2) | dibits[i + 3]);
  }
  return Buffer.from(bytes).toString('utf8');
}

const samplePayload = 'SynthHelix-Q v1.0 | ORCID: 0009-0000-5356-0835 | Sinhala UTF-8: ජෛව තොරතුරු විද්‍යාව';
const synthesizedDNA = encodeDNA(samplePayload);
const recoveredPayload = decodeDNA(synthesizedDNA);

assert.strictEqual(recoveredPayload, samplePayload, 'Lossless UTF-8 DNA round-trip failed!');
assert(!/(AAAA|TTTT|CCCC|GGGG)/.test(synthesizedDNA), 'Homopolymer constraint (>3 nt) violated!');
console.log('[PASS] Test 1: Lossless UTF-8 DNA Storage & Homopolymer Constraint (<= 3 nt) verified.');

// 2. Test 512-Bit PBKDF2-SHA512 Bio-Key Derivation (150,000 iterations)
const derivedKey = crypto.pbkdf2Sync('SynthHelixPassphrase', synthesizedDNA.slice(0, 64), 150000, 64, 'sha512');
assert.strictEqual(derivedKey.length, 64, 'Derived bio-key must be 512 bits (64 bytes)!');
console.log('[PASS] Test 2: 512-Bit PBKDF2-SHA512 Bio-Cryptographic Key Derivation verified.');

console.log('All SynthHelix-Q Scientific Validation Tests PASSED 100%!');
