import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/storage";

export const messages = {
  "error.storage.unsupported": "این سرور از ذخیره‌سازی پشتیبانی نمی‌کند.",
  "error.storage.agentMissing": "این عامل وجود ندارد.",
  "error.storage.unreadableFile": "OpenBot نمی‌تواند {path} را بخواند. فایل آسیب دیده است.",
} as const satisfies PartialTranslation<typeof source>;
