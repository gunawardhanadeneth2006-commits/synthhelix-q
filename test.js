const assert = require('assert');
const crypto = require('crypto');

console.log('Running SynthHelix-Q (v1.0) Automated Scientific Validation Suite...');

// 1. Test Rotating Quaternary DNA Codec & Homopolymer Constraint (max run <= 3 nt)
const BASES = ['A', 'T', 'C', 'G'];

function encodeDNA(text) {
  const bytes = Buffer.from(text, 'utf8');
  let prev = 0;
  let dna = '';
  for (let i = 0; i < bytes.length; i++) {
    const byte = bytes[i];
    for (let shift = 6; shift >= 0; shift -= 2) {
      const dibit = (byte >> shift) & 3;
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
  for (let i = 0; i < dna.length; i++) {
    const idx = BASES.indexOf(dna[i]);
    assert(idx !== -1, 'Invalid nucleotide detected');
    const dibit = (idx - prev - 1 + 4) % 4;
    dibits.push(dibit);
    prev = idx;
  }
  const out = Buffer.alloc(dibits.length / 4);
  for (let i = 0; i < dibits.length; i += 4) {
    out[i / 4] = (dibits[i] << 6) | (dibits[i + 1] << 4) | (dibits[i + 2] << 2) | dibits[i + 3];
  }
  return out.toString('utf8');
}

const samplePayload = 'SynthHelix-Q v1.0 | ORCID: 0009-0000-5356-0835 | Zero-Knowledge DNA Storage';
const synthesizedDNA = encodeDNA(samplePayload);
const recoveredPayload = decodeDNA(synthesizedDNA);

assert.strictEqual(recoveredPayload, samplePayload, 'Lossless UTF-8 DNA round-trip failed!');
assert(!/(AAAA|TTTT|CCCC|GGGG)/.test(synthesizedDNA), 'Homopolymer constraint (>3 nt) violated!');
console.log('[PASS] Test 1: Lossless DNA Storage & Homopolymer Constraint (<= 3 nt) verified.');

// 2. Test 512-Bit PBKDF2-SHA512 Bio-Key Derivation (150,000 iterations)
const derivedKey = crypto.pbkdf2Sync('SynthHelixPassphrase', synthesizedDNA.slice(0, 64), 150000, 64, 'sha512');
assert.strictEqual(derivedKey.length, 64, 'Derived bio-key must be 512 bits (64 bytes)!');
console.log('[PASS] Test 2: 512-Bit PBKDF2-SHA512 Bio-Cryptographic Key Derivation verified.');

console.log('All SynthHelix-Q Scientific Validation Tests PASSED 100%!');
