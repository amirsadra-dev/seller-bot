"use client";

import { useId, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Bell,
  ChevronLeft,
  CircleDot,
  ClipboardList,
  LayoutDashboard,
  ReceiptText,
  Search,
  ShieldCheck,
  Users,
  Wallet,
  X,
} from "lucide-react";

import { toPersianDigits } from "@/lib/utils/format";

/* -------------------------------------------------------------------------
 * A working console preview, not a screenshot. Its data is clearly labelled
 * as sample data; nothing here claims a real balance, volume or fee.
 * ---------------------------------------------------------------------- */

type View = "overview" | "orders" | "transactions";

const VIEWS: Array<{ id: View; label: string; icon: typeof LayoutDashboard }> = [
  { id: "overview", label: "نمای کلی", icon: LayoutDashboard },
  { id: "orders", label: "سفارش‌ها", icon: ClipboardList },
  { id: "transactions", label: "تراکنش‌ها", icon: ReceiptText },
];

type Tone = "seal" | "brass" | "muted" | "rust";

const TONES: Record<Tone, string> = {
  seal: "border-seal-200 bg-seal-50 text-seal-700",
  brass: "border-brass-200 bg-brass-50 text-brass-700",
  muted: "border-line bg-paper text-ink-500",
  rust: "border-rust-200 bg-rust-50 text-rust-700",
};

const KPIS = [
  {
    label: "در انتظار بررسی",
    value: "۱۲",
    delta: "+۳",
    note: "نسبت به دیروز",
    trend: "up" as const,
    spark: [3, 4, 3, 6, 5, 8, 12],
  },
  {
    label: "تأییدشدهٔ امروز",
    value: "۳۸",
    delta: "۹۴٪",
    note: "نرخ تأیید",
    trend: "up" as const,
    spark: [18, 22, 20, 28, 31, 34, 38],
  },
  {
    label: "ظرفیت آزاد",
    value: "۶۴٪",
    delta: "−۶٪",
    note: "از ظرفیت هفتگی",
    trend: "down" as const,
    spark: [82, 78, 76, 74, 70, 68, 64],
  },
  {
    label: "میانگین زمان بررسی",
    value: "۲٫۴",
    delta: "ساعت",
    note: "در ۷ روز گذشته",
    trend: "flat" as const,
    spark: [3.4, 3.1, 3.2, 2.9, 2.8, 2.6, 2.4],
  },
];

const ORDERS = [
  {
    id: "SB-1042",
    seller: "آرمان تجارت",
    amount: 250,
    status: "در بازبینی",
    tone: "brass" as Tone,
    time: "۰۹:۴۲",
  },
  {
    id: "SB-1041",
    seller: "پارسه اعتبار",
    amount: 480,
    status: "تأییدشده",
    tone: "seal" as Tone,
    time: "۰۹:۱۸",
  },
  {
    id: "SB-1040",
    seller: "مهرگان لییزینگ",
    amount: 120,
    status: "در انتظار رسید",
    tone: "muted" as Tone,
    time: "۰۸:۵۶",
  },
  {
    id: "SB-1039",
    seller: "آرمان تجارت",
    amount: 310,
    status: "اصلاح لازم",
    tone: "rust" as Tone,
    time: "۰۸:۳۱",
  },
  {
    id: "SB-1038",
    seller: "نیلوفر سرمایه",
    amount: 195,
    status: "تأییدشده",
    tone: "seal" as Tone,
    time: "۰۸:۰۷",
  },
];

