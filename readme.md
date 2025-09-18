# ZK Fingerprint Matching with Node.js + edge-js

This project demonstrates how to use **Node.js** with **edge-js** to call C# functions from the `ZKFingerWrapper.dll` (ZKTeco Fingerprint SDK wrapper).  
It initializes the fingerprint device, loads fingerprint templates, and performs a **DBMatch** to compare two fingerprint templates.

---

## 📋 Requirements

- **Windows OS** (since ZKTeco SDK is Windows-based)
- **ZK Fingerprint Scanner device** connected
- **ZK Fingerprint Driver** installed
- **ZKFingerWrapper.dll** (C# wrapper for ZKTeco SDK) -- make sure check unblock in file properties 
- Node.js installed
- [edge-js](https://www.npmjs.com/package/edge-js) package

---

## 📦 Installation

1. Clone or copy this project.

2. Install dependencies:

   ```bash
   npm install edge-js
