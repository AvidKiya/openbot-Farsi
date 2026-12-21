import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/marketplace";

export const messages = {
  "error.marketplace.timezoneInvalid": "منطقهٔ زمانی محلی معتبر نیست.",
  "error.marketplace.installedAgentMissing": "عامل نصب‌شده دیگر وجود ندارد.",
  "error.marketplace.differentListing": "این عامل محلی از فهرست عامل دیگری در بازارچه نصب شده است.",
  "error.marketplace.marketplaceAvatarInvalid": "تصویر عامل در بازارچه معتبر نیست.",
  "error.marketplace.shareCardInvalid": "کارت اشتراک‌گذاری معتبر نیست.",
  "error.marketplace.cannotPublish": "این عامل را نمی‌توان منتشر کرد.",
  "error.marketplace.templateName": {
    one: "برای این عامل نامی با طولی از 1 تا {count} نویسه بگذارید.",
    other: "برای این عامل نامی با طولی از 1 تا {count} نویسه بگذارید.",
  },
  "error.marketplace.templateRole": {
    one: "توضیح نقش بیش از {count} نویسه است. آن را کوتاه‌تر کنید.",
    other: "توضیح نقش بیش از {count} نویسه است. آن را کوتاه‌تر کنید.",
  },
  "error.marketplace.templateNoInstructions": "پیش از انتشار، برای این عامل دستورالعمل اضافه کنید.",
  "error.marketplace.templateInstructions": {
    one: "دستورالعمل‌ها بیش از {count} نویسه‌اند. آن‌ها را کوتاه‌تر کنید.",
    other: "دستورالعمل‌ها بیش از {count} نویسه‌اند. آن‌ها را کوتاه‌تر کنید.",
  },
  "error.marketplace.templateAvatar": "تصویر این عامل معتبر نیست. آن را دوباره از تنظیمات عامل انتخاب کنید.",
  "error.marketplace.templateSkills": {
    one: "یک عامل می‌تواند حداکثر {count} مهارت منتشر کند. چند مورد را حذف کنید.",
    other: "یک عامل می‌تواند حداکثر {count} مهارت منتشر کند. چند مورد را حذف کنید.",
  },
  "error.marketplace.templateLocalSkills": {
    one: "یک عامل می‌تواند حداکثر {count} مهارت محلی منتشر کند. چند مورد را حذف کنید.",
    other: "یک عامل می‌تواند حداکثر {count} مهارت محلی منتشر کند. چند مورد را حذف کنید.",
  },
  "error.marketplace.templateSkill": "مهارت «{name}» را نمی‌توان منتشر کرد. نام و فایل SKILL.md آن را بررسی کنید.",
  "error.marketplace.templateRoutines": {
    one: "یک عامل می‌تواند حداکثر {count} روتین منتشر کند. چند مورد را حذف کنید.",
    other: "یک عامل می‌تواند حداکثر {count} روتین منتشر کند. چند مورد را حذف کنید.",
  },
  "error.marketplace.templateRoutine": {
    one: "روتین «{name}» باید نامی حداکثر {count} نویسه‌ای و یک دستورالعمل داشته باشد.",
    other: "روتین «{name}» باید نامی حداکثر {count} نویسه‌ای و یک دستورالعمل داشته باشد.",
  },
  "error.marketplace.templateRoutineNoName": "بدون نام",
  "error.marketplace.templateTooLarge":
    "این عامل برای انتشار بیش از حد بزرگ است. دستورالعمل‌ها، مهارت‌ها یا روتین‌هایش را کوتاه‌تر کنید.",
  "error.marketplace.linkInvalid": "پیوند عامل معتبر نیست.",
  "error.marketplace.changedSinceOpened":
    "این عامل پس از بازکردن تغییر کرده است. برای دیدن نسخهٔ تازه، پیوند را دوباره باز کنید.",
  "error.marketplace.avatarInvalid": "تصویر عامل معتبر نیست.",
  "error.marketplace.secretInName": "پیش از انتشار، اطلاعات محرمانه یا نشانی ایمیل را از نام حذف کنید.",
  "error.marketplace.secretInTitle": "پیش از انتشار، اطلاعات محرمانه یا نشانی ایمیل را از عنوان حذف کنید.",
  "error.marketplace.secretInInstructions":
    "پیش از انتشار، اطلاعات محرمانه یا نشانی ایمیل را از دستورالعمل‌ها حذف کنید.",
  "error.marketplace.secretInRoutine": "پیش از انتشار، اطلاعات محرمانه یا نشانی ایمیل را از روتین «{name}» حذف کنید.",
  "error.marketplace.secretInSkill": "پیش از انتشار، اطلاعات محرمانه یا نشانی ایمیل را از مهارت «{name}» حذف کنید.",
  "error.marketplace.savedSecretInName":
    "یک کلمه در نام یک رمز عبور یا رمز دیگری است که OpenBot نگه می‌دارد یا حاوی آن است. آن کلمه یا آن راز را تغییر دهید، سپس دوباره منتشر کنید.",
  "error.marketplace.savedSecretInTitle":
    "یک کلمه در عنوان یک رمز عبور یا رمز دیگری است که OpenBot نگه می‌دارد یا حاوی آن است. آن کلمه یا آن راز را تغییر دهید، سپس دوباره منتشر کنید.",
  "error.marketplace.savedSecretInInstructions":
    "یک کلمه در دستورالعمل‌ها یک رمز عبور یا رمز دیگری است که OpenBot نگه می‌دارد یا حاوی آن است. آن کلمه یا آن راز را تغییر دهید، سپس دوباره منتشر کنید.",
  "error.marketplace.savedSecretInRoutine":
    'یک کلمه در روتین "{name}" رمز عبور یا رمز دیگری است که OpenBot نگه می‌دارد یا حاوی آن است. آن کلمه یا آن راز را تغییر دهید، سپس دوباره منتشر کنید.',
  "error.marketplace.savedSecretInSkill":
    'کلمه ای در مهارت "{name}" رمز عبور یا رمز دیگری است که OpenBot نگه می‌دارد یا حاوی آن است. آن کلمه یا آن راز را تغییر دهید، سپس دوباره منتشر کنید.',
  "error.marketplace.catalogLoadFailed": "بارگیری بازارچه ناموفق بود. دوباره تلاش کنید.",
  "error.marketplace.templateUnreadable": "خواندن این عامل اشتراکی ممکن نشد. شاید مالک آن را حذف کرده باشد.",
} as const satisfies PartialTranslation<typeof source>;
