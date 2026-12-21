import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/mobile/shared";

export const messages = {
  "mobile.shared.crop.choose": "انتخاب",
  "mobile.shared.crop.label": "برش عکس",
  "mobile.shared.crop.hint": "برای جابه‌جایی عکس بکشید. برای تغییر اندازه، دو انگشت را باز یا بسته کنید.",
  "mobile.shared.splash.loading": "در حال بارگذاری حساب",
  "mobile.shared.photo.openFailed": "بازکردن این عکس ممکن نشد. دوباره تلاش کنید.",
  "mobile.shared.photo.tooLarge": "OpenBot نتوانست این عکس را به‌اندازهٔ کافی کوچک کند. عکس ساده‌تری انتخاب کنید.",
  "mobile.shared.save.changes": "ذخیرهٔ تغییرات",
  "mobile.shared.permission.openSettings": "بازکردن تنظیمات",
  "mobile.shared.permission.notNow": "فعلاً نه",
  "mobile.shared.permission.camera.title": "دسترسی به دوربین خاموش است",
  "mobile.shared.permission.camera.body": "برای اسکن کدها و گرفتن عکس، دوربین OpenBot را در تنظیمات روشن کنید.",
  "mobile.shared.permission.microphone.title": "میکروفون خاموش است",
  "mobile.shared.permission.microphone.body": "برای دیکته کردن و صحبت کردن، میکروفون OpenBot را در تنظیمات روشن کنید.",
  "mobile.shared.permission.photos.title": "دسترسی به عکس‌ها خاموش است",
  "mobile.shared.permission.photos.body":
    "برای ذخیره و پیوست کردن عکس‌ها، دسترسی به عکس‌ها را برای OpenBot در تنظیمات روشن کنید.",
  "mobile.shared.permission.notifications.title": "اعلان‌ها خاموش هستند",
  "mobile.shared.permission.notifications.body":
    "برای دریافت پاسخ و درخواست، اعلان‌ها را برای OpenBot در تنظیمات روشن کنید.",
  "mobile.shared.permission.location.title": "دسترسی به موقعیت خاموش است",
  "mobile.shared.permission.location.body":
    "دسترسی به موقعیت مکانی را برای OpenBot در تنظیمات روشن کنید تا موقعیت مکانی خود را به اشتراک بگذارید.",
  "mobile.shared.unavailable.permissionTitle": "برای نقش شما در دسترس نیست",
  "mobile.shared.unavailable.permissionBody": "از مالک یا سرپرست این سرور بپرسید.",
  "mobile.shared.unavailable.updateTitle": "این سرور به به‌روزرسانی نیاز دارد",
  "mobile.shared.unavailable.updateBody": "OpenBot را در این سرور به‌روزرسانی کنید تا از آن در تلفن خود استفاده کنید.",
  "mobile.shared.unavailable.offlineTitle": "این سرور آفلاین است",
  "mobile.shared.unavailable.offlineBody": "این نشان می‌دهد که سرور وصل می‌شود.",
} as const satisfies PartialTranslation<typeof source>;
