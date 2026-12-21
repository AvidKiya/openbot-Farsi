import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/preview";

export const messages = {
  "preview.panel.label": "پیش‌نمایش فایل",
  "preview.panel.resize": "تغییر اندازهٔ پیش‌نمایش فایل",
  "preview.panel.copy": "کپی متن فایل",
  "preview.panel.openExternally": "باز کردن فایل در برنامه‌ای دیگر",
  "preview.panel.download": "بارگیری فایل",
  "preview.panel.reveal": "نمایش فایل در Finder",
  "preview.panel.transfer.title": "در حال بارگیری از سرور",
  "preview.panel.transfer.speed": "{size}/ثانیه",
  "preview.panel.transfer.timeLeft": "{time} باقی مانده",
  "preview.panel.close": "بستن پیش‌نمایش فایل",
  "preview.panel.back": "بازگشت",
  "preview.panel.rawMarkdown": "نمایش متن Markdown",
  "preview.panel.rawHtml": "نمایش متن HTML",
  "preview.panel.wrapLines": "شکستن خط‌های بلند",
  "preview.folder.empty": "این پوشه خالی است.",
  "preview.folder.truncated": "فقط {limit} مورد اول نمایش داده می‌شود.",
  "preview.truncated": "پیش‌نمایش پس از {limit} نویسه کوتاه شده است.",
  "preview.unavailable": "پیش‌نمایش در دسترس نیست.",
  "preview.unsupported.title": "پیش‌نمایش در دسترس نیست",
  "preview.unsupported.description": "این فایل را می‌توان با برنامهٔ پیش‌فرض باز کرد.",
  "preview.unsupported.openExternally": "باز کردن در برنامه‌ای دیگر",
  "preview.tooLarge.title": "فایل برای پیش‌نمایش خیلی بزرگ است",
  "preview.tooLarge.description":
    "پیش نمایش‌ها در 100 مگابایت متوقف می‌شوند. می‌توانید این فایل را در برنامه پیش فرض آن باز کنید.",
  "preview.spreadsheet.readFailed": "خواندن این صفحه‌گسترده ممکن نشد.",
  "preview.spreadsheet.tooLarge":
    "این صفحه گسترده برای پیش نمایش بیش از حد بزرگ است. فایل را باز یا دانلود کنید تا همه آن را ببینید.",
  "preview.spreadsheet.truncated": "پیش‌نمایش به {rows} ردیف و {columns} ستون اول محدود است.",
  "preview.spreadsheet.editCell": "ویرایش سلول {cell}",
  "preview.spreadsheet.readCellFailed": "خواندن این سلول ممکن نشد.",
  "preview.spreadsheet.saveCellFailed": "ذخیرهٔ این سلول ممکن نشد.",
  "preview.document.readFailed": "خواندن این سند ممکن نشد.",
  "preview.document.empty": "این سند متنی برای نمایش ندارد.",
  "preview.document.truncated": "پیش نمایش محدود به قسمت اول سند است.",
} as const satisfies PartialTranslation<typeof source>;
