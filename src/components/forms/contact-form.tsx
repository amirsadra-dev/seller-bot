"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

import { CONTACT_SUBJECTS } from "@/lib/validation/contact";

type ContactState = {
  status: "idle" | "submitting" | "success" | "error" | "unavailable";
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

const fieldClass =
  "h-11 w-full rounded-xs border border-line-strong bg-paper px-3 text-[0.875rem] text-ink-950 placeholder:text-ink-300 transition-[border-color,background-color,box-shadow] hover:bg-sheet focus:border-seal-600 focus:bg-sheet focus:outline-none focus:ring-2 focus:ring-seal-600/20 aria-[invalid=true]:border-rust-600";

const labelClass = "mb-2 block text-[0.75rem] font-semibold text-ink-700";

export function ContactForm() {
  const [state, setState] = useState<ContactState>({ status: "idle" });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    setState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          subject: data.get("subject"),
          message: data.get("message"),
          consent: data.get("consent") === "on",
          website: data.get("website") ?? "",
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: Record<string, string[] | undefined>;
      } | null;

      if (response.ok && payload?.ok) {
        form.reset();
        setState({
          status: "success",
          message:
            payload.message ??
            "درخواست شما ارسال شد. در صورت نیاز با شما تماس می‌گیریم.",
        });
        return;
      }

      setState({
        status: response.status === 503 ? "unavailable" : "error",
        message:
          payload?.message ??
          "ارسال درخواست انجام نشد. لطفاً چند دقیقهٔ دیگر دوباره تلاش کنید.",
        fieldErrors: payload?.fieldErrors,
      });
    } catch {
      setState({
        status: "error",
        message:
          "ارتباط با سرور برقرار نشد. اتصال اینترنت خود را بررسی کنید و دوباره تلاش کنید.",
      });
    }
  }

  const errors = state.fieldErrors ?? {};
  const pending = state.status === "submitting";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {state.status === "success" ? (
        <div
          role="status"
          className="flex items-start gap-2.5 border border-seal-300 bg-seal-50 p-4 text-[0.8125rem] leading-7 text-seal-700"
        >
          <CheckCircle2 className="mt-1 size-4 shrink-0" aria-hidden="true" />
          <p>{state.message}</p>
        </div>
      ) : null}

      {state.status === "error" || state.status === "unavailable" ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-rust-200 bg-rust-50 p-4 text-[0.8125rem] leading-7 text-rust-700"
        >
          <AlertCircle className="mt-1 size-4 shrink-0" aria-hidden="true" />
          <p>{state.message}</p>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            نام و نام خانوادگی
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={fieldClass}
            placeholder="مثلاً سارا احمدی"
          />
          {errors.name ? (
            <p id="name-error" className="mt-1.5 text-[0.75rem] text-rust-700">
              {errors.name[0]}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            شمارهٔ موبایل
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            required
            dir="ltr"
            maxLength={11}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={`${fieldClass} text-right`}
            placeholder="09120000000"
          />
          {errors.phone ? (
            <p id="phone-error" className="mt-1.5 text-[0.75rem] text-rust-700">
              {errors.phone[0]}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className={labelClass}>
          موضوع
        </label>
        <select
          id="subject"
          name="subject"
          required
          defaultValue=""
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          className={fieldClass}
        >
          <option value="" disabled>
            یک موضوع را انتخاب کنید
          </option>
          {CONTACT_SUBJECTS.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
        {errors.subject ? (
          <p id="subject-error" className="mt-1.5 text-[0.75rem] text-rust-700">
            {errors.subject[0]}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          توضیحات
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          maxLength={2000}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="w-full rounded-xs border border-line-strong bg-paper px-3 py-2.5 text-[0.875rem] leading-7 text-ink-950 placeholder:text-ink-300 transition-[border-color,background-color,box-shadow] hover:bg-sheet focus:border-seal-600 focus:bg-sheet focus:outline-none focus:ring-2 focus:ring-seal-600/20 aria-[invalid=true]:border-rust-600"
          placeholder="کمی دربارهٔ درخواست خود بنویسید…"
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-[0.75rem] text-rust-700">
            {errors.message[0]}
          </p>
        ) : null}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor="website">وب‌سایت</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex items-start gap-2.5 border-t border-line pt-5">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          className="mt-1 size-4 rounded-xs border-line-strong text-seal-600 focus:ring-seal-600/30"
          aria-invalid={Boolean(errors.consent)}
          aria-describedby="consent-hint"
        />
        <div>
          <label htmlFor="consent" className="text-[0.8125rem] leading-6 text-ink-700">
            با ثبت این فرم، پردازش اطلاعات واردشده برای پاسخ‌گویی به این درخواست را
            می‌پذیرم.
          </label>
          <p id="consent-hint" className="mt-1 text-[0.75rem] text-ink-400">
            این اطلاعات در صفحه‌های عمومی نمایش داده نمی‌شود.
          </p>
          {errors.consent ? (
            <p className="mt-1 text-[0.75rem] text-rust-700">{errors.consent[0]}</p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col items-start gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xs bg-ink-950 px-6 text-[0.875rem] font-semibold text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors hover:bg-ink-800 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-seal-600 disabled:opacity-60"
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-4" aria-hidden="true" />
          )}
          {pending ? "در حال ارسال…" : "ارسال درخواست"}
        </button>
        <p className="text-[0.75rem] leading-6 text-ink-400">
          ارسال فرم به معنای تأیید درخواست یا تعهد مالی نیست.
        </p>
      </div>
    </form>
  );
}
