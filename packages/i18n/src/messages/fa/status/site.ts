import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/site";

export const messages = {
  "status.site.protectedTitle": "صفحهٔ محافظت‌شده",
  "status.site.passwordPrompt": "این صفحه به گذرواژه نیاز دارد.",
  "status.site.passwordLabel": "گذرواژهٔ صفحه",
  "status.site.open": "بازکردن",
  "status.site.wrongPassword": "گذرواژه درست نیست.",
  "status.site.unsupported": "این مرورگر نمی‌تواند این صفحه را باز کند.",
  "status.site.showPassword": "نمایش گذرواژه",
  "status.site.hidePassword": "پنهان کردن گذرواژه",
  "status.site.encryptedNote": "این صفحه رمزگذاری شده است. فقط رمز عبور می‌تواند آن را باز کند.",
  "status.site.publishDashboard": "آخرین نسخه «{title}» را برای هر کسی که پیوند را دارد منتشر کنید؟",
  "status.site.publishLockedDashboard": "آخرین نسخه «{title}» با رمز عبور منتشر شود؟",
  "status.site.stopDashboard": "انتشار «{title}» متوقف شود؟",
  "status.site.deleteDashboard": "«{title}» برای همه اعضا حذف شود؟ شما نمی‌توانید این کار را لغو کنید.",
} as const satisfies PartialTranslation<typeof source>;
