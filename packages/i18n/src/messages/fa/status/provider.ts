import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/provider";

export const messages = {
  "status.provider.downloadStopped": "بارگیری متوقف شد. دوباره تلاش کنید.",
  "status.provider.downloadFailed": "بارگیری ناموفق بود. دوباره تلاش کنید.",
  "status.provider.updateWaiting": "به‌روزرسانی پس از پایان نوبت فعلی شروع می‌شود.",
  "status.provider.confirmContinue": "ادامه",
  "status.provider.confirmCancel": "لغو",
  "status.provider.retryUnreachable": "{provider} نمی‌تواند به سرورش وصل شود. تلاش {attempt} از {maxAttempts}.",
  "status.provider.retryServerError": "سرور {provider} مشغول است یا خطایی دارد. تلاش {attempt} از {maxAttempts}.",
  "status.provider.retryUnreachableAgain": "{provider} نمی‌تواند به سرور خود متصل شود و دوباره تلاش می‌کند.",
  "status.provider.retryServerErrorAgain": "سرور {provider} مشغول است یا دارای خطا است. {provider} دوباره تلاش می‌کند.",
  "status.provider.modelRetryUnreachable":
    "{provider} نمی‌تواند به ارائه دهنده مدل متصل شود. دوباره تلاش می‌کند: تلاش {attempt}.",
  "status.provider.modelRetryServerError":
    "ارائه دهنده مدل مشغول است یا خطا دارد. {provider} دوباره تلاش می‌کند: تلاش {attempt}.",
  "status.provider.modelRetryOutOfMemory":
    "حافظه سرور مدل برای این گفت‌وگو تمام شد. {provider} دوباره تلاش می‌کند: تلاش {attempt}. یک گفت‌وگو جدید به حافظه کمتری نیاز دارد.",
  "status.provider.modelRetryRateLimited":
    "ارائه دهنده مدل تعداد درخواست‌ها را محدود می‌کند. {provider} دوباره تلاش می‌کند: تلاش {attempt}.",
  "status.provider.endpointRetryNotFound":
    'OpenBot نمی‌تواند {host}، آدرس "{provider}" را پیدا کند. دوباره تلاش می‌کند: تلاش {attempt}.',
  "status.provider.endpointRetryRefused":
    '"{provider}" در {host} اتصال را نمی‌پذیرد. OpenBot دوباره تلاش می‌کند: تلاش {attempt}.',
  "status.provider.endpointRetryCertificate":
    'گواهی امنیتی "{provider}" در {host} قابل اعتماد نیست. OpenBot دوباره تلاش می‌کند: تلاش {attempt}.',
  "status.provider.endpointRetryUnreachable":
    'OpenBot نمی‌تواند به "{provider}" در {host} متصل شود. دوباره تلاش می‌کند: تلاش {attempt}.',
  "status.provider.modelRetryRecovered": "ارائه دهنده مدل دوباره پاسخ می‌دهد.",
  "status.provider.modelAttemptRetried": "مدل قبل از اینکه تمام شود متوقف شد. {provider} دوباره امتحان کرد.",
  "status.provider.retryRecovered": "{provider} دوباره از سرورش پاسخ می‌گیرد.",
  "status.provider.claudeFastModeNeedsUsageCredits":
    "Claude با سرعت استاندارد جواب داد. حالت سریع با اشتراک Claude از اعتبار استفاده استفاده می‌کند. آنها را در حساب Claude خود روشن کنید.",
  "status.provider.claudeFastModeNotOnPlan": "Claude با سرعت استاندارد جواب داد. طرح Claude شما شامل حالت سریع نیست.",
  "status.provider.claudeFastModeNotFirstParty":
    "Claude با سرعت استاندارد جواب داد. حالت سریع فقط با یک کلید Anthropic API یا اشتراک Claude کار می‌کند، نه با Bedrock، Vertex، Foundry یا یک دروازه.",
  "status.provider.claudeFastModeModelNotAllowed":
    "Claude با سرعت استاندارد جواب داد. این مدل نمی‌تواند از حالت سریع در حساب شما استفاده کند.",
  "status.provider.claudeFastModeTurnedOff":
    "Claude با سرعت استاندارد جواب داد. حالت سریع در تنظیمات Claude Code یا سازمان شما خاموش است.",
  "status.provider.claudeFastModeUnavailable":
    "Claude با سرعت استاندارد جواب داد. Claude Code نمی‌تواند از حالت سریع برای این نوبت استفاده کند.",
  "status.provider.claudeOwnApiKey":
    "Claude Code قرار است از کلید Anthropic API استفاده کند. Anthropic هر درخواست را به اعتبار API کلید، نه به طرح Claude شما، صورت‌حساب می‌کند. برای استفاده از طرح خود، کلید را از تنظیمات Claude Code یا متغیرهای محیط حذف کنید، سپس OpenBot را مجددا راه اندازی کنید.",
  "status.provider.accountRemovesAfterTurn":
    "OpenBot این حساب را با پایان یافتن اجرای برنامه حذف می‌کند. سپس عامل آن از حساب‌های دیگر استفاده می‌کنند.",
} as const satisfies PartialTranslation<typeof source>;
