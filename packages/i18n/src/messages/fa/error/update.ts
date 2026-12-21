import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "به‌روزرسانی‌ها در نسخه‌های دسکتاپ نصب‌شده در دسترس‌اند.",
  "error.update.notReady": "به‌روزرسانی برای نصب آماده نیست.",
  "error.update.restartFailed": "OpenBot نتوانست برای نصب به‌روزرسانی دوباره راه‌اندازی شود.",
  "error.update.downloadStalled": "بارگیری به‌روزرسانی دیگر پاسخ نمی‌دهد. دوباره تلاش کنید.",
  "error.update.downloadStopped": "دانلود آپدیت متوقف شد. اتصال اینترنت را بررسی کنید، سپس دوباره امتحان کنید.",
  "error.update.installFailed": "نصب به‌روزرسانی ناموفق بود. از OpenBot خارج شوید، آن را دوباره باز کنید و تلاش کنید.",
  "error.update.notInstalled": "آخرین راه اندازی مجدد به‌روزرسانی را نصب نکرد. برای امتحان دوباره راه اندازی مجدد کنید.",
  "error.update.notInstalledAgain":
    "آپدیت دوباره نصب نشد. راه اندازی مجدد کنید تا صفحه دانلود باز شود و OpenBot را از آنجا نصب کنید.",
  "error.update.needsAdministrator":
    "OpenBot نمی‌تواند به تنهایی به‌روزرسانی را نصب کند، زیرا macOS برای جایگزینی OpenBot یک رمز عبور مدیر می‌خواهد. در این رایانه روی Restart کلیک کنید، سپس رمز عبور را وارد کنید.",
  "error.update.downloadFailed": "بارگیری به‌روزرسانی ناموفق بود. دوباره تلاش کنید.",
  "error.update.signatureNotConfirmed":
    "OpenBot نتوانست به‌روزرسانی را تأیید کند. دوباره امتحان کنید. اگر این خطا ادامه داشت، OpenBot را از openbot.run/download دانلود کنید.",
  "error.update.checkFailed": "بررسی به‌روزرسانی‌ها ناموفق بود. دوباره تلاش کنید.",
  "error.update.checkStalled": "بررسی به‌روزرسانی دیگر پاسخ نمی‌دهد. دوباره تلاش کنید.",
  "error.update.checkOffline": "دسترسی به سرویس به‌روزرسانی ممکن نشد. اتصال اینترنت را بررسی و دوباره تلاش کنید.",
  "error.update.checkUnavailable": "سرویس به‌روزرسانی پاسخ نداد. OpenBot چند دقیقهٔ دیگر خودکار دوباره تلاش می‌کند.",
  "error.update.checkNoRelease":
    "برای این سکو به‌روزرسانی منتشرشده‌ای پیدا نشد. OpenBot چند دقیقهٔ دیگر خودکار دوباره تلاش می‌کند.",
  "error.update.managedByNix": "Nix به‌روزرسانی‌های این نسخهٔ OpenBot را نصب می‌کند. آن را با Nix به‌روز کنید.",
  "error.update.managedByHost":
    "به‌روزرسانی‌های این Mac را میزبان نصب می‌کند. به‌روزرسانی تا اجرای کار نگه‌داری میزبان آماده می‌ماند.",
  "error.update.siblingSession":
    "هنوز نشست دیگری از OpenBot با این برنامه در حال اجراست. ابتدا OpenBot را در همهٔ حساب‌های کاربری دیگر macOS متوقف کنید و سپس دوباره به‌روزرسانی را نصب کنید.",
  "error.update.siblingSessionSameAccount":
    "هنوز پردازهٔ دیگری از OpenBot در این حساب کاربری در حال اجراست. از آن خارج شوید و سپس دوباره به‌روزرسانی را نصب کنید.",
  "error.update.siblingCheckFailed": "بررسی نشست‌های دیگر OpenBot ممکن نشد. پیش از نصب دوباره تلاش کنید.",
  "error.update.readOnlyLocation":
    "OpenBot نمی‌تواند به‌روزرسانی‌ها را از این مکان نصب کند. از OpenBot خارج شوید. در Finder، OpenBot را به پوشه Applications بکشید (اگر قبلاً آنجاست، آن را به بیرون بکشید و دوباره داخل کنید). سپس OpenBot را باز کنید و دوباره آپدیت را نصب کنید.",
  "error.update.appImageMissing":
    "OpenBot نمی‌تواند به‌روزرسانی را نصب کند زیرا فایل AppImage آن جابجا شده، نام آن تغییر کرده یا جایگزین شده است. از OpenBot خارج شوید، سپس فایل AppImage را دوباره باز کنید.",
  "error.update.appImageReadOnly":
    "OpenBot نمی‌تواند به‌روزرسانی‌ها را در پوشه فایل AppImage خود نصب کند. از OpenBot خارج شوید، فایل AppImage را به پوشه ای در پوشه اصلی خود منتقل کنید، سپس آن را باز کنید و دوباره به‌روزرسانی را نصب کنید.",
  "error.update.remoteDisabled": "به‌روزرسانی از سوی مدیران سرور در این رایانه خاموش است.",
  "error.update.restartStarted": "OpenBot برای نصب به‌روزرسانی در حال راه‌اندازی دوباره است.",
  "error.update.alreadyRestarting": "OpenBot همین حالا هم در حال راه‌اندازی دوباره است.",
} as const satisfies PartialTranslation<typeof source>;
