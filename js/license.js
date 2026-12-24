/* ============================================
   RÉUSSITE SCOLAIRE — Système de licence
   Clés valides stockées en empreintes SHA-256.
   Pour ajouter des clés : tools/generer-cles.js
   ============================================ */

"use strict";

const LICENSE_KEY_HASHES = [
  "14e9d684497883aa90f35c148d7c1483107c712f4c45a24894e45180a51c31df",
  "32ac622c9b775c90e159ecc1fc29d01f2c8de9094e60cf28ff55750b5d1de06d",
  "fdc2fbcc1765c58ad7e11d6bb99be82bc81c98891572a10202e861f31874d552",
  "09d3ed8049f63010db464b4301646f9895d51bf80965a1ec82876acc6c123828",
  "8037494e1c48ed1001f4fa712f505deccb9ca4019192a9f64bbeea455290c313",
  "575f1d73409bce4b7847efeec7ed94107d0dfacd326c29294b44e6256b41679d",
  "9bb9e86b9794c81c56091af2deecd110e39fc9b7bc505ba9d37ae30b1527d5f1",
  "6fe6fab27beffcb337aab2b2adf8c4f26036b15aafeb9de9ab0b77d806b715f5",
  "3005fa85dc2275d99701cbe5ace880466bf167741a03c520a772c13578e2a8fb",
  "40bd20153e8aa671c3aa81437f14520accd590ed557864c15171c32b639065e9"
];

const License = {
  STORAGE_KEY: "reussite-scolaire-license",

  isPremium() {
    try { return localStorage.getItem(this.STORAGE_KEY) === "active"; }
    catch (e) { return false; }
  },

  async checkKey(key) {
    const clean = (key || "").trim().toUpperCase();
    if (!/^SCH-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(clean)) return false;
    const hash = await this._sha256(clean);
    return LICENSE_KEY_HASHES.includes(hash);
  },

  async activate(key) {
    const ok = await this.checkKey(key);
    if (ok) {
      try { localStorage.setItem(this.STORAGE_KEY, "active"); } catch (e) { /* ignore */ }
    }
    return ok;
  },

  deactivate() {
    try { localStorage.removeItem(this.STORAGE_KEY); } catch (e) { /* ignore */ }
  },

  async _sha256(text) {
    const data = new TextEncoder().encode(text);
    const buf = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(buf))
      .map(b => b.toString(16).padStart(2, "0")).join("");
  }
};
