import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Seller Bot — سامانه مدیریت فروشندگان و معاملات امتیاز و تسهیلات بانکی";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadFont(): Promise<ArrayBuffer> {
  const buffer = await readFile(
    join(process.cwd(), "public/fonts/YekanBakh-SemiBold.ttf"),
  );
  return buffer.buffer.slice(
    buffer.byteOffset,
    buffer.byteOffset + buffer.byteLength,
  ) as ArrayBuffer;
}

export default async function OpenGraphImage() {
  const fontData = await loadFont();

  const rows = [
    { label: "فروشنده", value: "پروفایل ثبت‌شده" },
    { label: "ظرفیت", value: "کنترل‌شده" },
    { label: "رسید", value: "در بازبینی" },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#F2F4EE",
          padding: "54px 64px 48px",
          fontFamily: "Yekan Bakh",
          direction: "rtl",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #141F19",
            paddingBottom: 18,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 38,
                height: 38,
                backgroundColor: "#141F19",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 18,
                  height: 22,
                  backgroundColor: "#F2F4EE",
                  display: "flex",
                }}
              />
            </div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 600,
                color: "#141F19",
                letterSpacing: 0.3,
              }}
            >
              SellerBot
            </div>
          </div>
          <div style={{ fontSize: 18, color: "#4C6154" }}>
            دفتر عملیات تسهیلات بانکی
          </div>
        </div>

        <div style={{ display: "flex", flex: 1, gap: 44, paddingTop: 40 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              flex: 1,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  fontSize: 54,
                  fontWeight: 600,
                  color: "#141F19",
                  lineHeight: 1.32,
                  maxWidth: 640,
                }}
              >
                مدیریت معاملات امتیاز و تسهیلات بانکی
              </div>
              <div
                style={{
                  fontSize: 24,
                  color: "#4C6154",
                  lineHeight: 1.75,
                  marginTop: 20,
                  maxWidth: 620,
                }}
              >
                ثبت سفارش، مدیریت فروشندگان و بازبینی مستندات در یک جریان کاری
                قابل پیگیری
              </div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              {["کنترل ظرفیت", "اعتبارسنجی شبا", "بازبینی مدیریتی"].map((chip) => (
                <div
                  key={chip}
                  style={{
                    display: "flex",
                    padding: "8px 16px",
                    border: "1px solid #BFC9BA",
                    backgroundColor: "#FBFCF8",
                    color: "#4C6154",
                    fontSize: 18,
                  }}
                >
                  {chip}
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              width: 336,
              display: "flex",
              flexDirection: "column",
              border: "1px solid #BFC9BA",
              backgroundColor: "#FBFCF8",
              padding: "18px 20px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px dashed #BFC9BA",
                paddingBottom: 12,
                fontSize: 16,
                color: "#141F19",
              }}
            >
              <span style={{ fontWeight: 600 }}>برگهٔ سفارش</span>
              <span style={{ color: "#86938A", fontSize: 14 }}>نمونهٔ ۰۱۴</span>
            </div>

            {rows.map((row) => (
              <div
                key={row.label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  borderBottom: "1px solid #E7EBE2",
                  padding: "13px 0",
                }}
              >
                <span style={{ fontSize: 14, color: "#86938A" }}>{row.label}</span>
                <span style={{ fontSize: 15, color: "#2A3E34" }}>{row.value}</span>
              </div>
            ))}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                marginTop: 22,
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  flex: 1,
                  paddingInlineEnd: 18,
                }}
              >
                <span style={{ fontSize: 13, color: "#86938A" }}>امضای مدیر</span>
                <div
                  style={{
                    borderBottom: "1px dashed #BFC9BA",
                    marginTop: 26,
                    display: "flex",
                  }}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 78,
                  height: 78,
                  borderRadius: 9999,
                  border: "2px solid #1B4E73",
                  color: "#1B4E73",
                  fontSize: 12,
                }}
              >
                <span>مهر تأیید</span>
                <span style={{ fontSize: 10, opacity: 0.7 }}>نمونه</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Yekan Bakh", data: fontData, weight: 600, style: "normal" }],
    },
  );
}