const TRANSACTIONS = [
  {
    id: "TX-۸۸۱۲",
    type: "واریز مشتری",
    direction: "in" as const,
    amount: 320,
    status: "ثبت‌شده",
    tone: "seal" as Tone,
    date: "۱۰:۰۵",
    rail: "شبا تأیید شد",
  },
  {
    id: "TX-۸۸۱۱",
    type: "تخصیص به فروشنده",
    direction: "out" as const,
    amount: 480,
    status: "در جریان",
    tone: "brass" as Tone,
    date: "۰۹:۵۴",
    rail: "در انتظار رسید",
  },
  {
    id: "TX-۸۸۱۰",
    type: "تسویهٔ دوره",
    direction: "out" as const,
    amount: 210,
    status: "تسویه‌شده",
    tone: "seal" as Tone,
    date: "۰۹:۱۲",
    rail: "سررسید امروز",
  },
  {
    id: "TX-۸۸۰۹",
    type: "واریز مشتری",
    direction: "in" as const,
    amount: 95,
    status: "بازبینی",
    tone: "brass" as Tone,
    date: "۰۸:۴۸",
    rail: "کنترل تکرار",
  },
  {
    id: "TX-۸۸۰۸",
    type: "اصلاح رسید",
    direction: "out" as const,
    amount: 140,
    status: "رد شد",
    tone: "rust" as Tone,
    date: "۰۸:۲۲",
    rail: "دلیل ثبت شد",
  },
];

const SERIES = [
  { day: "شنبه", orders: 42, approved: 31 },
  { day: "یکشنبه", orders: 55, approved: 40 },
  { day: "دوشنبه", orders: 48, approved: 37 },
  { day: "سه‌شنبه", orders: 67, approved: 51 },
  { day: "چهارشنبه", orders: 61, approved: 48 },
  { day: "پنجشنبه", orders: 78, approved: 63 },
  { day: "جمعه", orders: 72, approved: 58 },
];

const QUEUE = [
  { id: "SB-1042", seller: "آرمان تجارت", state: "در بازبینی", tone: "brass" as Tone },
  { id: "SB-1039", seller: "آرمان تجارت", state: "اصلاح لازم", tone: "rust" as Tone },
  { id: "SB-1036", seller: "مهرگان لییزینگ", state: "در انتظار رسید", tone: "muted" as Tone },
];

function fa(value: number | string) {
  return toPersianDigits(String(value));
}

function amount(value: number) {
  return toPersianDigits(new Intl.NumberFormat("en-US").format(value));
}

function sparkPath(values: number[], width = 64, height = 22) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  return values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width;
      const y = height - ((value - min) / span) * (height - 4) - 2;
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

function chartGeometry() {
  const width = 560;
  const height = 150;
  const min = 20;
  const max = 90;
  const x = (index: number) => 12 + (index / (SERIES.length - 1)) * (width - 24);
  const y = (value: number) => height - 10 - ((value - min) / (max - min)) * (height - 24);
  return {
    width,
    height,
    x,
    y,
    orders: SERIES.map(
      (point, index) => `${index === 0 ? "M" : "L"}${x(index).toFixed(1)} ${y(point.orders).toFixed(1)}`,
    ).join(" "),
    approved: SERIES.map(
      (point, index) =>
        `${index === 0 ? "M" : "L"}${x(index).toFixed(1)} ${y(point.approved).toFixed(1)}`,
    ).join(" "),
    area: `${SERIES.map(
      (point, index) =>
        `${index === 0 ? "M" : "L"}${x(index).toFixed(1)} ${y(point.orders).toFixed(1)}`,
    ).join(" ")} L${x(SERIES.length - 1).toFixed(1)} ${height - 10} L12 ${height - 10} Z`,
  };
}

