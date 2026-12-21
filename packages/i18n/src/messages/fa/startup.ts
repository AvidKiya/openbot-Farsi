import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "OpenBot شروع نشد",
  "startup.failedBody":
    "{message}\n\nداده‌های محلی شما بازنشانی یا بازنویسی نشدند. برای بازیابی، راهنمای عیب‌یابی را ببینید.",
  "startup.damagedDataBody":
    "داده‌های OpenBot در این رایانه آسیب دیده است و OpenBot نمی‌تواند آن را باز کند. داده‌های محلی شما بازنشانی یا بازنویسی نشده است.\n\nپوشه داده OpenBot را حذف نکنید. قبل از اینکه دوباره امتحان کنید، یک کپی از آن تهیه کنید. اگر OpenBot پس از چندین بار تلاش باز نشود، یک پنجره بازیابی نشان می‌دهد. در آنجا می‌توانید عیب یابی را صادر کنید و فایل را همراه با گزارش خود ارسال کنید.",
  "startup.archiveChangedTitle": "فایل‌های OpenBot تغییر کرده‌اند",
  "startup.archiveChangedBody":
    "برنامه‌ای دیگر فایل OpenBot یعنی app.asar را تغییر داده است. OpenBot اکنون اجرا می‌شود، اما پس از خروج دوباره باز نخواهد شد.\n\nبرای تعمیر OpenBot، آن را دوباره نصب کنید. داده‌های محلی شما باقی می‌مانند.",
  "startup.archiveChangedDownload": "بارگیری OpenBot",
  "startup.filesDamagedBody":
    "برخی از فایل‌های OpenBot آسیب دیده یا گم شده‌اند.\n\nبرای تعمیر OpenBot، آن را دوباره نصب کنید. داده‌های محلی شما باقی می‌ماند.",
  "startup.newerDataUpdatingTitle": "در حال به‌روزرسانی OpenBot",
  "startup.newerDataUpdatingBody":
    "نسخهٔ جدیدتری از OpenBot داده‌های شما را ذخیره کرده است. OpenBot آخرین نسخه را نصب می‌کند و دوباره باز می‌شود.\n\nداده‌های محلی شما بازنشانی یا بازنویسی نشدند.",
  "startup.newerDataTitle": "آخرین نسخهٔ OpenBot را نصب کنید",
  "startup.newerDataBody":
    "نسخهٔ جدیدتری از OpenBot داده‌های شما را ذخیره کرده است و این نسخه ({version}) نمی‌تواند آن‌ها را باز کند. برای دسترسی به داده‌ها، آخرین نسخه را نصب کنید.\n\nداده‌های محلی شما بازنشانی یا بازنویسی نشدند.",
  "startup.newerDataDownload": "بارگیری OpenBot",
  "startup.newerDataGuide": "باز کردن راهنما",
  "startup.newerDataQuit": "خروج",
  "startup.newerDataLoopTitle": "تازه‌ترین OpenBot باز نشد",
  "startup.newerDataLoopBody":
    "نسخه جدیدتر OpenBot داده‌های شما را ذخیره کرده است و این نسخه ({version}) نمی‌تواند آن را باز کند. OpenBot {loopVersion} قبل از اینکه چندین بار پشت سر هم باز شود متوقف شد، بنابراین دوباره نصب نمی‌شود.\n\nزمانی که نسخه جدیدتر از {loopVersion} موجود است، آن را نصب کنید. برای دریافت کمک، راهنما را باز کنید.\n\nداده‌های محلی شما بازنشانی یا بازنویسی نشده است.",
  "startup.newerDataReleases": "نمایش نسخه‌ها",
  "startup.windowBlockedTitle": "OpenBot نتوانست پنجرهٔ خود را باز کند",
  "startup.windowBlockedBody":
    "نرم افزار امنیتی این رایانه احتمالاً پنجره OpenBot را متوقف کرده است. آخرین نسخه OpenBot را نصب کنید، سپس آن را دوباره شروع کنید. اگر OpenBot همچنان باز نمی‌شود، OpenBot.exe را به عنوان یک برنامه قابل اعتماد در نرم افزار امنیتی خود اضافه کنید. Smart App Control در Windows Security هیچ تنظیمی برای این کار ندارد.\n\nداده‌های محلی شما بازنشانی یا بازنویسی نشده است.",
  "startup.windowBlockedUpdatingBody":
    "نرم افزار امنیتی این رایانه احتمالاً پنجره OpenBot را متوقف کرده است. OpenBot آخرین نسخه را نصب می‌کند و سپس دوباره باز می‌شود.\n\nداده‌های محلی شما بازنشانی یا بازنویسی نشده است.",
  "startup.recoveryWindowTitle": "بازیابی OpenBot",
  "startup.recoveryTitle": "OpenBot باز نشد",
  "startup.recoveryBody": {
    one: "OpenBot {version} {count} بار پیاپی پیش از باز شدن متوقف شد. داده‌های محلی شما بازنشانی یا بازنویسی نشده است.",
    other:
      "OpenBot {version} قبل از باز شدن، {count} بار متوالی متوقف شد. داده‌های محلی شما بازنشانی یا بازنویسی نشده است.",
  },
  "startup.recoveryHint":
    "دوباره امتحان کنید یا آخرین نسخه باز شده را نصب کنید. برای دریافت راهنمایی، عیب‌یابی را صادر کنید و فایل را همراه با گزارش خود ارسال کنید.",
  "startup.recoveryHintLatest":
    "OpenBot نسخه قبلی را پیدا نکرد که بتواند داده‌های شما را باز کند. دوباره امتحان کنید یا آخرین نسخه را نصب کنید. برای دریافت راهنمایی، عیب‌یابی را صادر کنید و فایل را همراه با گزارش خود ارسال کنید.",
  "startup.recoveryHintDamagedData":
    "داده‌های OpenBot در این رایانه آسیب دیده است. نسخه دیگری از OpenBot نمی‌تواند آن را باز کند. پوشه داده را حذف نکنید: آن را باز کنید و یک کپی بگیرید. سپس عیب یابی را صادر کنید و فایل را همراه با گزارش خود ارسال کنید.",
  "startup.recoveryRetry": "تلاش دوباره",
  "startup.recoveryPreviousVersion": "بارگیری نسخهٔ قبلی",
  "startup.recoveryLatestVersion": "بارگیری تازه‌ترین نسخه",
  "startup.recoveryExportDiagnostics": "استخراج اطلاعات تشخیصی",
  "startup.recoveryOpenDataFolder": "باز کردن پوشهٔ داده",
  "startup.recoveryQuit": "خروج",
  "startup.recoveryDiagnosticsSaved": "فایل تشخیصی ذخیره شد.",
  "startup.recoveryActionFailed": "OpenBot نمی‌تواند این عمل را انجام دهد.",
  "startup.databaseCheckTitle": "در حال بررسی پایگاه داده",
  "startup.databaseCheckBody":
    "OpenBot داده‌های شما را قبل از باز شدن بررسی می‌کند. با یک پایگاه داده بزرگ، این می‌تواند چند دقیقه طول بکشد.",
} as const satisfies PartialTranslation<typeof source>;
