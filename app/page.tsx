"use client";

import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");

  return (
    <main className="app-shell">
      <header className="app-header">
        <h1 className="app-title">
          اپنی آواز، اپنے الفاظ<span className="accent">—</span>بس ٹائپ کریں
        </h1>
        <p className="app-subtitle">
          یہاں کوئی خودکار پیراگراف نہیں بنتا۔ جو کچھ آپ ٹائپ کریں گے وہی
          اسی لمحے سامنے نظر آئے گا۔
        </p>
      </header>

      <section className="workspace">
        <div className="panel">
          <span className="panel-title">آپ کا کی بورڈ</span>
          <textarea
            className="input-area"
            placeholder="اپنے خیالات جیسے جیسے ذہن میں آئیں، یہاں لکھتے جائیں…"
            value={text}
            onChange={(event) => setText(event.target.value)}
            aria-label="اپنا متن ٹائپ کریں"
          />
        </div>

        <div className="panel">
          <span className="panel-title">فوری منظر</span>
          <div className={`mirror ${text.trim() ? "" : "empty"}`}>
            {text.trim()
              ? text
              : "یہ جگہ صرف آپ کے الفاظ کے لیے ہے۔ جیسے ہی آپ لکھنا شروع کریں گے، وہ یہاں ظاہر ہوں گے۔"}
          </div>
        </div>
      </section>
    </main>
  );
}
