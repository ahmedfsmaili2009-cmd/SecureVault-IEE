# SecureVault-IEE (Isolated Encrypted Environment)

Hardware-bound local directory vault enforcing confidentiality, integrity verification, and controlled cleanup for sensitive user files.

**Portfolio & Live Showcase:** [ahmed-smail.me](https://ahmed-smail.me)

---

## Overview

`SecureVault-IEE` isolates and encrypts local directories under a dual verification gate combining a user-supplied master password with a device-bound Hardware ID (HWID) license check. It was engineered to translate core security principles (confidentiality, key derivation hardening, authenticated encryption, and residual data hygiene) into a self-contained desktop Python tool.

---

## Key Features

- **Authenticated Symmetric Encryption:** Uses `AESGCM` (`cryptography`) so ciphertext tampering or wrong-key decryption fails verification immediately (`InvalidTag`).
- **Key Derivation & Domain Separation:** Combines memory-hard `Scrypt` password stretching with `HKDF` subkey derivation and `HMAC` verification.
- **Hardware-Bound License Gate (`keyge.html` + HWID):** Validates machine identifiers alongside password entry and supports idle timeout controls.
- **Multi-Pass Plaintext Cleanup:** Overwrites source plaintext trees (`secure_wipe_tree`) with randomized bytes prior to unlinking.
- **Desktop Drag-and-Drop Interface:** Built with CustomTkinter (`customtkinter`) and optional Windows drag-and-drop (`windnd`).

---

## Security & Cryptographic Architecture

1. **Key Derivation Layer:** Master passphrase + random salt processed through `Scrypt`, followed by `HKDF` derivation for independent key roles.
2. **Encryption & Integrity Layer:** Authenticated `AES-GCM` stream/block framing plus `HMAC` integrity checks.
3. **Host Binding Layer:** Platform/registry hardware identifier verification (`uuid`, `platform`, Windows `winreg` when available).
4. **Residual Cleanup:** Multi-pass overwrite helper (`secure_wipe_tree`) executed after verified vault sealing.

---

## Repository Structure

| File | Description |
| :--- | :--- |
| `SecureVaultApp_V5.py` | Main CustomTkinter application and cryptographic vault controller |
| `keyge.html` | Companion local HTML hardware-ID license key generator helper |
| `requirements.txt` | Runtime Python dependencies (`cryptography`, `customtkinter`, `windnd`) |
| `icon.ico` | Desktop application icon asset |
| `Certificates/Google_Cybersecurity_Certificate.pdf` | Verified Google Cybersecurity Professional Certificate |

---

## Usage

```bash
git clone https://github.com/ahmedfsmaili2009-cmd/SecureVault-IEE.git
cd SecureVault-IEE
pip install -r requirements.txt
python SecureVaultApp_V5.py
```

---

## Academic Verification

- **Google Cybersecurity Professional Certificate:** [View Official Certificate](./Certificates/Google_Cybersecurity_Certificate.pdf)
- **Full Portfolio Context:** [https://ahmed-smail.me](https://ahmed-smail.me)
