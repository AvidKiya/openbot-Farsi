import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.registered": "این OpenBot برای دسترسی WebRTC ثبت شد.",
  "status.host.keyRotated": "کلید سرور تغییر کرد. دستگاه‌های جفت‌شده همچنان جفت‌شده می‌مانند.",
  "status.host.identityUpdated": "هویت سرور به‌روزرسانی شد.",
  "status.host.starting": "در حال راه‌اندازی میزبان WebRTC…",
  "status.host.ready": "این OpenBot برای اتصال‌های WebRTC آماده است.",
  "status.host.readyEmailSubject": "سرور OpenBot شما آماده است",
  "status.host.readyEmailTitle": "سرور شما آماده است",
  "status.host.readyEmailInstructions":
    "با این آدرس ایمیل وارد OpenBot شوید. سپس {name} را از لیست سرور خود انتخاب کنید.",
  "status.host.readyEmailOpen": "رفتن به OpenBot",
  "status.host.readyEmailHelp": "آیا به کمک نیاز دارید؟ به این ایمیل پاسخ دهید.",
  "status.host.readyEmailFooter": "شما این ایمیل را دریافت کرده‌اید زیرا یک سرور سفارشی سفارش داده اید.",
  "status.host.signalLost": "دستگاه‌های دیگر نمی‌توانند اکنون به این OpenBot دسترسی پیدا کنند. دوباره وصل میشه",
  "status.host.stopping": "در حال خصوصی‌کردن این OpenBot…",
  "status.host.private": "این OpenBot خصوصی است.",
  "status.host.removed": "این OpenBot از حساب شما حذف شد. برای اشتراک گذاری مجدد آن را منتشر کنید.",
} as const satisfies PartialTranslation<typeof source>;
