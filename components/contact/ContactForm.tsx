"use client";

import { useState, type FormEvent } from "react";

const radioClass =
  "inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[13.5px] text-ink/90 has-[:checked]:border-primary has-[:checked]:bg-primary/5 has-[:checked]:text-primary";

type Status = "idle" | "submitting" | "success" | "error";

function encodeForm(form: HTMLFormElement) {
  const params = new URLSearchParams();
  new FormData(form).forEach((value, key) => {
    if (typeof value === "string") params.append(key, value);
  });
  return params.toString();
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting" || status === "success") return;

    const form = e.currentTarget;
    setStatus("submitting");

    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeForm(form),
      });
      if (!res.ok) throw new Error(`submit failed: ${res.status}`);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="mt-8 rounded-lg border border-primary/30 bg-primary/5 px-6 py-10 text-center">
        <p className="text-lg font-bold text-primary">お問い合わせありがとうございます</p>
        <p className="mt-3 text-[14.5px] leading-loose text-ink/85">
          内容を確認のうえ、担当より折り返しご連絡いたします。今しばらくお待ちください。
        </p>
      </div>
    );
  }

  return (
    <form name="contact" method="POST" action="/__forms.html" onSubmit={handleSubmit} className="mt-8 space-y-6">
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          入力しないでください
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-[13px] font-bold text-ink/85">お名前 <em className="text-accent not-italic">必須</em></span>
          <input
            type="text"
            name="name"
            required
            autoComplete="name"
            className="mt-1.5 w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-[14.5px] outline-none focus:border-primary"
          />
        </label>
        <label className="block">
          <span className="text-[13px] font-bold text-ink/85">メールアドレス <em className="text-accent not-italic">必須</em></span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            className="mt-1.5 w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-[14.5px] outline-none focus:border-primary"
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-[13px] font-bold text-ink/85">電話番号</span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            className="mt-1.5 w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-[14.5px] outline-none focus:border-primary"
          />
        </label>
        <label className="block">
          <span className="text-[13px] font-bold text-ink/85">お住まい・事業所在地</span>
          <input
            type="text"
            name="location"
            placeholder="例：千葉県香取市"
            className="mt-1.5 w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-[14.5px] outline-none focus:border-primary"
          />
        </label>
      </div>

      <fieldset>
        <legend className="text-[13px] font-bold text-ink/85 mb-2">相談区分 <em className="text-accent not-italic">必須</em></legend>
        <div className="flex flex-wrap gap-2.5">
          {["事業を譲りたい", "事業を引き継ぎたい", "まだ分からない", "その他"].map((v, i) => (
            <label key={v} className={radioClass}>
              <input type="radio" name="topic" value={v} required defaultChecked={i === 0} className="accent-primary" />
              {v}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="text-[13px] font-bold text-ink/85">業種</span>
        <input
          type="text"
          name="industry"
          placeholder="例：飲食店、雑貨店、工務店 など"
          className="mt-1.5 w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-[14.5px] outline-none focus:border-primary"
        />
      </label>

      <label className="block">
        <span className="text-[13px] font-bold text-ink/85">相談内容 <em className="text-accent not-italic">必須</em></span>
        <textarea
          name="message"
          required
          rows={6}
          className="mt-1.5 w-full rounded-lg border border-line bg-surface px-4 py-2.5 text-[14.5px] outline-none focus:border-primary"
        />
      </label>

      <fieldset>
        <legend className="text-[13px] font-bold text-ink/85 mb-2">希望連絡方法</legend>
        <div className="flex flex-wrap gap-2.5">
          {["メール", "電話"].map((v, i) => (
            <label key={v} className={radioClass}>
              <input type="radio" name="contact_method" value={v} defaultChecked={i === 0} className="accent-primary" />
              {v}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex items-start gap-2.5 text-[13.5px] text-ink/85">
        <input type="checkbox" name="privacy_agree" required className="mt-1 accent-primary" />
        <span>
          <a href="/privacy" className="text-accent underline">プライバシーポリシー</a>
          に同意する <em className="text-accent not-italic">必須</em>
        </span>
      </label>

      {status === "error" && (
        <p className="rounded-lg border border-accent/40 bg-accent/5 px-4 py-3 text-[13.5px] text-accent">
          送信に失敗しました。お手数ですが、時間をおいて再度お試しください。
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-lg bg-accent py-3.5 text-[15px] font-bold text-white hover:bg-accent-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? "送信中..." : "送信する"}
      </button>
    </form>
  );
}
