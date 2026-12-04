import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";

export function PageHeader({
  title,
  description,
  eyebrow,
  breadcrumbs,
}: {
  title: string;
  description?: string | null;
  eyebrow?: string | null;
  breadcrumbs: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden border-b border-line-strong bg-sheet">
      <div
        aria-hidden="true"
        className="guilloche absolute inset-x-0 top-0 h-14 opacity-[0.07]"
      />

      <div className="container-page relative py-9 lg:py-12">
        <Breadcrumbs items={breadcrumbs} />

        <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="max-w-3xl lg:col-span-9">
            {eyebrow ? (
              <p className="flex items-center gap-2.5 text-[0.6875rem] font-semibold text-seal-700">
                <span aria-hidden="true" className="size-1.5 bg-brass-500" />
                {eyebrow}
              </p>
            ) : null}

            <h1 className="mt-3 text-title font-extrabold tracking-[-0.024em] text-ink-950">
              {title}
            </h1>

            {description ? (
              <p className="mt-4 max-w-2xl text-lead text-ink-500">{description}</p>
            ) : null}
          </div>

          <div className="hidden border-s border-line ps-5 lg:col-span-3 lg:block">
            <p className="micro-label text-ink-300" dir="ltr">
              SELLERBOT / PUBLIC SITE
            </p>
            <dl className="mt-3 space-y-1.5 text-[0.625rem]">
              <div className="flex items-baseline justify-between gap-2">
                <dt className="text-ink-400">وضعیت</dt>
                <dd className="flex items-center gap-1.5 font-medium text-seal-700">
                  <span aria-hidden="true" className="size-1 bg-seal-500" />
                  نسخهٔ عمومی
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <dt className="text-ink-400">نوع سند</dt>
                <dd className="font-medium text-ink-700">معرفی و مستندات</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
