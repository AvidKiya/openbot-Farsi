import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/mobile/share";

export const messages = {
  "mobile.share.signInTitle": "برای اشتراک‌گذاری وارد شوید",
  "mobile.share.signInDescription":
    "کد QR را در OpenBot در رایانه خود اسکن کنید. سپس می‌توانید عامل یا کانالی را انتخاب کنید که آنچه را به اشتراک گذاشته‌اید دریافت می‌کند.",
  "mobile.share.reading": "در حال خواندن محتوای اشتراک‌گذاشته‌شده…",
  "mobile.share.readFailedTitle": "خواندن محتوای اشتراکی ممکن نشد",
  "mobile.share.readFailed": "OpenBot نتوانست محتوای اشتراک‌گذاشته‌شده را بخواند. دوباره آن را به‌اشتراک بگذارید.",
  "mobile.share.content": "برای اشتراک‌گذاری",
  "mobile.share.footer": "این محتوا در کادر پیام گفت‌وگو قرار می‌گیرد. تا وقتی آن را ارسال نکنید، چیزی فرستاده نمی‌شود.",
  "mobile.share.sendFooter": "OpenBot این را می‌فرستد، سپس گفت‌وگو را باز می‌کند.",
  "mobile.share.lastUsed": "آخرین‌بار استفاده‌شده",
  "mobile.share.noAgents": "عامل یا کانالی نیست",
  "mobile.share.chooseAgent": "انتخاب یک گفت‌وگو",
  "mobile.share.action": "اشتراک‌گذاری با {name}",
  "mobile.share.extension.send": "ارسال",
  "mobile.share.extension.footer": "OpenBot اکنون این را ارسال می‌کند. برنامه باز نمی‌شود.",
  "mobile.share.extension.message": "افزودن یک پیام",
  "mobile.share.extension.sending": "در حال ارسال به {name}…",
  "mobile.share.extension.sent": "برای {name} ارسال شد",
  "mobile.share.extension.failed": "OpenBot نتوانست این محتوا را بفرستد. برای ارسال، برنامه را باز کنید.",
  "mobile.share.extension.unconfirmed": "سرور دریافت پیام را تأیید نکرد. پیش از ارسال دوباره، گفت‌وگو را بررسی کنید.",
  "mobile.share.extension.openApp": "باز کردن OpenBot",
} as const satisfies PartialTranslation<typeof source>;
