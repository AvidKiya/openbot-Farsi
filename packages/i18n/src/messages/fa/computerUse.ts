import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/computerUse";

export const messages = {
  "computerUse.permission.screenRecording.title": "ضبط صفحه‌نمایش",
  "computerUse.permission.screenRecording.description": "به OpenBot اجازه می‌دهد پنجره‌های برنامه را ببیند.",
  "computerUse.permission.screenRecording.stillMissing":
    "اگر سوئیچ از قبل روشن است، OpenBot را از Screen & System Audio Recording با - حذف کنید و دوباره آن را اضافه کنید. سپس OpenBot را مجددا راه اندازی کنید.",
  "computerUse.permission.screenRecording.pane": "ضبط صفحه‌نمایش و صدای سیستم",
  "computerUse.permission.accessibility.title": "دسترس‌پذیری",
  "computerUse.permission.accessibility.description": "به OpenBot اجازه می‌دهد کلیک و تایپ کند.",
  "computerUse.permission.accessibility.stillMissing":
    "اگر سوئیچ از قبل روشن است، OpenBot را از Accessibility با - حذف کنید و دوباره آن را اضافه کنید.",
  "computerUse.permission.accessibility.pane": "دسترس‌پذیری",
  "computerUse.error.check": "بررسی Computer Use برای OpenBot ممکن نشد.",
  "computerUse.error.openSettings": "بازکردن System Settings برای OpenBot ممکن نشد.",
  "computerUse.error.startDriver": "راه‌اندازی درایور Computer Use برای OpenBot ممکن نشد.",
  "computerUse.checkAgain": "بررسی دوباره",
  "computerUse.checking": "در حال بررسی Computer Use",
  "computerUse.unavailable.title": "Computer Use هنوز در دسترس نیست",
  "computerUse.permissions.title": "مجوزهای سیستم",
  "computerUse.permissions.description": "مجوزها را macOS مدیریت می‌کند.",
  "computerUse.browserProfileAccess.title": "استفاده از پروفایل‌های واردشده در مرورگر",
  "computerUse.browserProfileAccess.description":
    "همهٔ عامل‌های دارای Computer Use روی این رایانه می‌توانند با دیباگ از راه دور به حساب‌های شما در Chrome و سایر مرورگرهای پشتیبانی‌شده دسترسی پیدا کنند. تغییر این تنظیم، Computer Use را دوباره راه‌اندازی می‌کند.",
  "computerUse.ready.title": "Computer Use آماده است",
  "computerUse.ready.description":
    "OpenBot می‌تواند برنامه‌های این رایانه را ببیند و با آن‌ها کار کند. این سیستم مجوز دیگری نمی‌خواهد.",
  "computerUse.limited.title": "Computer Use در این دسکتاپ محدود است",
  "computerUse.openSettingsFailed.title": "بازکردن System Settings ممکن نشد",
  "computerUse.restartRequired.title": "راه‌اندازی مجدد لازم است",
  "computerUse.restartRequired.description":
    "macOS همچنان کلیک‌ها و تایپ کردن را مسدود می‌کند. اگر پس از راه‌اندازی مجدد، OpenBot را از Accessibility حذف کرده و دوباره اضافه کنید.",
  "computerUse.restartRequired.action": "راه‌اندازی دوبارهٔ OpenBot",
  "computerUse.compact.title": "فعال‌کردن Computer Use",
  "computerUse.compact.description": "به OpenBot اجازه دهید برنامه‌های این رایانه را ببیند و با آن‌ها کار کند.",
  "computerUse.granted": "اعطا شد",
  "computerUse.opening": "در حال بازکردن…",
  "computerUse.manage": "مدیریت",
  "computerUse.grant": "اعطای مجوز",
  "computerUse.manageLabel": "مدیریت {permission}",
  "computerUse.grantLabel": "اعطای {permission}",
  "computerUse.help.title": "روشن‌کردن {permission}",
  "computerUse.help.enabled": "{permission} روشن است",
  "computerUse.help.enableApp": "سوئیچ کنار {name} را روشن کنید.",
  "computerUse.help.ifMissing": "اگر از دست رفته است، برنامه را به لیست بکشید.",
  "computerUse.help.select": "{shortcut} را برای انتخاب یک منطقه فشار دهید.",
  "computerUse.help.reopen": "اگر macOS درخواست کرد، خارج شوید و {name} را دوباره باز کنید.",
  "computerUse.help.dragLabel": "{name} را به System Settings بکشید، یا برای نمایش در Finder فشار دهید",
  "computerUse.help.showInFinder": "نمایش در Finder",
  "computerUse.help.revealFailed": "نمایش برنامه در Finder ممکن نشد.",
  "computerUse.help.dragFailed": "کشیدن برنامه ممکن نشد.",
  "computerUse.highlight.working": "OpenBot در {title} کار می‌کند",
} as const satisfies PartialTranslation<typeof source>;
