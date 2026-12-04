export type FeatureCard = {
  id: string;
  key: string;
  icon: string;
  title: string;
  description: string;
};

export type WorkflowStepView = {
  id: string;
  number: number;
  title: string;
  description: string;
  note: string | null;
};

const features = [
  {
    key: "seller-management",
    icon: "Users",
    title: "مدیریت فروشندگان",
    description:
      "ثبت‌نام فروشنده، پروفایل اختصاصی، کد شناسه و امکان تعلیق یا فعال‌سازی حساب توسط مدیر.",
    order: 1,
  },
  {
    key: "capacity",
    icon: "Gauge",
    title: "مدیریت ظرفیت واگذاری",
    description:
      "تعیین سقف ظرفیت هفتگی برای هر فروشنده و کنترل خودکار ظرفیت آزاد پیش از تخصیص سفارش.",
    order: 2,
  },
  {
    key: "orders",
    icon: "ClipboardList",
    title: "ثبت و مدیریت سفارش‌ها",
    description:
      "ثبت سفارش به‌صورت تکی یا گروهی از فایل اکسل، با پیش‌نمایش و اعتبارسنجی پیش از ایجاد.",
    order: 3,
  },
  {
    key: "workflow",
    icon: "Workflow",
    title: "گردش کار مرحله‌ای",
    description:
      "وضعیت‌های مشخص برای هر سفارش، از صف ارسال تا تأیید نهایی، همراه با تاریخچهٔ رویدادها.",
    order: 4,
  },
  {
    key: "validation",
    icon: "ScanLine",
    title: "اعتبارسنجی هویتی و بانکی",
    description:
      "کنترل ساختار و رقم کنترلی کد ملی و شماره شبا، و یکسان‌سازی ارقام فارسی در ورودی‌ها.",
    order: 5,
  },
  {
    key: "duplicate-receipts",
    icon: "Fingerprint",
    title: "کنترل رسیدهای تکراری",
    description:
      "ثبت اثر انگشت فایل رسید و شناسهٔ درخواست برای تشخیص ارسال مجدد یا سفارش تکراری.",
    order: 6,
  },
  {
    key: "admin-review",
    icon: "UserCheck",
    title: "بازبینی و تأیید مدیریتی",
    description:
      "تأیید رسید فقط پس از مشاهدهٔ تصویر توسط مدیر، با امکان درخواست اصلاح یا ثبت دلیل.",
    order: 7,
  },
  {
    key: "audit",
    icon: "History",
    title: "ثبت و نگهداری سوابق",
    description:
      "نگهداری تاریخچهٔ وضعیت سفارش‌ها و ثبت اقدامات حساس مدیران برای پیگیری بعدی.",
    order: 8,
  },
];

const workflowSteps = [
  {
    number: 1,
    title: "ثبت اطلاعات فروشنده",
    description:
      "فروشنده نام، شماره تماس، ظرفیت هفتگی، نرخ پیشنهادی، مهلت تسویه و شماره شبا را ثبت می‌کند.",
    note: "اعتبارسنجی خودکار",
    order: 1,
  },
  {
    number: 2,
    title: "تعریف شرایط واگذاری",
    description:
      "نرخ کارمزد به‌ازای هر ۱۰۰ میلیون تومان و سقف ظرفیت مشخص می‌شود تا مبنای محاسبهٔ هر سفارش باشد.",
    note: null,
    order: 2,
  },
  {
    number: 3,
    title: "ثبت سفارش و اطلاعات مشتری",
    description:
      "مدیر سفارش را تکی یا از فایل اکسل ثبت می‌کند؛ اطلاعات هویتی و بانکی مشتری در همین مرحله بررسی می‌شود.",
    note: "اعتبارسنجی خودکار",
    order: 3,
  },
  {
    number: 4,
    title: "تخصیص به فروشنده",
    description:
      "سفارش با کنترل ظرفیت آزاد به فروشنده ارسال می‌شود و فروشنده آن را می‌پذیرد یا رد می‌کند.",
    note: "کنترل ظرفیت",
    order: 4,
  },
  {
    number: 5,
    title: "دریافت و بررسی مستندات",
    description:
      "فروشنده تصویر رسید را در همان گفتگو ارسال می‌کند؛ فایل از نظر نوع، اندازه و تکرار بودن بررسی می‌شود.",
    note: "بررسی فایل",
    order: 5,
  },
  {
    number: 6,
    title: "تعیین وضعیت نهایی",
    description:
      "مدیر تصویر رسید را می‌بیند و تأیید یا درخواست اصلاح می‌کند؛ وضعیت نهایی و سررسید تسویه ثبت می‌شود.",
    note: "بازبینی انسانی",
    order: 6,
  },
];

export function listFeatures(): FeatureCard[] {
  return [...features]
    .sort((a, b) => a.order - b.order)
    .map((feature) => ({ ...feature, id: feature.key }));
}

export function listWorkflowSteps(): WorkflowStepView[] {
  return [...workflowSteps]
    .sort((a, b) => a.order - b.order)
    .map((step) => ({
      id: `step-${step.number}`,
      number: step.number,
      title: step.title,
      description: step.description,
      note: step.note,
    }));
}