export function OperationsConsole() {
  const [view, setView] = useState<View>("overview");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>("TX-۸۸۱۱");
  const chartId = useId().replace(/:/g, "");

  const geometry = chartGeometry();

  const orderRows = ORDERS.filter((order) =>
    `${order.id} ${order.seller} ${order.status}`.includes(query.trim()),
  );
  const transactionRows = TRANSACTIONS.filter((item) =>
    `${item.id} ${item.type} ${item.status}`.includes(query.trim()),
  );
  const selectedTransaction = TRANSACTIONS.find((item) => item.id === selected) ?? null;

  return (
    <div
      className="console enter-console"
      role="region"
      aria-label="نمای نمونه از محیط عملیاتی SellerBot"
    >
      {/* Console chrome */}
      <div className="console-chrome">
        <div className="flex min-w-0 items-center gap-2.5">
          <span aria-hidden="true" className="flex items-center gap-1">
            <span className="size-2 bg-brass-400" />
            <span className="size-2 border border-white/30" />
            <span className="size-2 border border-white/30" />
          </span>
          <span className="micro-label truncate text-white/45" dir="ltr">
            SELLERBOT / OPERATIONS
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <span className="micro-label hidden items-center gap-1.5 text-white/40 sm:inline-flex">
            <span aria-hidden="true" className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-seal-300 opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-seal-300" />
            </span>
            نمونهٔ نمایشی
          </span>
          <span className="micro-label text-white/30">۱۳ آذر ۱۴۰۵</span>
          <span className="micro-label border border-white/15 px-1.5 py-0.5 text-white/45">
            v۲٫۰
          </span>
        </div>
      </div>

      <div className="flex">
        {/* Rail */}
        <aside className="hidden w-[13.5rem] shrink-0 flex-col border-e border-line bg-paper/70 lg:flex">
          <div className="border-b border-line px-4 py-4">
            <p className="micro-label text-ink-400">فضای کاری</p>
            <p className="mt-1 flex items-center gap-1.5 text-[0.8125rem] font-bold text-ink-950">
              <ShieldCheck className="size-3.5 text-seal-600" aria-hidden="true" />
              دفتر عملیات مرکزی
            </p>
          </div>

          <nav aria-label="بخش‌های نمونهٔ سامانه" className="flex-1 p-2">
            <p className="px-2 pb-1.5 pt-2 text-[0.5625rem] font-semibold text-ink-300">
              عملیات روزانه
            </p>
            <ul className="flex flex-col gap-0.5">
              {VIEWS.map((item) => {
                const active = view === item.id;
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setView(item.id)}
                      aria-pressed={active}
                      className={[
                        "flex w-full items-center gap-2.5 rounded-xs px-2 py-2 text-start text-[0.75rem] font-medium transition-colors",
                        active
                          ? "bg-ink-950 text-paper"
                          : "text-ink-600 hover:bg-sheet hover:text-ink-950",
                      ].join(" ")}
                    >
                      <Icon
                        className={active ? "size-3.5 text-brass-300" : "size-3.5 text-ink-400"}
                        aria-hidden="true"
                      />
                      <span className="flex-1">{item.label}</span>
                      {item.id === "orders" ? (
                        <span
                          className={[
                            "px-1 text-[0.5625rem] tabular-nums",
                            active ? "text-paper/50" : "text-ink-300",
                          ].join(" ")}
                        >
                          {fa(12)}
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
              <li>
                <span className="flex items-center gap-2.5 px-2 py-2 text-[0.75rem] text-ink-300">
                  <Users className="size-3.5" aria-hidden="true" />
                  فروشندگان
                  <span className="ms-auto micro-label text-ink-300">۲۴</span>
                </span>
              </li>
              <li>
                <span className="flex items-center gap-2.5 px-2 py-2 text-[0.75rem] text-ink-300">
                  <Wallet className="size-3.5" aria-hidden="true" />
                  تسویه‌ها
                </span>
              </li>
            </ul>
          </nav>

          <div className="border-t border-line p-3">
            <div className="border border-line bg-sheet p-3">
              <p className="flex items-center gap-1.5 text-[0.625rem] font-semibold text-ink-700">
                <CircleDot className="size-3 text-seal-500" aria-hidden="true" />
                کنترل‌های فعال
              </p>
              <p className="mt-1.5 text-[0.5625rem] leading-5 text-ink-400">
                اعتبارسنجی شبا، کنترل تکرار رسید و ثبت سابقهٔ تغییرات.
              </p>
            </div>
          </div>
        </aside>

        {/* Workspace */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3 border-b border-line px-3 py-2.5 sm:px-4">
            <div className="flex min-w-0 items-center gap-2 text-[0.625rem] text-ink-400">
              <span className="hidden sm:inline">عملیات</span>
              <ChevronLeft className="hidden size-3 sm:block" aria-hidden="true" />
              <span className="truncate font-semibold text-ink-800">نمای امروز</span>
            </div>

            <div className="flex items-center gap-2">
              <label className="relative hidden sm:block">
                <span className="sr-only">جست‌وجو در نمونهٔ داده‌ها</span>
                <Search
                  className="pointer-events-none absolute start-2 top-1/2 size-3 -translate-y-1/2 text-ink-300"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="جست‌وجوی سفارش…"
                  className="h-7 w-36 rounded-xs border border-line bg-paper pe-2 ps-7 text-[0.6875rem] text-ink-900 placeholder:text-ink-300 focus:border-seal-500 focus:bg-sheet focus:outline-none focus:ring-1 focus:ring-seal-500/25 md:w-44"
                />
              </label>
              <span className="relative hidden size-7 items-center justify-center border border-line bg-paper text-ink-500 sm:flex">
                <Bell className="size-3" aria-hidden="true" />
                <span
                  aria-hidden="true"
                  className="absolute end-1 top-1 size-1 rounded-full bg-brass-500"
                />
              </span>
              <span className="flex size-7 items-center justify-center rounded-full border border-seal-200 bg-seal-50 text-[0.5625rem] font-bold text-seal-700">
                م.ر
              </span>
            </div>
          </div>

          <div className="p-3 sm:p-4">
            {/* Mobile view switcher */}
            <div className="mb-3 flex gap-1 overflow-x-auto lg:hidden">
              {VIEWS.map((item) => {
                const active = view === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setView(item.id)}
                    aria-pressed={active}
                    className={[
                      "shrink-0 border px-2.5 py-1 text-[0.6875rem] font-medium transition-colors",
                      active
                        ? "border-ink-950 bg-ink-950 text-paper"
                        : "border-line bg-sheet text-ink-500",
                    ].join(" ")}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* KPI strip */}
            <div className="grid grid-cols-2 gap-px overflow-hidden border border-line bg-line xl:grid-cols-4">
              {KPIS.map((kpi) => (
                <div key={kpi.label} className="bg-sheet px-3 py-2.5">
                  <p className="text-[0.5625rem] font-medium text-ink-400">{kpi.label}</p>
                  <div className="mt-1 flex items-end justify-between gap-2">
                    <p className="text-[1.375rem] font-extrabold leading-none tracking-tight text-ink-950 tnum">
                      {kpi.value}
                    </p>
                    <svg
                      viewBox="0 0 64 22"
                      className="h-4 w-12 shrink-0"
                      aria-hidden="true"
                      fill="none"
                    >
                      <path
                        d={sparkPath(kpi.spark)}
                        stroke={kpi.trend === "down" ? "var(--color-brass-500)" : "var(--color-seal-500)"}
                        strokeWidth="1.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <p className="mt-1.5 flex items-center gap-1 text-[0.5625rem] text-ink-400">
                    <span
                      className={
                        kpi.trend === "down" ? "font-semibold text-brass-700" : "font-semibold text-seal-700"
                      }
                    >
                      {kpi.delta}
                    </span>
                    {kpi.note}
                  </p>
                </div>
              ))}
            </div>

            {view === "overview" ? (
              <div className="mt-3 grid gap-3 xl:grid-cols-12">
                {/* Chart */}
                <section className="border border-line bg-sheet xl:col-span-8">
                  <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3.5 py-2.5">
                    <div>
                      <h3 className="text-[0.75rem] font-bold text-ink-950">
                        گردش سفارش‌ها
                      </h3>
                      <p className="mt-0.5 text-[0.5625rem] text-ink-400">
                        هفت روز گذشته · دادهٔ نمونه
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-[0.5625rem] font-medium text-ink-500">
                      <span className="inline-flex items-center gap-1.5">
                        <span aria-hidden="true" className="h-0.5 w-3 bg-seal-500" />
                        سفارش
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span aria-hidden="true" className="h-0.5 w-3 border-t border-dashed border-brass-500" />
                        تأیید
                      </span>
                    </div>
                  </header>

                  <div className="px-2 pt-3">
                    <svg
                      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
                      className="h-[8.5rem] w-full sm:h-[9.5rem]"
                      role="img"
                      aria-label="نمودار نمونهٔ گردش سفارش‌ها و تأییدها در هفت روز گذشته"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <linearGradient id={chartId} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="var(--color-seal-500)" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="var(--color-seal-500)" stopOpacity="0.02" />
                        </linearGradient>
                      </defs>
                      {[0, 1, 2, 3].map((line) => (
                        <line
                          key={line}
                          x1="12"
                          x2={geometry.width - 12}
                          y1={10 + (line / 3) * (geometry.height - 20)}
                          y2={10 + (line / 3) * (geometry.height - 20)}
                          stroke="var(--color-line-faint)"
                          strokeWidth="1"
                        />
                      ))}
                      <path d={geometry.area} fill={`url(#${chartId})`} />
                      <path
                        d={geometry.orders}
                        fill="none"
                        stroke="var(--color-seal-500)"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        pathLength={1200}
                        strokeDasharray={1200}
                        className="enter-chart"
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        d={geometry.approved}
                        fill="none"
                        stroke="var(--color-brass-500)"
                        strokeWidth="1.2"
                        strokeDasharray="4 4"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                      />
                      {SERIES.map((point, index) => (
                        <circle
                          key={point.day}
                          cx={geometry.x(index)}
                          cy={geometry.y(point.orders)}
                          r="2"
                          fill="var(--color-sheet)"
                          stroke="var(--color-seal-600)"
                          strokeWidth="1.2"
                        />
                      ))}
                    </svg>
                  </div>

                  <div className="flex justify-between border-t border-line-faint px-3 pb-2 pt-1.5 text-[0.5625rem] text-ink-400">
                    {SERIES.map((point) => (
                      <span key={point.day}>{point.day}</span>
                    ))}
                  </div>
                </section>

                {/* Review queue */}
                <section className="border border-line bg-sheet xl:col-span-4">
                  <header className="flex items-center justify-between gap-2 border-b border-line px-3.5 py-2.5">
                    <h3 className="text-[0.75rem] font-bold text-ink-950">صف بررسی</h3>
                    <span className="status-pill text-brass-700">{fa(12)} پرونده</span>
                  </header>
                  <ul className="divide-y divide-line-faint">
                    {QUEUE.map((item) => (
                      <li key={item.id} className="px-3.5 py-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[0.6875rem] font-semibold text-ink-900">
                            {item.seller}
                          </p>
                          <span
                            className={`border px-1.5 py-0.5 text-[0.5rem] font-medium ${TONES[item.tone]}`}
                          >
                            {item.state}
                          </span>
                        </div>
                        <p className="mt-1 flex items-center justify-between text-[0.5625rem] text-ink-400">
                          <span dir="ltr">{item.id}</span>
                          <span>ثبت‌شده در صف</span>
                        </p>
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-line bg-paper px-3.5 py-2">
                    <button
                      type="button"
                      onClick={() => setView("orders")}
                      className="inline-flex items-center gap-1 text-[0.625rem] font-semibold text-seal-700 transition-colors hover:text-ink-950"
                    >
                      مشاهدهٔ همهٔ سفارش‌ها
                      <ChevronLeft className="size-3" aria-hidden="true" />
                    </button>
                  </div>
                </section>
              </div>
            ) : null}

            {view === "orders" ? (
              <section className="mt-3 border border-line bg-sheet">
                <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3.5 py-2.5">
                  <h3 className="text-[0.75rem] font-bold text-ink-950">سفارش‌های در جریان</h3>
                  <span className="text-[0.5625rem] text-ink-400">
                    {fa(orderRows.length)} از {fa(ORDERS.length)} سفارش
                  </span>
                </header>
                <div className="overflow-x-auto scroll-thin">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th scope="col">شناسه</th>
                        <th scope="col">فروشنده</th>
                        <th scope="col">مبلغ (میلیون تومان)</th>
                        <th scope="col">وضعیت</th>
                        <th scope="col">آخرین رویداد</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orderRows.map((order) => (
                        <tr key={order.id}>
                          <td className="font-semibold text-ink-950" dir="ltr">
                            {order.id}
                          </td>
                          <td>{order.seller}</td>
                          <td className="font-semibold text-ink-900">{amount(order.amount)}</td>
                          <td>
                            <span
                              className={`inline-block border px-1.5 py-0.5 text-[0.5625rem] font-medium ${TONES[order.tone]}`}
                            >
                              {order.status}
                            </span>
                          </td>
                          <td className="text-ink-400">{order.time}</td>
                        </tr>
                      ))}
                      {orderRows.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="py-8 text-center text-ink-400">
                            سفارشی با این عبارت پیدا نشد.
                          </td>
                        </tr>
                      ) : null}
                    </tbody>
                  </table>
                </div>
                <footer className="flex items-center justify-between border-t border-line bg-paper px-3.5 py-2 text-[0.5625rem] text-ink-400">
                  <span>هر تغییر وضعیت در سابقهٔ سفارش ثبت می‌شود.</span>
                  <span className="hidden sm:inline">نمونهٔ داده · بدون اتصال به حساب واقعی</span>
                </footer>
              </section>
            ) : null}

            {view === "transactions" ? (
              <div className="mt-3 grid gap-3 xl:grid-cols-12">
                <section className="border border-line bg-sheet xl:col-span-8">
                  <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3.5 py-2.5">
                    <h3 className="text-[0.75rem] font-bold text-ink-950">سابقهٔ تراکنش‌ها</h3>
                    <span className="text-[0.5625rem] text-ink-400">امروز · ۱۳ آذر</span>
                  </header>
                  <div className="overflow-x-auto scroll-thin">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th scope="col">شناسه</th>
                          <th scope="col">نوع</th>
                          <th scope="col">مبلغ (م.ت)</th>
                          <th scope="col">وضعیت</th>
                          <th scope="col">
                            <span className="sr-only">جزئیات</span>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {transactionRows.map((item) => (
                          <tr
                            key={item.id}
                            className={selected === item.id ? "bg-brass-50/70" : undefined}
                          >
                            <td className="font-semibold text-ink-950" dir="ltr">
                              {item.id}
                            </td>
                            <td>
                              <span className="inline-flex items-center gap-1.5">
                                {item.direction === "in" ? (
                                  <ArrowDownLeft
                                    className="size-3 text-seal-600"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <ArrowUpRight
                                    className="size-3 text-brass-600"
                                    aria-hidden="true"
                                  />
                                )}
                                {item.type}
                              </span>
                            </td>
                            <td className="font-semibold text-ink-900">{amount(item.amount)}</td>
                            <td>
                              <span
                                className={`inline-block border px-1.5 py-0.5 text-[0.5625rem] font-medium ${TONES[item.tone]}`}
                              >
                                {item.status}
                              </span>
                            </td>
                            <td>
                              <button
                                type="button"
                                onClick={() => setSelected(item.id)}
                                aria-pressed={selected === item.id}
                                aria-label={`جزئیات تراکنش ${item.id}`}
                                className="border border-line px-1.5 py-0.5 text-[0.5625rem] font-medium text-ink-600 transition-colors hover:border-seal-500 hover:text-seal-700"
                              >
                                جزئیات
                              </button>
                            </td>
                          </tr>
                        ))}
                        {transactionRows.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="py-8 text-center text-ink-400">
                              تراکنشی با این عبارت پیدا نشد.
                            </td>
                          </tr>
                        ) : null}
                      </tbody>
                    </table>
                  </div>
                </section>

                <aside className="border border-line bg-sheet xl:col-span-4">
                  <header className="flex items-center justify-between border-b border-line px-3.5 py-2.5">
                    <h3 className="text-[0.75rem] font-bold text-ink-950">جزئیات تراکنش</h3>
                    {selectedTransaction ? (
                      <button
                        type="button"
                        onClick={() => setSelected(null)}
                        aria-label="بستن جزئیات"
                        className="text-ink-300 transition-colors hover:text-ink-900"
                      >
                        <X className="size-3.5" aria-hidden="true" />
                      </button>
                    ) : null}
                  </header>

                  {selectedTransaction ? (
                    <div className="p-3.5">
                      <p className="text-[0.5625rem] text-ink-400">شناسه</p>
                      <p className="mt-0.5 text-[0.875rem] font-bold text-ink-950" dir="ltr">
                        {selectedTransaction.id}
                      </p>

                      <dl className="mt-3 divide-y divide-line-faint border-y border-line-faint">
                        {[
                          { label: "نوع", value: selectedTransaction.type },
                          { label: "مبلغ", value: `${amount(selectedTransaction.amount)} م.ت` },
                          { label: "ساعت ثبت", value: selectedTransaction.date },
                          { label: "مسیر کنترل", value: selectedTransaction.rail },
                        ].map((row) => (
                          <div
                            key={row.label}
                            className="flex items-baseline justify-between gap-3 py-2"
                          >
                            <dt className="text-[0.5625rem] text-ink-400">{row.label}</dt>
                            <dd className="text-[0.625rem] font-medium text-ink-800">{row.value}</dd>
                          </div>
                        ))}
                      </dl>

                      <ol className="mt-4 space-y-2.5">
                        {["ثبت اولیه", "اعتبارسنجی خودکار", "بازبینی مدیریتی"].map(
                          (step, index) => (
                            <li key={step} className="flex items-center gap-2">
                              <span
                                aria-hidden="true"
                                className={[
                                  "flex size-3.5 items-center justify-center rounded-full border text-[0.4375rem] font-bold",
                                  index < 2
                                    ? "border-seal-600 bg-seal-600 text-paper"
                                    : "border-line-strong bg-paper text-ink-400",
                                ].join(" ")}
                              >
                                {fa(index + 1)}
                              </span>
                              <span
                                className={
                                  index < 2
                                    ? "text-[0.625rem] font-medium text-ink-800"
                                    : "text-[0.625rem] text-ink-400"
                                }
                              >
                                {step}
                              </span>
                              <span className="ms-auto text-[0.5rem] text-ink-300">
                                {index < 2 ? "انجام شد" : "در انتظار"}
                              </span>
                            </li>
                          ),
                        )}
                      </ol>
                    </div>
                  ) : (
                    <p className="p-3.5 text-[0.625rem] leading-6 text-ink-400">
                      برای دیدن سابقهٔ کنترل و وضعیت، یکی از تراکنش‌ها را انتخاب کنید.
                    </p>
                  )}
                </aside>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-paper px-3 py-2 text-[0.5rem] text-ink-400 sm:px-4">
        <span>پیش‌نمایش تعاملی از محیط سامانه — داده‌ها نمونه هستند.</span>
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className="size-1 bg-seal-500" />
          بدون اتصال به حساب بانکی
        </span>
      </div>
    </div>
  );
}
