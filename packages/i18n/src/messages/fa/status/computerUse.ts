import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/computerUse";

export const messages = {
  "status.computerUse.driverNotStarted": "درایور Computer Use شروع نشد. {reason}",
  "status.computerUse.driverStoppedBeforeAnswer": "درایور Computer Use پیش از پاسخ‌دادن متوقف شد.",
  "status.computerUse.driverNoAnswer": "درایور Computer Use پاسخی نداد. {reason}",
  "status.computerUse.driverStopped": "درایور Computer Use متوقف شد.",
  "status.computerUse.unsupported": "Computer Use در macOS، Windows و Linux در دسترس است.",
  "status.computerUse.driverMissing": "این نسخهٔ OpenBot درایور Computer Use را ندارد.",
  "status.computerUse.inputRefused":
    "در این دسکتاپ، OpenBot نمی‌تواند برنامه‌های دیگر را تایپ یا کلیک کند. برای انجام وظایف در وب سایت‌ها، از عامل بخواهید از مرورگر OpenBot استفاده کند.",
  "status.computerUse.progressActing": "در حال استفاده از برنامه‌ای در این رایانه…",
  "status.computerUse.progressDeciding": "در حال تصمیم‌گیری دربارهٔ گام بعدی در برنامه…",
} as const satisfies PartialTranslation<typeof source>;
