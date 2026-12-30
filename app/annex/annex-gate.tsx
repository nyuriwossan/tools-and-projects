"use client";

import { useState, type FormEvent } from "react";

export default function AnnexGate() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);

  function openDoor(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password.normalize("NFKC").trim() === "801") {
      setUnlocked(true);
      setPassword("");
      setError(false);
    } else {
      setError(true);
    }
  }

  if (unlocked) {
    return (
      <div className="annex-tool">
        <p className="annex-unlocked" role="status">ようこそ、別室へ。</p>
        <h2>艶声コピペ工房</h2>
        <p>成人向けの創作に使う声や台詞の表現を組み立てるツール。</p>
        <a
          className="annex-action"
          href="https://voice-expression-studio.nyuriwo.workers.dev/"
          target="_blank"
          rel="noopener noreferrer nofollow"
        >
          20歳以上です・工房を開く ↗
        </a>
        <button
          className="annex-lock"
          type="button"
          onClick={() => setUnlocked(false)}
        >
          扉を閉じる
        </button>
      </div>
    );
  }

  return (
    <form className="annex-gate" onSubmit={openDoor}>
      <h2>秘密の扉</h2>
      <p id="annex-hint">やまなし、おちなし、いみなしの数字。</p>
      <label htmlFor="annex-password">合言葉</label>
      <input
        id="annex-password"
        type="password"
        inputMode="numeric"
        autoComplete="off"
        value={password}
        onChange={(event) => {
          setPassword(event.target.value);
          setError(false);
        }}
        aria-describedby={error ? "annex-hint annex-error" : "annex-hint"}
        aria-invalid={error}
        placeholder="合言葉を入力"
        required
      />
      <button className="annex-action" type="submit">扉を開く</button>
      {error && (
        <p className="annex-error" id="annex-error" role="alert">
          おや、迷い込んでしまいましたか？
        </p>
      )}
    </form>
  );
}
