---
title: 'SynthHelix-Q: A Zero-Knowledge Client-Side Workstation for Synthetic DNA Digital Data Storage, 3D Epigenetic Methylation Simulation, and Bio-Cryptographic Key Derivation'
tags:
  - JavaScript
  - bioinformatics
  - synthetic biology
  - DNA data storage
  - epigenetics
  - cryptography
authors:
  - name: A.G. Deneth Mihiranga
    orcid: 0009-0000-5356-0835
    affiliation: 1
affiliations:
  - name: Independent Computational Biology & AI/ML Researcher, Galle, Sri Lanka
    index: 1
date: 12 December 2026
bibliography: paper.bib
---

# Summary

**SynthHelix-Q (v1.0)** is an open-source, 100% client-side computational biology and molecular information-theory workstation engineered to execute entirely inside local browser volatile memory (RAM) with zero server-side network telemetry (`0 Bytes` transmitted). The software unifies three distinct computational domains within a dependency-free HTML5/JavaScript runtime: (1) a biologically constrained quaternary DNA digital data storage codec with `AES-256-GCM` pre-synthesis encryption and Reed-Solomon/CRC error verification, (2) an interactive 3D B-DNA macromolecular renderer paired with a deterministic 5-methylcytosine (`5mC`) epigenetic promoter-silencing neural simulator, and (3) a 512-bit bio-cryptographic key derivation engine (`PBKDF2-SHA512`) with one-click volatile RAM zeroization.

# Statement of Need

Rapid advances in synthetic DNA digital archival storage [@goldman2013; @church2012] and computational epigenetics [@bird2002] have created a growing need for accessible, privacy-preserving simulation tools. Existing bioinformatics pipelines typically require Python/C++ backend environments or cloud uploads, exposing sensitive nucleotide sequences, proprietary research payloads, and cryptographic keys to third-party servers. Furthermore, few unified educational or research platforms allow investigators to interactively model both quaternary DNA encoding constraints (homopolymer avoidance and GC-content balancing) and downstream epigenetic chromatin silencing (`5mC` methylation) in real time.

**SynthHelix-Q** addresses this gap by providing a zero-installation, zero-knowledge browser workstation deployable offline or via static edge hosting, enabling researchers, educators, and students to test lossless DNA encoding, mutation detection, and epigenetic regulation without compromising data sovereignty.

# Architecture and Mathematical Implementation

## 1. Goldman-Church Rotating Quaternary DNA Codec
Naive binary-to-base mapping (`00 -> A`, `01 -> T`, `10 -> C`, `11 -> G`) generates extended homopolymer runs (`AAAA`, `GGGG`) that induce polymerase slippage and synthesis failure during wet-lab oligonucleotide printing [@erlich2017]. SynthHelix-Q implements a rotating state-dependent quaternary codec over arbitrary UTF-8 payloads (optionally pre-encrypted via Web Crypto `AES-256-GCM`):
* **Homopolymer Constraint:** Strictly enforces $\text{max\_run} \le 3\text{ nt}$ across all synthesized `5' -> 3'` strands.
* **Thermodynamic GC-Balance:** Maintains GC-content within the optimal $45\%\text{--}55\%$ stability window and achieves near-maximum Shannon base entropy ($H \approx 2.00\text{ bits/nt}$).
* **Integrity Verification & Export:** Appends structural framing and checksum parity to detect single-nucleotide mutations during round-trip decoding and exports standard `.FASTA` sequence files.

## 2. Macro-HD 3D B-DNA & Epigenetic 5mC Neural Simulator
Using a custom 60 FPS HTML5 Canvas projection engine, SynthHelix-Q renders the $34.0\text{ \AA}$ helical pitch of B-DNA with `A=T` double hydrogen bonds and `G≡C` triple hydrogen bonds. Users can perturb environmental and enzymatic parameters—Oxidative Stress (ROS), Folate/SAM availability, `DNMT1/3A` methyltransferase activity, and `HDAC` deacetylation—to compute `CpG` Observed/Expected ratios and promoter silencing probabilities, dynamically visualizing transitions between active *Euchromatin (ON)* and silenced *Heterochromatin (OFF)* states.

## 3. 512-Bit Bio-Cryptographic Key Forge
To bridge biological entropy with modern cryptography, SynthHelix-Q fuses user-supplied nucleotide sequences with passphrases through $150,000$ iterations of `PBKDF2-SHA512` via the native `SubtleCrypto` API, outputting a 512-bit hexadecimal key in volatile memory with an explicit buffer overwrite routine (`0x0000000000000000`).

# Acknowledgements

The author acknowledges the open web standards community behind the W3C Web Cryptography API and HTML5 Canvas specifications, as well as CERN Zenodo for permanent open-science archival (`DOI: 10.5281/zenodo.25105931`).

# References
