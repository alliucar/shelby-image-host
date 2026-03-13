# 🛡️ Shelby Image Host & Proof of Existence

A professional, decentralized-inspired media hosting demo built for the **Shelby Protocol** ecosystem. This project goes beyond simple storage by providing cryptographic proof and verification for every uploaded asset.

## 🚀 Overview
Shelby Image Host is designed to demonstrate how high-speed media delivery can be coupled with data integrity. Every image uploaded to the system is processed through a cryptographic hashing algorithm to ensure its authenticity.

## ✨ Key Features
- **Smart Image Hosting:** Fast and reliable image uploads to a VPS-backed storage layer.
- **Cryptographic Fingerprinting:** Every image is hashed using **SHA-256** upon upload, creating a unique digital fingerprint.
- **Shelby Proof of Existence:** Generates a unique `SHL-ID` and an immutable timestamp for each asset.
- **Verification System:** A built-in verification engine that allows anyone to verify the integrity and upload history of an image using its Shelby ID.
- **Modern UI/UX:** A sleek, dark-themed responsive interface designed for the Web3 era.

## 🛠️ Tech Stack
- **Backend:** Node.js (v20+), Express.js
- **Storage & Processing:** Multer, Crypto API
- **Frontend:** Vanilla JavaScript, CSS3 (Inter Font Family)
- **Database:** Persistent JSON Registry
- **Process Management:** PM2

## 🧬 How it Works
1. **Upload:** User selects an image through the modern drag-and-drop style interface.
2. **Hash & Stamp:** The server reads the file buffer, calculates the SHA-256 hash, and generates a timestamped Shelby Proof.
3. **Verify:** The "Verify" panel fetches metadata from the persistent database to confirm the asset's original state and timestamp.

## 📦 Installation & Setup

1. Clone the repository:
   ```bash
   git clone [https://github.com/alliucar/shelby-image-host.git](https://github.com/alliucar/shelby-image-host.git)
