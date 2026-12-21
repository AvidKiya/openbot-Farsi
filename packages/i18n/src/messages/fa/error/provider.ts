import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/provider";

export const messages = {
  "error.provider.mcpConfig":
    "OpenBot نتوانست سرورهای MCP را در پیکربندی Codex ثبت کند. معتبر و نوشتنی‌بودن config.toml در Codex را بررسی و سپس OpenBot را دوباره راه‌اندازی کنید.",
  "error.provider.computerUseConfig":
    "OpenBot نتوانست Computer Use را در پیکربندی Codex ثبت کند. معتبر و نوشتنی‌بودن config.toml در Codex را بررسی و سپس OpenBot را دوباره راه‌اندازی کنید. برای ادامه بدون آن، می‌توانید Computer Use را از تنظیمات عامل خاموش کنید.",
  "error.provider.codexUnresponsive": "Codex دیگر پاسخ نداد؛ بنابراین OpenBot پردازهٔ آن را پایان داد.",
  "error.provider.acpUnresponsive": "{provider} به‌موقع پاسخ نداد؛ بنابراین OpenBot پردازهٔ آن را پایان داد.",
  "error.provider.acpSignInLost":
    "{provider} ورودش را از دست داد؛ بنابراین OpenBot پردازهٔ آن را پایان داد. پیام را دوباره بفرستید.",
  "error.provider.acpRefusedUntilRestart":
    "{provider} یک پیام را رد کرد، بنابراین OpenBot به فرآیند خود پایان داد. دوباره پیام خود را ارسال کنید",
  "error.provider.acpServerLost": "{provider} اتصال خود را از دست داد. دوباره پیام خود را ارسال کنید",
  "error.provider.acpServerLostEnded": "{provider} اتصال خود را از دست داد، بنابراین OpenBot به فرآیند خود پایان داد.",
  "error.provider.acpSettingsTimedOut": "{provider} به موقع پاسخ نداد. یک لحظه دیگر دوباره امتحان کنید.",
  "error.provider.acpPlanUsedUp":
    "{provider} می‌گوید که طرح شما تمام شده است. مدل دیگری را انتخاب کنید یا طرح {provider} خود را ارتقا دهید.",
  "error.provider.acpMcpNotLoaded":
    "{provider} ابزارهای OpenBot را بارگیری نکرد؛ بنابراین این عامل نمی‌تواند از آن‌ها استفاده کند یا به هم‌تیمی‌هایش برسد. سیاست تیمی {provider} می‌تواند سرورهای MCP محلی را مسدود کند. از مدیر تیمتان بخواهید آن‌ها را مجاز کند و دوباره تلاش کنید.",
  "error.provider.acpToolsNotLoaded":
    "{provider} این پیام را بدون ابزار OpenBot اجرا کرد، بنابراین عامل نمی‌تواند به هم تیمی‌های خود دسترسی پیدا کند، از مرورگر استفاده کند یا فایل‌ها را پیوست کند. دوباره امتحان کنید.",
  "error.provider.acpOwnMcpServerFailed":
    "{provider} نتوانست سرور MCP {name} را راه اندازی کند، بنابراین پاسخ متوقف شد. این سرور در تنظیمات {provider} خودتان است، نه در OpenBot. سرور را حذف کنید یا آن را تعمیر کنید، سپس یک گفت‌وگو جدید را شروع کنید.",
  "error.provider.endpointsReadOnly":
    "نقطه‌های پایانی ذخیره‌شده را نسخهٔ جدیدتری از OpenBot نوشته یا خواندن فایل ممکن نیست. برای تغییر آن‌ها OpenBot را به‌روز کنید.",
  "error.provider.endpointNoSecureStorage":
    "این رایانه فضای ذخیره‌سازی امن ندارد؛ بنابراین کلید API یا سربرگ را نمی‌توان ذخیره کرد. آن‌ها را حذف کنید یا از نقطهٔ پایانی‌ای استفاده کنید که اطلاعات ورود نمی‌خواهد.",
  "error.provider.endpointDuplicate":
    "نقطهٔ پایانی‌ای با این شناسهٔ ارائه‌دهنده از قبل ذخیره شده است. ابتدا آن را حذف کنید یا شناسهٔ دیگری به‌کار ببرید.",
  "error.provider.endpointNotSaved": "این نقطهٔ پایانی ذخیره نشده است. فهرست را تازه‌سازی و دوباره تلاش کنید.",
  "error.provider.endpointKeyForNewAddress":
    "نشانی، میزبان یا درگاه تازه‌ای دارد. کلید API و سربرگ‌ها را دوباره وارد کنید تا اطلاعات ذخیره‌شده به آن فرستاده نشوند.",
  "error.provider.endpointSecretUnreadable":
    "این رایانه نمی‌تواند کلید API و سربرگ‌های ذخیره‌شده را بخواند. آن‌ها را دوباره وارد کنید تا چیزی از دست نرود.",
  "error.provider.discoveryTimeout": "{host} به‌موقع پاسخ نداد.",
  "error.provider.discoveryUnreachable": "OpenBot نتوانست به {host} وصل شود.",
  "error.provider.discoveryRedirect": "{host} تغییر مسیر فرستاد. نشانی نهایی سرور را وارد کنید.",
  "error.provider.discoveryRefused": "{host} درخواست را نپذیرفت. کلید API و سربرگ‌ها را بررسی کنید.",
  "error.provider.discoveryHttp": "{host} با HTTP {status} پاسخ داد.",
  "error.provider.discoveryTooLarge": "فهرست مدل‌های {host} بیش از حد بزرگ است.",
  "error.provider.discoveryInvalid": "{host} فهرست مدل سازگار با OpenAI نفرستاد.",
  "error.provider.detectionSettingsReadOnly":
    "تنظیمات تشخیص را نسخهٔ جدیدتری از OpenBot نوشته یا خواندن فایل ممکن نیست. برای تغییرشان OpenBot را به‌روز کنید.",
  "error.provider.detectionEntryInvalid":
    "نشانی باید URLای با http:// یا https:// و بدون گذرواژه باشد؛ مسیر پوشه هم باید مطلق باشد.",
  "error.provider.detectionEntriesTooMany": "نشانی‌ها یا پوشه‌ها بیش از حد زیادند.",
  "error.provider.credentialFileUnreadable": "فایل اطلاعات ورود ارائه‌دهنده خواندنی نیست.",
  "error.provider.credentialFileTooLarge": "فایل اطلاعات ورود ارائه‌دهنده بیش از حد بزرگ است.",
  "error.provider.environmentNameInvalid":
    "{name} نام متغیر معتبری نیست. از حروف، ارقام و _ استفاده کنید و با یک رقم شروع نکنید.",
  "error.provider.environmentNameReserved":
    "OpenBot {name} را برای این ارائه دهنده تنظیم می‌کند. این متغیر را حذف کنید.",
  "error.provider.environmentNameDuplicate": "{name} بیش از یک بار در لیست است.",
  "error.provider.environmentValueTooLong": "مقدار {name} بیش از حد بلند است.",
  "error.provider.environmentTooMany": "یک ارائه دهنده می‌تواند حداکثر {limit} متغیر داشته باشد.",
  "error.provider.environmentSecretsTooLarge":
    "مقادیر حساس با هم خیلی طولانی هستند. مقادیر کوتاه تر یا کمتر از آنها را ذخیره کنید.",
  "error.provider.archiveSpecialFile": "بایگانی زمان اجرا پیوند یا فایل ویژه‌ای دارد.",
  "error.provider.archiveUnsafePath": "بایگانی زمان اجرا مسیر ناامنی دارد.",
  "error.provider.runtimeSpecialFile": "زمان اجرا پیوند یا فایل ویژه‌ای دارد.",
  "error.provider.codexArchivePath": "مسیر بایگانی Codex پیش‌بینی‌نشده است.",
  "error.provider.codexVersionUnexpected": "نسخهٔ زمان اجرای Codex پیش‌بینی‌نشده است.",
  "error.provider.claudeArchivePath": "مسیر بایگانی Claude پیش‌بینی‌نشده است.",
  "error.provider.claudePackageMismatch": "بستهٔ Claude با فهرست زمان‌های اجرا یکی نیست.",
  "error.provider.claudeChecksum": "چک‌سام زمان اجرای Claude یکی نیست.",
  "error.provider.claudeLicenseChecksum": "چک‌سام مجوز Claude یکی نیست.",
  "error.provider.opencodeArchivePath": "مسیر بایگانی OpenCode پیش‌بینی‌نشده است.",
  "error.provider.opencodePackageMismatch": "بستهٔ OpenCode با فهرست زمان‌های اجرا یکی نیست.",
  "error.provider.opencodeChecksum": "چک‌سام زمان اجرای OpenCode یکی نیست.",
  "error.provider.opencodeLicenseChecksum": "چک‌سام مجوز OpenCode یکی نیست.",
  "error.provider.grokChecksum": "چک‌سام زمان اجرای Grok یکی نیست.",
  "error.provider.grokLicenseChecksum": "چک‌سام مجوز Grok یکی نیست.",
  "error.provider.grokNoticesChecksum": "چک‌سام اعلان‌های Grok یکی نیست.",
  "error.provider.bunArchivePath": "مسیر بایگانی Bun پیش‌بینی‌نشده است.",
  "error.provider.bunPackageMismatch": "بستهٔ Bun با فهرست زمان‌های اجرا یکی نیست.",
  "error.provider.bunChecksum": "چک‌سام زمان اجرای Bun یکی نیست.",
  "error.provider.bunLicenseChecksum": "چک‌سام مجوز Bun یکی نیست.",
  "error.provider.bunxDamaged": "مدیر بستهٔ Bun وجود ندارد یا آسیب دیده است.",
  "error.provider.releaseSourcesUnreachable":
    "OpenBot نتوانست به منابع انتشار ارائه‌دهنده دسترسی پیدا کند. اتصال را بررسی و دوباره تلاش کنید.",
  "error.provider.runtimesUnsupported": "زمان‌های اجرای ارائه‌دهنده در این سکو در دسترس نیستند.",
  "error.provider.closing": "OpenBot در حال بسته‌شدن است.",
  "error.provider.removeWhileOn": "پیش از حذف بارگیری ارائه‌دهنده، آن را خاموش کنید.",
  "error.provider.removeWhileDownloading": "صبر کنید بارگیری تمام شود و سپس آن را حذف کنید.",
  "error.provider.removeIncomplete": "برنامه‌ای از بعضی فایل‌های این CLI استفاده می‌کند. آن را ببندید و دوباره تلاش کنید.",
  "error.provider.removeDownloadsFailed": "حذف بارگیری‌های CLI برای {providers} ممکن نشد.",
  "error.provider.cliOverride": "پیش از به‌روزرسانی در OpenBot، مسیر CLI را که دستی تعیین کرده‌اید حذف کنید.",
  "error.provider.runtimeUpdateIncomplete": "به‌روزرسانی زمان اجرا کامل نشد.",
  "error.provider.downloadHttp": "بارگیری زمان اجرا با HTTP {status} ناموفق بود.",
  "error.provider.downloadNoData": "بارگیری زمان اجرا داده‌ای برنگرداند.",
  "error.provider.downloadStalled":
    "دانلود متوقف شد زیرا برای یک دقیقه هیچ داده ای دریافت نشد. اتصال اینترنت را بررسی کنید، سپس دوباره امتحان کنید.",
  "error.provider.downloadUnreachable":
    "یک فایل زمان اجرا دانلود نشد. اتصال اینترنت را بررسی کنید، سپس دوباره امتحان کنید.",
  "error.provider.downloadSize": "حجم بارگیری زمان اجرا پیش‌بینی‌نشده است.",
  "error.provider.downloadIntegrity": "بررسی یکپارچگی بارگیری زمان اجرا ناموفق بود.",
  "error.provider.runtimeReplacing": "زمان اجرا نصب نشد، چون نمونهٔ دیگری در حال جایگزین‌کردنش است.",
  "error.provider.runtimeFilesInUse":
    "زمان اجرا نصب نشد، چون برنامهٔ دیگری فایل‌هایش را باز نگه داشته است. آن را ببندید و دوباره تلاش کنید.",
  "error.provider.runtimeInstallFailed":
    "دانلود کامل شد، اما OpenBot نتوانست فایل‌ها را نصب کند. نرم افزار آنتی ویروس یا برنامه دیگری می‌تواند آنها را مسدود کند. دوباره امتحان کنید.",
  "error.provider.runtimeSetupFailed": "OpenBot نتوانست راه اندازی را تمام کند. دوباره امتحان کنید.",
  "error.provider.metadataHttp": "بارگیری فرادادهٔ زمان اجرا با HTTP {status} ناموفق بود.",
  "error.provider.metadataIntegrity": "بررسی یکپارچگی فرادادهٔ زمان اجرا ناموفق بود.",
  "error.provider.diskSpace": "فضای آزاد دیسک برای این ارائه‌دهنده کافی نیست.",
  "error.provider.unexpectedVersion": "زمان اجرای ارائه‌دهنده نسخهٔ پیش‌بینی‌نشده‌ای برگرداند.",
  "error.provider.metadataNoData": "بارگیری فرادادهٔ زمان اجرا داده‌ای برنگرداند.",
  "error.provider.metadataTooLarge": "فرادادهٔ زمان اجرا بیش از حد بزرگ است.",
  "error.provider.requestFailed": "OpenBot نتوانست {url} را بارگیری کند. {reason}",
  "error.provider.installRecordMismatch": "رکورد نصب زمان اجرا یکی نیست.",
  "error.provider.runtimeChecksum": "چک‌سام زمان اجرای ارائه‌دهنده یکی نیست.",
  "error.provider.codexReleaseShape": "ساختار نسخهٔ Codex پیش‌بینی‌نشده است.",
  "error.provider.codexReleaseNoDownload": "نسخهٔ Codex بارگیری‌ای برای این رایانه ندارد که بتوان درستی‌اش را تأیید کرد.",
  "error.provider.claudeReleaseShape": "ساختار نسخهٔ Claude پیش‌بینی‌نشده است.",
  "error.provider.grokReleaseVersion": "نسخهٔ انتشار Grok پیش‌بینی‌نشده است.",
  "error.provider.blockedListShape": "ساختار فهرست نسخه‌های مسدودشده پیش‌بینی‌نشده است.",
  "error.provider.releaseNoDownload": "نسخهٔ {name} بارگیری‌ای ندارد که بتوان درستی‌اش را تأیید کرد.",
  "error.provider.releaseSizeUnknown": "حجم بارگیری نسخه معلوم نیست.",
  "error.provider.releaseMetadataNotObject": "فرادادهٔ نسخه شیء JSON نیست.",
  "error.provider.releaseCheckHttp": "بررسی نسخه با HTTP {status} ناموفق بود.",
  "error.provider.releaseMetadataTooLarge": "فرادادهٔ نسخه بیش از حد بزرگ است.",
  "error.provider.idInvalid": "شناسهٔ ارائه‌دهنده باید فقط حروف کوچک انگلیسی، رقم، `-` یا `_` داشته باشد.",
  "error.provider.baseUrlInvalid": "نشانی پایه URL نیست.",
  "error.provider.baseUrlProtocol": "نشانی پایه باید با http:// یا https:// شروع شود.",
  "error.provider.baseUrlCredentials":
    "نشانی پایه نباید نام کاربری یا گذرواژه داشته باشد. اطلاعات ورود را در سربرگ بگذارید.",
  "error.provider.modelsRequired": "دست‌کم یک مدل لازم است.",
  "error.provider.modelsTooMany": "تعداد مدل‌ها بیش از حد زیاد است.",
  "error.provider.modelIdCharacter": "شناسهٔ مدل نویسه‌ای غیرقابل‌استفاده دارد.",
  "error.provider.modelIdDuplicate": "دو مدل شناسهٔ یکسان دارند.",
  "error.provider.contextWindowInvalid": "پنجرهٔ زمینهٔ مدل باید عدد صحیحی از {min} تا {max} توکن باشد.",
  "error.provider.maxOutputInvalid": "حداکثر خروجی مدل باید عدد صحیحی از {min} تا {max} توکن باشد.",
  "error.provider.maxOutputAboveWindow": "حداکثر خروجی یک مدل باید کمتر از پنجره زمینه آن باشد.",
  "error.provider.reasoningEffortsInvalid": "میزان‌های استدلال مدل معتبر نیستند.",
  "error.provider.inputsInvalid": "انواع ورودی مدل معتبر نیست.",
  "error.provider.headersTooMany": "سربرگ‌ها بیش از حد زیادند.",
  "error.provider.headerNameCharacter": "نام سربرگ نویسه‌ای دارد که HTTP اجازه نمی‌دهد.",
  "error.provider.headerNameTooLong": "نام سربرگ بیش از حد بلند است.",
  "error.provider.headerNameDuplicate": "دو سربرگ نام یکسان دارند.",
  "error.provider.headerValueInvalid": "مقدار سربرگ وجود ندارد یا بیش از حد بلند است.",
  "error.provider.headerValueMissing": "سربرگ {name} به مقدار نیاز دارد.",
  "error.provider.apiKeyTooLong": "کلید API بیش از حد بلند است.",
  "error.provider.localOnly": "ارائه‌دهنده‌ها را فقط در رایانه‌ای می‌توان تغییر داد که عامل‌ها را اجرا می‌کند.",
  "error.provider.keyRequired": "کلید ارائه‌دهنده لازم است.",
  "error.provider.keyTooLong": "کلید ارائه‌دهنده بیش از حد بلند است.",
  "error.provider.keyInvalidCharacters": "کلید ارائه‌دهنده فاصله یا نویسه‌ای دارد که در کلید مجاز نیست.",
  "error.provider.noModel": "ارائه‌دهندهٔ انتخاب‌شده مدل در دسترسی ندارد.",
  "error.provider.noModelNamed": "{provider} مدلی در دسترس ندارد.",
  "error.provider.acpModelsNotLoaded": "{provider} نمی‌تواند مدل‌های خود را بارگیری کند. دوباره پیام خود را ارسال کنید",
  "error.provider.acpNoModels": "ACP CLI هیچ مدل ACPای اعلام نکرد. OpenBot مدل جایگزینی حدس نمی‌زند.",
  "error.provider.endpointRemoveBusy": "پیش از حذف این نقطهٔ پایانی، صبر کنید نوبت فعال و صف تمام شوند.",
  "error.provider.codexOutdated": "Codex CLI {version} قدیمی است. OpenBot به نسخهٔ 0.156.0 یا جدیدتر نیاز دارد.",
  "error.provider.codexNotStarted": "Codex CLI پیدا شد، اما شروع نشد.",
  "error.provider.codexNotStartedHint":
    "Codex CLI پیدا شد، اما شروع نشد. در ترمینالی تازه `codex --version` را اجرا کنید.",
  "error.provider.codexManagedNotStarted": "ChatGPT بارگیری شد، اما شروع نشد. دوباره از OpenBot آن را بارگیری کنید.",
  "error.provider.codexMissing": "ChatGPT بارگیری نشده است. برای ادامه، آن را از OpenBot بارگیری کنید.",
  "error.provider.claudeOutdated": "Claude Code {version} قدیمی است. OpenBot به نسخهٔ 2.1.232 یا جدیدتر نیاز دارد.",
  "error.provider.claudeNotStarted": "Claude CLI پیدا شد، اما شروع نشد.",
  "error.provider.claudeNotStartedHint":
    "Claude CLI پیدا شد، اما شروع نشد. در ترمینالی تازه `claude --version` را اجرا کنید.",
  "error.provider.claudeManagedNotStarted": "Claude بارگیری شد، اما شروع نشد. دوباره از OpenBot آن را بارگیری کنید.",
  "error.provider.claudeMissing": "Claude بارگیری نشده است. برای ادامه، آن را از OpenBot بارگیری کنید.",
  "error.provider.grokOutdated": "Grok CLI {version} قدیمی است. OpenBot به نسخهٔ 1.0.5 یا جدیدتر نیاز دارد.",
  "error.provider.grokNotStarted": "Grok CLI پیدا شد، اما شروع نشد.",
  "error.provider.grokNotStartedHint":
    "Grok CLI پیدا شد، اما شروع نشد. در ترمینالی تازه `grok --version` را اجرا کنید.",
  "error.provider.grokMissing": "Grok بارگیری نشده است. برای ادامه، آن را از OpenBot بارگیری کنید.",
  "error.provider.opencodeNotStarted": "OpenCode شروع نشد. در ترمینال `opencode --version` را اجرا کنید.",
  "error.provider.opencodeMissing": "OpenCode بارگیری نشده است. برای ادامه، آن را از OpenBot بارگیری کنید.",
  "error.provider.codexVersionUnreadable": "خواندن نسخهٔ Codex CLI ممکن نشد.",
  "error.provider.claudeVersionUnreadable": "خواندن نسخهٔ Claude CLI ممکن نشد.",
  "error.provider.grokVersionUnreadable": "خواندن نسخهٔ Grok CLI ممکن نشد.",
  "error.provider.opencodeVersionUnreadable": "خواندن نسخهٔ OpenCode CLI ممکن نشد.",
  "error.provider.bunVersionUnreadable": "خواندن نسخهٔ زمان اجرای Bun ممکن نشد.",
  "error.provider.connectBeforeProfile": "پیش از ساخت نمایه، ارائه‌دهندهٔ انتخاب‌شده را وصل کنید.",
  "error.provider.cliNotReady": "CLI {provider} آماده نیست یا وارد نشده است.",
  "error.provider.cliTimedOut": "{provider} به‌موقع پاسخ نداد. شاید رایانه مشغول باشد. OpenBot دوباره تلاش می‌کند.",
  "error.provider.cliTimedOutRefresh":
    "{provider} به‌موقع پاسخ نداد. شاید رایانه مشغول باشد. ارائه‌دهنده‌ها را تازه‌سازی کنید تا دوباره تلاش شود.",
  "error.provider.stoppedBeforeStart": "{provider} قبل از شروع این پیام متوقف شد. دوباره پیام را ارسال کنید.",
  "error.provider.sessionStartTimedOut":
    "{provider} گفت‌وگو جدیدی را به موقع باز نکرد، بنابراین این پیام شروع نشد. در رایانه‌ای که OpenBot را اجرا می‌کند، Providers را باز کنید، {provider} را انتخاب کنید و روی Restart کلیک کنید. سپس دوباره امتحان کنید.",
  "error.provider.sessionResumeTimedOut":
    "{provider} این گفت‌وگو را به موقع باز نکرد، بنابراین این پیام شروع نشد. در رایانه‌ای که OpenBot را اجرا می‌کند، Providers را باز کنید، {provider} را انتخاب کنید و روی Restart کلیک کنید. سپس دوباره امتحان کنید.",
  "error.provider.acpSessionOpenTimedOut":
    "{provider} این گفت‌وگو را به موقع باز نکرد، بنابراین این پیام شروع نشد. دوباره پیام را ارسال کنید.",
  "error.provider.serviceUnreachable":
    "{provider} نمی‌تواند به سرویس خود متصل شود. اتصال اینترنت خود را بررسی کنید. OpenBot دوباره تلاش خواهد کرد.",
  "error.provider.serviceUnreachableRefresh":
    "{provider} نمی‌تواند به سرویس خود متصل شود. اتصال اینترنت خود را بررسی کنید، سپس ارائه دهندگان را تازه سازی کنید.",
  "error.provider.serviceUnreachableTryAgain":
    "{provider} نمی‌تواند به سرویس خود متصل شود. اتصال اینترنت خود را بررسی کنید، سپس دوباره امتحان کنید.",
  "error.provider.acpStartTimedOut": "شروع {provider} طی {seconds} ثانیه کامل نشد. شاید رایانه مشغول باشد.",
  "error.provider.acpModelsTimedOut": "{provider} طی {seconds} ثانیه مدل‌هایش را فهرست نکرد. شاید رایانه مشغول باشد.",
  "error.provider.startStopped":
    "{provider} چند بار پیاپی شروع نشد؛ بنابراین OpenBot دیگر تلاش نمی‌کند. ارائه‌دهنده‌ها را تازه‌سازی کنید تا دوباره تلاش شود.",
  "error.provider.startPaused":
    "{provider} چندین بار متوالی شروع نشد. OpenBot با پیام یا روتین بعدی دوباره تلاش می‌کند. برای امتحان اکنون، ارائه‌دهندگان را تازه‌سازی کنید.",
  "error.provider.tempDiskSpace":
    "{provider} برای شروع به دست‌کم 1 GB فضای آزاد دیسک نیاز دارد. فضا خالی کنید و سپس ارائه‌دهنده‌ها را تازه‌سازی کنید.",
  "error.provider.noCodeSignIn": "نمی‌توان با کد به {provider} وارد شد.",
  "error.provider.codeLoginNoLink": "ارائه‌دهنده پیوند ورود را نشان نداد. دوباره تلاش کنید.",
  "error.provider.hostSignInEnded": "ورود به {provider} کامل نشد. دوباره تلاش کنید.",
  "error.provider.codeLoginNotWaiting": "ورودی منتظر کد نیست. ورود را دوباره شروع کنید.",
  "error.provider.codeLoginBadCode": "کدی را که صفحهٔ ورود نشان می‌دهد جای‌گذاری کنید.",
  "error.provider.codeLoginRefused": "ارائه‌دهنده کد را نپذیرفت. ورود را دوباره شروع کنید.",
  "error.provider.codeLoginUnsupported":
    "این سرور نمی‌تواند با کد جای‌گذاری‌شده وارد شود. در مرورگر رایانهٔ سرور وارد شوید.",
  "error.provider.claudeLoginNotSaved":
    "Claude نتوانست ورود به سیستم خود را در مک ذخیره کند. مک را که OpenBot را اجرا می‌کند مجدداً راه اندازی کنید، سپس Claude را دوباره وصل کنید.",
  "error.provider.cliBusyRetry": "CLI {provider} مشغول اجرای نوبتی است. صبر کنید تمام شود و سپس دوباره تلاش کنید.",
  "error.provider.cliSigningIn": "CLI {provider} در حال ورود است. ورود را کامل یا لغو کنید و سپس به‌روزرسانی کنید.",
  "error.provider.cliBusyUpdate": "CLI {provider} مشغول اجرای نوبتی است. صبر کنید تمام شود و سپس به‌روزرسانی کنید.",
  "error.provider.cliSelectFailed": "OpenBot نتوانست CLI مدیریت‌شدهٔ نصب‌شده را انتخاب کند.",
  "error.provider.noAuthenticatedAccount": "{provider} حساب احراز هویت‌شده‌ای برنگرداند.",
  "error.provider.codexModelProvider":
    "Codex در این رایانه از ارائه‌دهنده مدل دیگری استفاده می‌کند و آن ارائه‌دهنده از ورود ChatGPT یا کلید OpenAI API استفاده نمی‌کند. عامل‌ها ChatGPT اکنون می‌توانند از آن ارائه دهنده استفاده کنند. برای استفاده از حساب ChatGPT خود، ارائه دهنده مدل Codex را به OpenAI برگردانید.",
  "error.provider.signInExpired": "ورود شما به {provider} منقضی شده است. برای ادامه دوباره وارد شوید.",
  "error.provider.cliActivateFailed": "OpenBot نتوانست CLI مدیریت‌شده را فعال کند.",
  "error.provider.noMainlandChinaSignIn": "{provider} برای سرزمین اصلی چین روش ورود ندارد.",
  "error.provider.cliNewVersionNotStarted": "نسخهٔ تازه شروع نشد.",
  "error.provider.cliBusyReconnect": "CLI {provider} مشغول اجرای نوبتی است. صبر کنید تمام شود و سپس دوباره وصل شوید.",
  "error.provider.cliBusySignOut": "CLI {provider} مشغول اجرای نوبتی است. صبر کنید تمام شود و سپس اتصال را قطع کنید.",
  "error.provider.opencodeCredentialsRejected":
    "ارائه‌دهندهٔ مدل کلید API را نپذیرفت. کلید OpenCode را در تنظیمات درست کنید یا کلید ارائه‌دهنده را با `opencode auth login` وارد کنید. سپس دوباره تلاش کنید یا مدل دیگری انتخاب کنید.\n{detail}",
  "error.provider.opencodeAuthRequired":
    "OpenCode برای ارائه‌دهندهٔ مدل «{provider}» ورود ندارد. مدلی با برچسب Free انتخاب کنید یا ارائه‌دهنده را وصل کنید: کلید OpenCode Go را در تنظیمات OpenCode جای‌گذاری کنید یا در ترمینال `opencode auth login` را اجرا کنید. سپس دوباره تلاش کنید.",
  "error.provider.opencodeAuthRequiredUnknown":
    "OpenCode برای ارائه‌دهندهٔ این مدل ورود ندارد. مدلی با برچسب Free انتخاب کنید یا ارائه‌دهنده را وصل کنید: کلید OpenCode Go را در تنظیمات OpenCode جای‌گذاری کنید یا در ترمینال `opencode auth login` را اجرا کنید. سپس دوباره تلاش کنید.",
  "error.provider.opencodeProviderRefused":
    'ارائه دهنده مدل "{provider}" این درخواست را رد کرد. OpenCode یک کلید برای این ارائه دهنده دارد، بنابراین دلیل آن می‌تواند شبکه شما باشد: برخی از ارائه دهندگان VPN ها، پروکسی‌ها یا برخی کشورها را مسدود می‌کنند. VPN را خاموش کنید یا از شبکه دیگری استفاده کنید، سپس دوباره امتحان کنید. اگر خطا ادامه یابد، کلید ممکن است نادرست باشد: `opencode auth login` را در ترمینال اجرا کنید و کلید را دوباره وارد کنید.',
  "error.provider.opencodeProviderKeyRefused":
    'ارائه‌دهنده مدل "{provider}" کلید API را که OpenCode برای آن در نظر گرفته است رد کرد. `opencode auth login` را در ترمینال اجرا کنید و کلید صحیح این ارائه دهنده را وارد کنید. سپس دوباره امتحان کنید.',
  "error.provider.opencodeFreeModelRefused":
    "OpenCode این مدل رایگان را رد کرد. برخی از مدل‌های رایگان در هر کشوری در دسترس نیستند. مدل دیگری را با برچسب Free انتخاب کنید، یا یک کلید OpenCode Go را در تنظیمات OpenCode قرار دهید و یک مدل OpenCode Go را انتخاب کنید.",
  "error.provider.customEndpointKeyRefused":
    "نقطهٔ پایانی «{provider}» کلید API یا سربرگ‌ها را نپذیرفت. آن‌ها را از تنظیمات سرور > ارائه‌دهندگان دوباره وارد و سپس تلاش کنید.",
  "error.provider.customEndpointAccessRefused":
    'نقطه پایانی "{provider}" درخواست را رد کرد. ممکن است کلید یا هدرهای API آن اشتباه باشد یا حساب کاربری آن نتواند از این مدل استفاده کند. آنها را در تنظیمات سرور → ارائه دهندگان بررسی کنید یا مدل دیگری را انتخاب کنید. سپس دوباره امتحان کنید.',
  "error.provider.customEndpointKeyMissing":
    "نقطهٔ پایانی «{provider}» به کلید API نیاز دارد. کلید را از تنظیمات سرور > ارائه‌دهندگان اضافه و سپس تلاش کنید.",
  "error.provider.customEndpointEffortRefused":
    'نقطه پایانی "{provider}" تلاش استدلال این مدل را رد کرد. در تنظیمات سرور → ارائه دهندگان، "{provider}" را ویرایش کنید. در قسمت تلاش‌ها، فقط تلاش‌هایی را که این مدل می‌پذیرد نگه دارید یا بدون استدلال را انتخاب کنید. سپس دوباره امتحان کنید.',
  "error.provider.customEndpointNotFound":
    'OpenBot نمی‌تواند {host}، آدرس نقطه پایانی "{provider}" را پیدا کند. URL پایه آن را در تنظیمات سرور → ارائه دهندگان بررسی کنید. اگر آدرس صحیح است، اتصال شبکه کامپیوتری که OpenBot را اجرا می‌کند بررسی کنید. سپس دوباره امتحان کنید.\n{detail}',
  "error.provider.customEndpointRefused":
    'نقطه پایانی "{provider}" در {host} اتصال را نپذیرفت، یا آن را بسته است. مطمئن شوید که سرور آن اجرا می‌شود و فایروال یا پروکسی آن را مسدود نمی‌کند. سپس دوباره امتحان کنید.\n{detail}',
  "error.provider.customEndpointCertificate":
    'گواهی امنیتی نقطه پایانی "{provider}" در {host} در رایانه‌ای که OpenBot را اجرا می‌کند قابل اعتماد نیست. در تنظیمات سرور ← ارائه دهندگان، از آدرسی با گواهی قابل اعتماد استفاده کنید یا گواهی را به آن رایانه اضافه کنید. سپس دوباره امتحان کنید.\n{detail}',
  "error.provider.customEndpointUnreachable":
    'OpenBot نمی‌تواند به نقطه پایانی "{provider}" در {host} متصل شود. URL پایه آن را در تنظیمات سرور → ارائه دهندگان و اتصال شبکه رایانه‌ای که OpenBot را اجرا می‌کند بررسی کنید. سپس دوباره امتحان کنید.\n{detail}',
  "error.provider.opencodeKeyExpired":
    "کلید API OpenCode شما منقضی شده است. در OpenCode Console کلید تازه‌ای بسازید، آن را در تنظیمات OpenCode جای‌گذاری و سپس دوباره تلاش کنید.",
  "error.provider.opencodeKeyRefused":
    "OpenCode Go کلید API ذخیره شده شما را رد کرد. کلید ممکن است منقضی شده باشد. یک کلید جدید در OpenCode Console ایجاد کنید، آن را در تنظیمات OpenCode قرار دهید، سپس دوباره امتحان کنید.",
  "error.provider.opencodeOwnGoKeyRefused":
    "OpenCode از کلیدی که در OpenBot ذخیره کرده‌اید استفاده نکرده است. از یک کلید OpenCode Go متفاوت استفاده کرد که OpenCode خودش آن را نگه می‌دارد و OpenCode Go آن کلید را رد کرد. برای حذف آن کلید، `opencode auth logout opencode-go` را در ترمینال رایانه‌ای که عامل را اجرا می‌کند، اجرا کنید و کلید را انتخاب کنید. سپس دوباره امتحان کنید.",
  "error.provider.opencodeGoRequestRefused":
    "OpenCode Go این درخواست را رد کرد. یک کلید API جدید این مشکل را برطرف نمی‌کند. طرح OpenCode Go شما ممکن است فعال نباشد یا OpenCode Go ممکن است شبکه شما را مسدود کند: برخی از سرویس‌ها VPN ها، پروکسی‌ها یا برخی کشورها را مسدود می‌کنند. مطمئن شوید که طرح شما در OpenCode Console فعال است یا VPN را خاموش کنید، سپس دوباره امتحان کنید. همچنین می‌توانید مدل متفاوتی را انتخاب کنید.",
  "error.provider.opencodeServiceFailure":
    "OpenCode نتوانست این نوبت را کامل کند، چون سرویس محلی آن ناموفق بود. دوباره تلاش کنید. اگر خطا ادامه داشت، OpenCode را از تنظیمات دوباره وصل کنید.",
  "error.provider.opencodeStorageFailure":
    "OpenCode نتوانست این نوبت را در حافظه خود ذخیره کند، بنابراین نوبت متوقف شد. دوباره پیام خود را ارسال کنید اگر این اتفاق اغلب رخ می‌دهد، اجازه دهید تعداد کمتری از عامل OpenCode به طور همزمان کار کنند و مطمئن شوید که دیسک فضای خالی دارد.",
  "error.provider.opencodeEventTooLarge":
    "OpenCode متوقف شد زیرا یک عامل فایلی را باز کرد که برای آن خیلی بزرگ است. این کار همه عامل OpenCode را به طور همزمان متوقف کرد. دوباره پیام خود را ارسال کنید به عامل‌ها خود بگویید فایل‌های بزرگتر از حدود 7 مگابایت را باز نکنند.",
  "error.provider.opencodeStillStarting": "OpenCode بارگیری به موقع تمام نشد. OpenBot دوباره تلاش خواهد کرد.",
  "error.provider.opencodeRateLimited":
    "ارائه‌دهندهٔ مدل به‌دلیل محدودیت نرخ درخواست را نپذیرفت. چند دقیقه صبر کنید یا مدل دیگری انتخاب و سپس دوباره تلاش کنید.\n{detail}",
  "error.provider.opencodeBilling":
    "ارائه‌دهندهٔ مدل به‌دلیل وضعیت پرداخت حساب درخواست را نپذیرفت. صبرکردن مشکل را حل نمی‌کند. روش پرداخت یا اعتبار به حساب ارائه‌دهنده اضافه کنید یا مدل دیگری انتخاب کنید.\n{detail}",
  "error.provider.opencodeInvalidUpload":
    "ارائه‌دهندهٔ مدل OpenCode درخواست بارگذاری نامعتبری گزارش کرد. مدل دیگری انتخاب و ادامه دهید. پیش از ساخت دوبارهٔ روتین‌های ذخیره‌شده، آن‌ها را بررسی کنید.\n{detail}",
  "error.provider.opencodeUnreadableContent":
    "این مدل نمی‌تواند یک فایل یا تصویر را در این گفت‌وگو بخواند. OpenBot یک جلسه OpenCode جدید با سابقه گفت‌وگو آغاز کرد. پیام خود را دوباره بدون فایل ارسال کنید یا مدلی را انتخاب کنید که بتواند فایل‌ها را بخواند. اگر این مدل را به یک ارائه دهنده سفارشی اضافه کرده‌اید، Images را در Accepts در تنظیمات آن پاک کنید.",
  "error.provider.opencodeOutOfMemory":
    "حافظه سرور مدل برای این گفت‌وگو تمام شد. یک گفت‌وگو جدید شروع کنید، یا مدل را با طول زمینه کمتر بارگیری کنید و همان پنجره را در تنظیمات ارائه دهنده OpenBot آن وارد کنید.",
  "error.provider.opencodeContextTooSmall":
    "این گفت‌وگو در پنجره زمینه مدل قرار نمی‌گیرد. در Olama یا LM Studio، مدل را با طول زمینه بزرگتر بارگیری کنید و همان پنجره را در تنظیمات ارائه دهنده OpenBot آن وارد کنید. یا یک مدل بزرگتر انتخاب کنید.",
  "error.provider.opencodeTokensPerMinuteTooSmall":
    "طرح ارائه‌دهنده مدل فقط {limit} نشانه در دقیقه می‌پذیرد. این پیام به نشانه‌های {requested} نیاز دارد، زیرا حاوی دستورالعمل‌ها و ابزارهای عامل است. انتظار یا پیام کوتاه تر کمکی نمی‌کند. مدل دیگری یا طرح بزرگتری را در حساب ارائه دهنده انتخاب کنید.",
  "error.provider.opencodeFreeLimit":
    "مدل‌های رایگان OpenCode به سقف استفاده رسیده‌اند. همهٔ مدل‌های رایگان از این سقف مشترک استفاده می‌کنند. برای ادامه، کلید OpenCode Go را در تنظیمات OpenCode جای‌گذاری کنید یا مدلی از ارائه‌دهنده‌ای دیگر انتخاب کنید.",
  "error.provider.opencodeProviderFailed":
    "ارائه‌دهندهٔ مدل در سمت خودش ناموفق بود. اتصال شما دلیل آن نیست. بعداً دوباره تلاش کنید یا مدل دیگری انتخاب کنید.\n{detail}",
  "error.provider.opencodeModelUnavailable":
    "این مدل در دسترس شما نیست. مدل دیگری را برای این عامل انتخاب کنید.\n{detail}",
  "error.provider.opencodeIncompleteReply":
    "پاسخ مدل قطع شد یا معتبر نبود. دوباره پیام خود را ارسال کنید یا مدل دیگری را انتخاب کنید.\n{detail}",
  "error.provider.opencodeOutputLimit":
    "پاسخ مدل سه بار بیشتر از حد خروجی آن بود، بنابراین نوبت متوقف شد. تلاش کمتر یا مدل دیگری را انتخاب کنید، سپس دوباره پیام خود را ارسال کنید.",
  "error.provider.opencodeOutputLimitEndpoint":
    "پاسخ مدل سه بار بیشتر از حد خروجی آن بود، بنابراین نوبت متوقف شد. در تنظیمات، ارائه دهنده سفارشی را باز کنید، روی Edit در این نقطه پایانی کلیک کنید و یک خروجی Max بزرگتر برای این مدل تنظیم کنید. یا تلاش کمتر یا مدل دیگری را انتخاب کنید.",
  "error.provider.opencodeReasoningOverlap":
    "OpenCode نتوانست استدلال این مدل را در این تلاش بخواند. تلاش کمتر یا مدل دیگری را انتخاب کنید، سپس دوباره پیام خود را ارسال کنید.",
  "error.provider.opencodeModelNotServed":
    "ارائه دهنده مدل اکنون این مدل را به حساب شما ارائه نمی‌دهد. مدل دیگری را انتخاب کنید، سپس دوباره پیام خود را ارسال کنید.",
  "error.provider.opencodeSafetyBlocked":
    "ارائه دهنده مدل این پیام را به دلیل قوانین ایمنی آن مسدود کرده است. درخواست خود را دوباره با کلمات مختلف ارسال کنید. اگر پیام‌های بعدی شما را نیز مسدود می‌کند، یک گفت‌وگو جدید شروع کنید یا مدل دیگری را انتخاب کنید.",
  "error.provider.opencodeNetwork":
    "OpenCode نتوانست به ارائه‌دهندهٔ مدل وصل شود. اتصال شبکهٔ رایانه‌ای را که OpenBot را اجرا می‌کند بررسی و سپس دوباره تلاش کنید.\n{detail}",
  "error.provider.codexStateBusy":
    "ChatGPT هنوز در حال آماده‌کردن تاریخچهٔ محلی از اجرای پیشین است. چند دقیقه صبر کنید و دوباره تلاش کنید.",
  "error.provider.codexWorkspaceMissing":
    "{provider} فضای کاری را که انتخاب کردید نپذیرفت. دوباره وارد شوید و حساب شخصی یا فضای کاری دیگری را انتخاب کنید.",
  "error.provider.codexThreadInUse":
    "یکی دیگر از برنامه‌های Codex این گفت‌وگو را باز دارد، مانند برنامه دسکتاپ Codex، Codex CLI یا یک پسوند IDE. فقط یک برنامه در هر زمان می‌تواند در یک گفت‌وگو Codex بنویسد. گفت‌وگو را در آن برنامه ببندید، سپس دوباره پیام خود را ارسال کنید.",
  "error.provider.realtimeLimitZero":
    "Linux ارائه‌دهنده را متوقف کرد، چون محدودیت CPU بلادرنگ OpenBot برابر 0 است. این محدودیت از سیستم شما می‌آید. rtkit را نصب و اجرا کنید (`rtkit-daemon`)، `systemctl --user restart xdg-desktop-portal` را اجرا و سپس OpenBot را دوباره راه‌اندازی کنید. راه‌اندازی دوبارهٔ xdg-desktop-portal به‌تنهایی، وقتی rtkit نصب نیست، کمکی نمی‌کند.",
  "error.provider.cpuUnsupported":
    "پردازنده این رایانه نمی‌تواند این ارائه دهنده را اجرا کند. از ارائه دهنده دیگری استفاده کنید.",
  "error.provider.largeMemoryPages":
    "این ارائه دهنده نمی‌تواند روی این هسته لینوکس اجرا شود، زیرا هسته از صفحات حافظه بزرگتر از 4 کیلوبایت استفاده می‌کند، مانند Raspberry Pi 5 یا Asahi Linux. از هسته ای با صفحات 4 کیلوبایتی یا ارائه دهنده دیگری استفاده کنید.",
  "error.provider.ipv6Missing":
    "این ارائه دهنده به IPv6 نیاز دارد و IPv6 در این رایانه خاموش است. IPv6 را روشن کنید، سپس دوباره امتحان کنید. در WSL، ipv6.disable=1 را از wslconfig. حذف کنید و wsl --shutdown را اجرا کنید.",
  "error.provider.windowsBlocked":
    "تنظیمات امنیتی ویندوز، مانند Smart App Control، راه اندازی این ارائه دهنده را متوقف کرد. از ارائه دهنده دیگری استفاده کنید.",
  "error.provider.opencodeDatabaseNewer":
    "OpenCode نتوانست پایگاه داده‌اش را باز کند، چون نسخهٔ جدیدتری از OpenCode آن را تغییر داده است. OpenCode را به نسخهٔ 2 یا جدیدتر به‌روز و سپس دوباره تلاش کنید.",
  "error.provider.grokDefaultModelNotAllowed":
    "Grok شروع نشد زیرا تنظیمات allow_models در پیکربندی آن شامل مدل پیش‌فرض آن نمی‌شود. مدل پیش فرض را به allow_models اضافه کنید، یا allow_models را حذف کنید، سپس دوباره امتحان کنید.",
  "error.provider.opencodeNoAnswer":
    "مدل OpenCode نوبت را بدون پاسخ پایان داد. دوباره تلاش کنید یا مدل دیگری انتخاب کنید.",
  "error.provider.opencodeReasoningWithoutAnswer":
    "مدل OpenCode پس از استدلال، نوبت را بدون پاسخ پایان داد. دوباره تلاش کنید یا مدل دیگری انتخاب کنید.",
  "error.provider.opencodeToolCallsAsText":
    "مدل OpenCode اقدامات خود را به صورت متن نوشت و آنها را انجام نداد. دوباره امتحان کنید یا مدل دیگری را انتخاب کنید.",
  "error.provider.acpNoAnswer":
    "{provider} نوبت را بدون پاسخ به پایان رساند. دوباره پیام را ارسال کنید یا یک گفت‌وگو جدید شروع کنید.",
  "error.provider.teammateResultsNoAnswer":
    "{provider} نتایج را از هم تیمی‌های خود دریافت کرد، سپس نوبت را بدون پاسخ به پایان رساند. از عامل بخواهید ادامه دهد.",
  "error.provider.noAnswerAfterSteps":
    "{provider} مراحلی را انجام داد، سپس دور را بدون پاسخ به پایان رساند. قبل از ارسال مجدد همان درخواست، از عامل بپرسید که چه کار کرده است.",
  "error.provider.stepsWithoutAnswer":
    "{provider} مراحلی را انجام داد اما پاسخ نداد. قبل از اینکه دوباره امتحان کنید، از عامل بپرسید که چه کار کرده است.",
  "error.provider.acpRefusedNoReason": "{provider} بدون پاسخ متوقف شد. دوباره پیام را ارسال کنید.",
  "error.provider.channelNoAnswer":
    "{provider} نوبت را بدون پاسخ به پایان رساند. در کانال، روی Continue کلیک کنید تا کار دوباره اجرا شود، یا دوباره اختصاص دهید تا آن را به عضو دیگری بدهید.",
  "error.provider.acpProcessStopped": "{provider} قبل از پاسخ دادن متوقف شد. دوباره پیام را ارسال کنید.",
  "error.provider.acpProcessStoppedWithOutput":
    "{provider} قبل از پاسخ دادن متوقف شد. دوباره پیام را ارسال کنید. نوشته است: {detail}",
  "error.provider.lowMemoryStopped":
    "{provider} در حالی که حافظه این سرور کم بود متوقف شد. بگذارید عامل‌ها کمتری همزمان کار کنند، سپس دوباره پیام را ارسال کنید.",
  "error.provider.lowMemoryStoppedHosted":
    "{provider} در حالی که حافظه این سرور کم بود متوقف شد. بگذارید عامل‌ها کمتری همزمان کار کنند، سپس دوباره پیام را ارسال کنید. یک طرح بزرگتر به سرور حافظه بیشتری می‌دهد.",
  "error.provider.chatgptPageFailed": "OpenBot نتوانست صفحهٔ اتصال ChatGPT را باز کند.",
  "error.provider.noneReady": "هیچ ارائه‌دهنده‌ای برای عامل آماده نیست.",
  "error.provider.claudeTurnActive": "پیش از تازه‌سازی زمینهٔ Claude، صبر کنید نوبت فعال آن تمام شود.",
  "error.provider.codexLoginRequired": "Codex به ورود با اشتراک ChatGPT نیاز دارد. `codex login` را اجرا کنید.",
  "error.provider.cliUpdateFailed": "OpenBot نتوانست CLI {provider} را به‌روز کند. {reason}",
  "error.provider.tryAgain": "دوباره تلاش کنید.",
  "error.provider.noAgentProcess": "{provider} پردازه‌ای برای این عامل در حال اجرا ندارد.",
  "error.provider.stoppedBeforeAgentProcess": "{provider} پیش از شروع پردازهٔ عامل متوقف شد.",
  "error.provider.archiveUnreadable": "بایگانی زمان اجرا خواندنی نیست یا از قالب پشتیبانی‌نشده‌ای استفاده می‌کند.",
  "error.provider.antigravityMissing": "Gemini بارگیری نشده است. برای ادامه، آن را از OpenBot بارگیری کنید.",
  "error.provider.antigravityNotStarted": "سرور Gemini پیدا شد، اما نسخهٔ آن خواندنی نیست.",
  "error.provider.antigravityOverrideInvalid":
    "سرور Gemini در OPENBOT_ANTIGRAVITY_PATH وجود ندارد یا اجراشدنی نیست. مسیر را درست یا متغیر را حذف کنید و سپس OpenBot را دوباره راه‌اندازی کنید.",
  "error.provider.antigravityVersionUnreadable": "خواندن نسخهٔ سرور Gemini ممکن نشد.",
  "error.provider.antigravitySignIn": "برای استفاده از Gemini با Google وارد شوید.",
  "error.provider.antigravityModelAtCapacity":
    "گوگل اکنون ظرفیت رایگانی برای این مدل Gemini ندارد. سهمیه طرح شما علت نیست. چند دقیقه دیگر دوباره امتحان کنید یا مدل دیگری را انتخاب کنید.\n{detail}",
  "error.provider.antigravityRateLimited":
    "Gemini به‌دلیل محدودیت نرخ یا رسیدن سهمیهٔ طرح، درخواست را نپذیرفت. چند دقیقه صبر کنید یا مدل دیگری انتخاب و سپس دوباره تلاش کنید.\n{detail}",
  "error.provider.antigravityQuotaReached":
    "Google می‌گوید به یکی از محدودیت‌های استفاده از Gemini رسیده‌اید. ممکن است محدودیت فقط برای یک مدل باشد؛ بنابراین صفحهٔ مصرف طرح شما می‌تواند مصرف باقی‌ماندهٔ بیشتری نشان دهد. مدل دیگری از Gemini انتخاب کنید یا تا بازنشانی محدودیت صبر کنید.\n{detail}",
  "error.provider.antigravityQuotaLocked":
    "Google گروهی از مدل‌ها را در طرح شما متوقف کرد تا زمانی که محدودیت بازنشانی شود. مدل Gemini دیگری می‌تواند همین حد را داشته باشد. منتظر تنظیم مجدد باشید یا مدلی را از ارائه دهنده دیگری انتخاب کنید.\n{detail}",
  "error.provider.antigravityModelUnavailable":
    "Gemini اکنون نمی‌تواند از این مدل استفاده کند. مدل دیگری انتخاب و سپس دوباره تلاش کنید.\n{detail}",
  "error.provider.antigravityServiceFailure":
    "سرویس Gemini از Google نتوانست درخواست را کامل کند. چند دقیقهٔ دیگر دوباره تلاش کنید.\n{detail}",
  "error.provider.antigravitySignInRefused":
    "Google ورود به سیستم Gemini را برای این درخواست نپذیرفت. دوباره پیام خود را ارسال کنید اگر خطا ادامه داشت، Gemini را دوباره در تنظیمات وصل کنید.\n{detail}",
  "error.provider.antigravityToolFormatRefused":
    "Gemini نمی‌تواند قالب ورودی ابزار را از یکی از برنامه‌های شما بخواند، بنابراین این عامل پاسخ نداد. در بازارچه، Apps، هر بار یک برنامه را خاموش کنید و دوباره پیام خود را ارسال کنید، یا مدلی را از ارائه دهنده دیگری انتخاب کنید.",
  "error.provider.antigravityRequestRejected":
    "Gemini این درخواست را رد کرد. مدل دیگری را انتخاب کنید، سپس دوباره پیام خود را ارسال کنید. اگر دوباره شکست خورد، یک گفت‌وگو جدید را شروع کنید.\n{detail}",
  "error.provider.antigravityNetwork": "Gemini ارتباط خود را با گوگل قطع کرد. دوباره پیام خود را ارسال کنید ({cause})",
  "error.provider.antigravitySessionRejected":
    "Gemini این درخواست را رد کرد و دلیل را بیان نکرد. یک مورد در تاریخچه گفت‌وگو می‌تواند باعث این مشکل شود، مانند تصویری که عامل باز کرده است. OpenBot یک جلسه جدید Gemini را با سابقه گفت‌وگو آغاز کرد. دوباره امتحان کنید. اگر خطا ادامه داشت، مدل دیگری را انتخاب کنید.",
  "error.provider.antigravityHistoryUnreadable":
    "Gemini نتوانست تاریخچه ذخیره شده این گفت‌وگو را بخواند. OpenBot یک جلسه جدید Gemini را با سابقه گفت‌وگو آغاز کرد. دوباره پیام خود را ارسال کنید",
  "error.provider.acpTurnStuck":
    "{provider} به نوبت قبلی خود پایان نداد، بنابراین این پیام را نپذیرفت. OpenBot یک جلسه {provider} جدید با سابقه گفت‌وگو آغاز کرد. دوباره پیام خود را ارسال کنید",
  "error.provider.antigravityLicenseRefused":
    "گوگل می‌گوید حساب شما مجوز استفاده از این مدل را ندارد. مدل دیگری را انتخاب کنید، سپس دوباره پیام خود را ارسال کنید.\n{detail}",
  "error.provider.antigravityLocationUnsupported":
    "Google اجازه نمی‌دهد Gemini از محل شبکه رایانه‌ای که این عامل را اجرا می‌کند کار کند. از Gemini در رایانه دیگری استفاده کنید یا ارائه دهنده دیگری را برای این عامل انتخاب کنید.\n{detail}",
  "error.provider.antigravityTurnStopped":
    "Gemini به دلیل یک خطا متوقف شد. دوباره پیام خود را ارسال کنید اگر دوباره متوقف شد، مدل یا ارائه دهنده دیگری را انتخاب کنید.",
  "error.provider.antigravityConnectionLost":
    "Gemini ارتباط خود را با عامل خود از دست داد و متوقف شد. برای ادامه پیام دهید.",
  "error.provider.grokServiceFailure":
    "سرویس Grok مشغول است یا دارای خطا است. چند دقیقه دیگر دوباره امتحان کنید یا مدل دیگری را انتخاب کنید.",
  "error.provider.grokConnectionFailed":
    "Grok نمی‌تواند به سرویس خود وصل شود. اتصال اینترنت خود را بررسی کنید، سپس دوباره پیام را ارسال کنید.",
  "error.provider.grokRefused":
    "مدل گروک این درخواست را رد کرد. درخواست را تغییر دهید یا مدل دیگری را برای این عامل انتخاب کنید، سپس دوباره امتحان کنید.\n{detail}",
  "error.provider.antigravityRemoteWindowsSignIn":
    "در هاست ویندوز، Gemini صفحه گوگل را در خود میزبان باز می‌کند. Gemini را در رایانه میزبان وصل کنید.",
  "error.provider.cursorArchivePath": "فایل بایگانی Cursor پیش‌بینی‌نشده است.",
  "error.provider.cursorChecksum": "چک‌سام زمان اجرای Cursor یکی نیست.",
  "error.provider.cursorReleaseShape": "ساختار نسخهٔ Cursor پیش‌بینی‌نشده است.",
  "error.provider.cursorMissing": "Cursor بارگیری نشده است. برای ادامه، آن را از OpenBot بارگیری کنید.",
  "error.provider.cursorNotStarted": "عامل Cursor پیدا شد، اما نسخهٔ آن خواندنی نیست.",
  "error.provider.cursorVersionUnreadable": "خواندن نسخهٔ عامل Cursor ممکن نشد.",
  "error.provider.cursorSignIn": "برای استفاده از Cursor با Cursor وارد شوید یا CURSOR_API_KEY را تنظیم کنید.",
  "error.provider.cursorSignInUnusable":
    "مکان نما نمی‌تواند با ورود به سیستم شما به سرور خود متصل شود. اتصال اینترنت خود را بررسی کنید، سپس دوباره وارد مکان نما شوید.",
  "error.provider.copilotAccountRefused":
    "GitHub به این حساب اجازه استفاده از Copilot CLI را نمی‌دهد. ورود مجدد به سیستم کمکی نمی‌کند. از سرپرست سازمان GitHub خود بخواهید که خط مشی Copilot CLI را روشن کند یا طرح Copilot شما را بررسی کند.",
  "error.provider.cursorNoModels":
    "مکان نما لیست مدل‌های خود را ارسال نکرد. برای ورود دوباره به مکان نما، Connect را انتخاب کنید. اگر این پیام باقی ماند، بررسی کنید که طرح مکان‌نما شما شامل مدل‌هایی باشد.",
  "error.provider.geminiNoModels":
    "Gemini لیست مدل‌های خود را ارسال نکرد. برای ورود مجدد با Google، Connect را انتخاب کنید. اگر این پیام باقی ماند، بررسی کنید که حساب Google شما می‌تواند از Gemini استفاده کند.",
  "error.provider.clineArchivePath": "مسیر بایگانی Cline پیش‌بینی‌نشده است.",
  "error.provider.clinePackageMismatch": "بستهٔ Cline با فهرست زمان‌های اجرا یکی نیست.",
  "error.provider.clineChecksum": "چک‌سام زمان اجرای Cline یکی نیست.",
  "error.provider.clineLicenseChecksum": "چک‌سام مجوز Cline یکی نیست.",
  "error.provider.clineMissing": "Cline بارگیری نشده است. برای ادامه، آن را از OpenBot بارگیری کنید.",
  "error.provider.clineOutdated": "Cline CLI {version} قدیمی است. OpenBot به نسخهٔ 3.0.68 یا جدیدتر نیاز دارد.",
  "error.provider.clineNotStarted": "Cline شروع نشد. در ترمینال `cline --version` را اجرا کنید.",
  "error.provider.clineVersionUnreadable": "خواندن نسخهٔ Cline CLI ممکن نشد.",
  "error.provider.clineSignIn": "برای استفاده از Cline با Cline وارد شوید یا CLINE_API_KEY را تنظیم کنید.",
  "error.provider.kimiArchivePath": "مسیر بایگانی Kimi پیش‌بینی‌نشده است.",
  "error.provider.kimiChecksum": "چک‌سام زمان اجرای Kimi یکی نیست.",
  "error.provider.kimiLicenseChecksum": "چک‌سام مجوز Kimi یکی نیست.",
  "error.provider.kimiMissing": "Kimi بارگیری نشده است. برای ادامه، آن را از OpenBot بارگیری کنید.",
  "error.provider.kimiOutdated": "Kimi CLI {version} قدیمی است. OpenBot به نسخهٔ 1.52.0 یا جدیدتر نیاز دارد.",
  "error.provider.kimiNotStarted": "Kimi شروع نشد. در ترمینال `kimi --version` را اجرا کنید.",
  "error.provider.kimiVersionUnreadable": "خواندن نسخهٔ Kimi CLI ممکن نشد.",
  "error.provider.kimiSignIn": "برای استفاده از Kimi با Kimi Code وارد شوید.",
  "error.provider.kimiAccessDenied":
    "کیمی دسترسی را رد کرد (HTTP 403). بررسی کنید که آیا طرح شما شامل کد کیمی و مدل انتخاب شده است یا خیر.",
  "error.provider.kimiRejectedRequest":
    "کیمی درخواست را رد کرد (HTTP {status}). قبل از اینکه دوباره امتحان کنید، مدل، فایل‌ها و برنامه‌های متصل را بررسی کنید.",
  "error.provider.devinSignIn": "برای استفاده از Devin با Devin وارد شوید.",
  "error.provider.copilotSignIn":
    "برای استفاده از GitHub Copilot با GitHub وارد شوید یا COPILOT_GITHUB_TOKEN را تنظیم کنید.",
  "error.provider.mistralSignIn": "با Mistral وارد شوید یا MISTRAL_API_KEY را برای استفاده از Mistral تنظیم کنید.",
  "error.provider.hermesMissing": "Hermes Agent نصب نشده است. آن را نصب و سپس دوباره تلاش کنید.",
  "error.provider.hermesNotStarted": "Hermes Agent شروع نشد. در ترمینال `hermes --version` را اجرا کنید.",
  "error.provider.hermesVersionUnreadable": "خواندن نسخهٔ Hermes Agent ممکن نشد.",
  "error.provider.hermesSignIn":
    "برای استفاده از Hermes با Nous Portal وارد شوید یا در ترمینال `hermes setup` را اجرا کنید.",
  "error.provider.hermesImageRejected":
    "مدل نمی‌تواند از تصویری در این گفت‌وگو استفاده کند. یک تصویر کوچکتر ارسال کنید یا از فایل دیگری استفاده کنید.",
  "error.provider.hermesRequestInvalid":
    "مدل فرمت درخواست هرمس را رد کرد. یک گفت‌وگو جدید شروع کنید یا مدل دیگری را انتخاب کنید.",
  "error.provider.hermesTurnFailed":
    "هرمس نتوانست این نوبت را تمام کند. اگر پاسخ آن دلیل می‌آورد، همان کاری را که می‌گوید انجام دهید. اگر نه، سرور MCP این عامل ممکن است در دسترس نباشد: آن را در بازارچه، Apps بررسی کنید، سپس دوباره پیام خود را ارسال کنید.",
  "error.provider.hermesProviderFailed":
    "هرمس نتوانست این نوبت را تمام کند زیرا ارائه دهنده مدل آن خطایی را برگردانده است. آنچه را که پیام ارائه دهنده زیر می‌گوید انجام دهید، یا مدل دیگری را برای این عامل انتخاب کنید، سپس دوباره پیام خود را ارسال کنید.\n{detail}",
  "error.provider.hermesRefused":
    "هرمس این پیام را قبل از شروع آن رد کرد. دوباره بفرست اگر هرمس هر پیامی را رد کرد، OpenBot را در رایانه‌ای که این عامل را اجرا می‌کند، مجددا راه اندازی کنید.",
  "error.provider.hermesConnectionLost":
    "هرمس در طول این پیام ارتباط خود را از دست داد، بنابراین نمی‌داند که آیا کار به پایان رسیده است یا خیر. قبل از ارسال مجدد پیام، بررسی کنید که عامل چه کاری انجام داده است.",
  "error.provider.hermesModelSwitchFailed":
    "هرمس نمی‌توانست به آن مدل تغییر کند. نام مدل و ارائه دهنده را در پیام خود بررسی کنید یا مدلی را برای این عامل در انتخابگر مدل انتخاب کنید.",
  "error.provider.copilotThinkingRejected":
    "GitHub Copilot نمی‌توانست از این مدل استفاده کند: مدل تنظیمات تفکر خود را قبول نکرد. مدل دیگری را برای این عامل انتخاب کنید، سپس دوباره پیام خود را ارسال کنید.",
  "error.provider.copilotAnswerIncomplete":
    "مدل قبل از کامل شدن پاسخ متوقف شد. دوباره پیام خود را ارسال کنید یا مدل دیگری را برای این عامل انتخاب کنید.",
  "error.provider.usageLimitReached": "حساب به محدودیت استفاده رسیده است.",
  "error.provider.claudeContextFull":
    "این گفت‌وگو برای Claude خیلی طولانی شد. OpenBot یک جلسه جدید Claude Code را با سابقه گفت‌وگو آغاز کرد. دوباره امتحان کنید.",
  "error.provider.codexContextFull":
    "این گفت‌وگو برای {provider} خیلی طولانی شد. OpenBot یک جلسه {provider} جدید با سابقه گفت‌وگو اخیر آغاز کرد. دوباره پیام خود را ارسال کنید اگر این پیام برگشت، تنظیمات عامل را باز کنید و یک گفت‌وگو جدید شروع کنید.",
  "error.provider.codexContextRestarted":
    "این گفت‌وگو برای {provider} خیلی طولانی شد. OpenBot یک جلسه {provider} جدید با سابقه گفت‌وگو اخیر شروع کرد و دوباره پیام شما را ارسال کرد.",
  "error.provider.claudeApiKeyNoCredit":
    "موجودی اعتبار کلید Anthropic API بسیار کم است. طرح Claude برای درخواست‌ها با کلید API پولی پرداخت نمی‌کند. اعتبار را در Anthropic Console اضافه کنید یا در تنظیمات وارد Claude شوید و حساب Claude را در منوی مدل عامل انتخاب کنید.",
  "error.provider.claudeAccountNoCredit":
    "موجودی اعتبار حساب Claude شما بسیار کم است. برخی از درخواست‌ها، مانند حالت سریع، از اعتبار استفاده استفاده می‌کنند، همچنین زمانی که طرح Claude شما استفاده باقی مانده باشد. اعتبار استفاده را در حساب Claude خود اضافه کنید یا مدل دیگری را در منوی مدل عامل انتخاب کنید.",
  "error.provider.claudeExternalApiKeyRefused":
    "Claude Code از یک کلید Anthropic API استفاده می‌کند که معتبر نیست، به جای طرح Claude شما. کلید را از تنظیمات Claude Code یا متغیرهای محیطی بردارید، سپس OpenBot را مجددا راه اندازی کنید.",
  "error.provider.claudeCustomEndpointBilling":
    "Claude Code درخواست‌ها را به {host} می‌فرستد، نه به Anthropic: تنظیمات Claude Code یا متغیرهای محیطی این آدرس API را تنظیم می‌کنند. {host} درخواست را به دلیل موجودی حساب رد کرد، نه به دلیل طرح Claude شما. وجوهی را به حساب {host} خود اضافه کنید یا مدل دیگری را در منوی مدل عامل انتخاب کنید.\n{detail}",
  "error.provider.claudeServiceBlocked":
    "سرویس Claude این درخواست را مسدود کرد. این معمولاً یک مشکل کوتاه در سمت Claude است، نه مشکلی با حساب شما. چند دقیقه دیگر دوباره پیام را ارسال کنید.",
  "error.provider.foreignReasoning":
    "{provider} استدلال قبلی این گفت‌وگو را نپذیرفت، چون حساب یا کلید API دیگری آن را دریافت کرده بود. OpenBot نشست تازه‌ای برای {provider} با تاریخچهٔ گفت‌وگو شروع کرد. دوباره تلاش کنید.",
  "error.provider.blankHistoryText":
    "مدل این گفت‌وگو را نپذیرفت، زیرا تاریخچه ذخیره شده آن دارای یک پیام خالی است. OpenBot یک جلسه {provider} جدید با سابقه گفت‌وگو آغاز کرد. دوباره امتحان کنید.",
  "error.provider.codexHistoryItemMissing":
    "Codex نتوانست این گفت‌وگو را ادامه دهد، زیرا یک مورد در تاریخچه ذخیره شده آن وجود ندارد. OpenBot یک جلسه Codex جدید با تاریخچه گفت‌وگو آغاز کرد. دوباره امتحان کنید.",
  "error.provider.codexRequestRefused":
    "{provider} درخواست این گفت‌وگو را رد کرد و دلیل آن را بیان نکرد. این می‌تواند در یک گفت‌وگو طولانی با بسیاری از تصاویر رخ دهد. OpenBot یک جلسه {provider} جدید با سابقه گفت‌وگو آغاز کرد. دوباره امتحان کنید.",
  "error.provider.codexSafetyBlocked":
    "{provider} این پیام را به دلیل قوانین ایمنی آن مسدود کرد: {reason} عامل اکنون این پیام را نمی‌بیند، بنابراین پیام‌های بعدی شما را متوقف نمی‌کند. درخواست خود را دوباره با کلمات مختلف ارسال کنید.",
  "error.provider.codexSafetyBlockedKept":
    "{provider} این پیام را به دلیل قوانین ایمنی آن مسدود کرد: {reason} اگر {provider} پیام‌های بعدی شما را نیز مسدود کرد، یک گفت‌وگو جدید را شروع کنید.",
  "error.provider.claudeSafetyBlocked":
    "{provider} این پیام را به دلیل قوانین ایمنی آن مسدود کرد. عامل اکنون این پیام را نمی‌بیند، بنابراین پیام‌های بعدی شما را متوقف نمی‌کند. درخواست خود را دوباره با کلمات مختلف ارسال کنید.",
  "error.provider.claudeSafetyBlockedKept":
    "{provider} این پیام را به دلیل قوانین ایمنی آن مسدود کرد. اگر {provider} پیام‌های بعدی شما را نیز مسدود می‌کند، یک گفت‌وگو جدید شروع کنید.",
  "error.provider.codexAudioRefused":
    "این مدل نمی‌تواند به صدا گوش دهد، بنابراین صدا را در این گفت‌وگو قبول نکرد. OpenBot یک جلسه Codex جدید با تاریخچه گفت‌وگو آغاز کرد. برای ادامه، دوباره درخواست خود را ارسال کنید و از عامل بخواهید بدون صدا کار کند. برای بررسی صدا، مدلی را انتخاب کنید که بتواند در منوی مدل عامل به صدا گوش دهد.",
  "error.provider.codexAudioUnreadable":
    "مدل نمی‌تواند صدا را در این گفت‌وگو بخواند. OpenBot یک جلسه Codex جدید با تاریخچه گفت‌وگو آغاز کرد. دوباره امتحان کنید. اگر فایل صوتی ارسال کردید، فایل دیگری را ارسال کنید.",
  "error.provider.codexAccountSettingsUnreadable":
    "Codex نتوانست تنظیمات حساب ChatGPT شما را بارگیری کند، بنابراین عامل متوقف شد. دوباره امتحان کنید. اگر دوباره متوقف شد، Reconnect for ChatGPT را در تنظیمات سرور → ارائه دهندگان انتخاب کنید.",
  "error.provider.imageTooSmall":
    "مدل در این گفت‌وگو تصویری را قبول نکرد زیرا تصویر بسیار کوچک است. OpenBot یک جلسه {provider} جدید با سابقه گفت‌وگو آغاز کرد. دوباره امتحان کنید.",
  "error.provider.imageTooLarge":
    "مدل در این گفت‌وگو تصویری را قبول نکرد زیرا تصویر بسیار بزرگ است. OpenBot یک جلسه {provider} جدید با سابقه گفت‌وگو آغاز کرد. دوباره امتحان کنید.",
  "error.provider.imageCountLimit":
    "مدل این گفت‌وگو را قبول نکرد زیرا گفت‌وگو تصاویر بسیار زیادی دارد. OpenBot یک جلسه {provider} جدید با سابقه گفت‌وگو آغاز کرد. دوباره امتحان کنید.",
  "error.provider.imageCountLimitRepeated":
    "مدل دوباره این گفت‌وگو را قبول نکرد: تصاویر بسیار زیادی دارد. یک کار بیشتر از آنچه این مدل می‌پذیرد تصاویر را باز می‌کند، بنابراین یک جلسه جدید کمکی نمی‌کند. گفت‌وگو جدید را انتخاب کنید و از عامل بخواهید در هر مرحله تصاویر کمتری را باز کند یا مدلی را انتخاب کنید که تصاویر بیشتری را بپذیرد.",
  "error.provider.imageUnreadable":
    "مدل نمی‌تواند تصویری را در این گفت‌وگو بخواند. OpenBot یک جلسه {provider} جدید با سابقه گفت‌وگو آغاز کرد. دوباره امتحان کنید. اگر تصویری ارسال کردید، عکس دیگری ارسال کنید.",
  "error.provider.requestTooLarge":
    "این گفت‌وگو برای ارسال به مدل خیلی بزرگ شد. تصاویر در گفت‌وگو اغلب باعث این امر می‌شوند. OpenBot یک جلسه {provider} جدید با سابقه گفت‌وگو آغاز کرد. دوباره امتحان کنید.",
  "error.provider.opencodeSessionRejected":
    "OpenCode درخواست را نپذیرفت و دلیلش را نگفت. این اتفاق ممکن است در گفت‌وگوی طولانی یا پس از تغییر مدل رخ دهد. OpenBot نشست تازه‌ای برای OpenCode با تاریخچهٔ گفت‌وگو شروع کرد. دوباره تلاش کنید. اگر خطا ادامه داشت، مدل دیگری یا میزان تلاش کمتری انتخاب کنید.",
  "error.provider.opencodeInputRefused":
    "این مدل محتوای این گفت‌وگو را رد کرد و دلیل آن را اعلام نکرد. یک فایل در گفت‌وگو، مانند یک PDF یا یک تصویر، می‌تواند باعث این مشکل شود. OpenBot یک جلسه OpenCode جدید با سابقه گفت‌وگو آغاز کرد. پیام خود را دوباره بدون فایل ارسال کنید یا مدل دیگری را انتخاب کنید.",
  "error.provider.opencodeCompactionFailed":
    "مدل نتوانست این گفت‌وگو طولانی را خلاصه کند تا در پنجره زمینه خود جا باز کند. OpenBot یک جلسه OpenCode جدید با سابقه گفت‌وگو آغاز کرد. دوباره امتحان کنید. اگر خطا ادامه داشت، مدل قوی‌تری را انتخاب کنید.",
  "error.provider.museMcpStartupFault":
    "Muse نتوانست سرور MCP را شروع کند و MCP را در این نشست مسدود کرد. OpenBot نشست تازه‌ای برای Muse با تاریخچهٔ گفت‌وگو شروع کرد. دوباره تلاش کنید. اگر خطا ادامه داشت، Computer Use یا سرور MCP ناموفق این عامل را خاموش کنید.",
  "error.provider.claudeSessionMissing":
    "Claude Code نتوانست جلسه ذخیره شده این گفت‌وگو را پیدا کند. OpenBot یک جلسه جدید Claude Code را با سابقه گفت‌وگو آغاز کرد. دوباره امتحان کنید.",
  "error.provider.claudeMcpHistoryRefused":
    "مدل نمی‌تواند تماس ابزار قبلی را در این گفت‌وگو بخواند. OpenBot یک جلسه جدید Claude Code را با سابقه گفت‌وگو آغاز کرد. دوباره امتحان کنید. اگر خطا ادامه داشت، مدل دیگری را انتخاب کنید.",
  "error.provider.opencodeSessionMissing":
    "OpenCode نتوانست جلسه ذخیره شده این گفت‌وگو را پیدا کند. OpenBot یک جلسه OpenCode جدید با سابقه گفت‌وگو آغاز کرد. دوباره امتحان کنید.",
  "error.provider.sessionTurnLimit":
    "سرویس مدل فقط به تعداد معینی از نوبت در یک جلسه اجازه می‌دهد و این گفت‌وگو به آن رسید. OpenBot یک جلسه {provider} جدید با سابقه گفت‌وگو آغاز کرد. دوباره امتحان کنید.",
  "error.provider.grokSignIn": "برای استفاده از Grok، `grok login` را اجرا کنید یا XAI_API_KEY را تنظیم کنید.",
  "error.provider.acpSignInNoStart":
    "ارائه‌دهنده شروع نشد، بنابراین ورود به سیستم شروع نشد. دوباره امتحان کنید یا OpenBot را مجددا راه اندازی کنید.",
  "error.provider.acpSignInTimedOut": "مهلت ورود به پایان رسید.",
  "error.provider.acpSignInStopped": "ورود پیش از کامل‌شدن متوقف شد.",
  "error.provider.geminiNoBrowserUseCode":
    "این رایانه هیچ مرورگری برای ورود به سیستم Google ندارد. ورود با کد را انتخاب کنید، پیوند را در هر دستگاهی باز کنید، سپس کد را جایگذاری کنید.",
  "error.provider.geminiOtherDeviceUseCode":
    "Gemini می‌تواند صفحه ورود به سیستم خود را فقط در رایانه‌ای که آن را اجرا می‌کند نشان دهد. ورود با کد را انتخاب کنید، پیوند را در هر دستگاهی باز کنید، سپس کد را جایگذاری کنید.",
  "error.provider.geminiOtherDeviceAccount":
    "Gemini می‌تواند صفحه ورود به سیستم خود را فقط در رایانه‌ای که آن را اجرا می‌کند نشان دهد. افزودن حساب با کد را انتخاب کنید، پیوند را در هر دستگاهی باز کنید، سپس کد را جایگذاری کنید.",
  "error.provider.geminiBrowserUnavailable":
    "Gemini نتوانست صفحهٔ ورود را باز کند. مرورگر و xdg-utils را نصب و سپس از نشست دسکتاپ در این میزبان وصل شوید. سروری که دسکتاپ ندارد نمی‌تواند این ورود را کامل کند.",
  "error.provider.geminiBrowserOpenFailed":
    "Gemini نتوانست صفحهٔ ورود را در مرورگرتان باز کند. مرورگر پیش‌فرض را بررسی و دوباره وصل شوید.",
  "error.provider.acpSignInFailed": "ورود کامل نشد.",
  "error.provider.acpSignInFailedReason": "ورود کامل نشد: {reason}",
  "error.provider.acpSignInNetwork":
    "ورود به سیستم نمی‌تواند به سرور ارائه دهنده برسد. اتصال شبکه و تنظیمات DNS رایانه‌ای که OpenBot را اجرا می‌کند بررسی کنید، سپس دوباره امتحان کنید.",
  "error.provider.acpSignOutFailed": "خروج کامل نشد.",
  "error.provider.acpSignOutFailedReason": "خروج کامل نشد: {reason}",
  "error.provider.acpSignInMethodMissing":
    "این ارائه‌دهنده در این رایانه این روش ورود را ندارد. ارائه‌دهنده را به‌روز و دوباره تلاش کنید.",
  "error.provider.httpsSignInLinkOnly": "فقط پیوندهای HTTPS ورود را می‌توان در مرورگر باز کرد.",
  "error.provider.geminiKeyRefused":
    "Gemini کلید API ذخیره‌شده را نپذیرفت. کلید را از تنظیمات جایگزین یا حذف و سپس دوباره وصل شوید.",
  "error.provider.geminiKeyRateLimited":
    "Gemini این درخواست را رد کرد زیرا کلید Gemini API ذخیره شده شما به حد مجاز یا سهمیه آن رسیده است. کلید به جای طرح Google شما استفاده می‌شود. چند دقیقه صبر کنید یا مدل دیگری را انتخاب کنید، سپس دوباره امتحان کنید. برای استفاده از طرح Google خود، کلید را در تنظیمات بردارید.\n{detail}",
  "error.provider.geminiKeyQuotaZero":
    "کلید Gemini API ذخیره شده شما هیچ سهمیه ای برای این مدل ندارد. کلید به جای طرح Google شما استفاده می‌شود. مدل دیگری را انتخاب کنید یا کلید را در تنظیمات برای استفاده از طرح Google خود بردارید.\n{detail}",
  "error.provider.geminiAccountSettingsUnreadable":
    "Gemini نمی‌تواند فایل تنظیمات این حساب را باز کند، بنابراین نمی‌تواند وارد سیستم شود. این حساب را حذف کرده و دوباره اضافه کنید.",
  "error.provider.geminiSettingsUnreadable":
    "Gemini نمی‌تواند فایل تنظیمات خود را در این رایانه باز کند، بنابراین نمی‌تواند به سیستم وارد شود. از سایر برنامه‌هایی که از Gemini استفاده می‌کنند خارج شوید، سپس خارج شده و OpenBot را دوباره باز کنید.",
  "error.provider.geminiVerificationRequired":
    "قبل از اینکه Gemini بتواند پاسخ دهد، Google باید حساب شما را تأیید کند. حساب Google خود را در یک مرورگر تأیید کنید، سپس دوباره پیام خود را ارسال کنید.",
  "error.provider.keyProviderRefused":
    "{provider} کلید API ذخیره‌شده را نپذیرفت. کلید را از تنظیمات جایگزین یا حذف و سپس دوباره تلاش کنید.",
  "error.provider.keyProviderNoBalance":
    "حساب {provider} مربوط به کلید API ذخیره‌شده اعتباری ندارد. به حساب اعتبار اضافه و سپس دوباره تلاش کنید.",
  "error.provider.keyProviderLowCredit":
    "حساب {provider} کلید API ذخیره شده اعتبار کافی برای پاسخ از این مدل ندارد. اعتبار را به حساب اضافه کنید، یا مدل دیگری را انتخاب کنید، سپس دوباره امتحان کنید.",
  "error.provider.modelServiceRefused":
    "سرویس مدل این درخواست را رد کرد. مدل دیگری را انتخاب کنید یا دسترسی خود را به این مدل در سرویس بررسی کنید.",
  "error.provider.modelServiceRefusedReason":
    "سرویس مدل این درخواست را رد کرد: {reason}. مدل دیگری را انتخاب کنید یا دسترسی خود را به این مدل در سرویس بررسی کنید.",
  "error.provider.messageTooLarge": "OpenBot، {provider} را متوقف کرد چون پیامی بزرگ‌تر از {limit} MB فرستاد.",
  "error.provider.customAgentIdInvalid":
    "شناسهٔ عامل باید فقط حروف کوچک انگلیسی، رقم یا `-` داشته باشد و شناسهٔ ارائه‌دهندهٔ داخلی نباشد.",
  "error.provider.customAgentEnvInvalid":
    "نام متغیر باید فقط حرف، رقم یا `_` داشته باشد و با رقم شروع نشود. از هر نام یک بار و حداکثر از 16 نام استفاده کنید.",
  "error.provider.customAgentUsagePromptInvalid": "فرمان استفاده باید یک خط و حداکثر 256 نویسه باشد.",
  "error.provider.customAgentCommandInvalid": "فرمان باید مسیر کامل، مسیری با آغاز ~/ یا نام فرمانی بدون فاصله باشد.",
  "error.provider.customAgentArgsInvalid": "آرگومان نمی‌تواند شکست خط داشته باشد. حداکثر از 32 آرگومان استفاده کنید.",
  "error.provider.customAgentWindowsScript":
    "آرگومان‌های فرمان .cmd یا .bat فقط می‌توانند حرف، رقم و نویسه‌های - _ . , : = @ + / \\ داشته باشند.",
  "error.provider.customAgentNotFound": "OpenBot نمی‌تواند {command} را پیدا کند. مسیر کامل فرمان را وارد کنید.",
  "error.provider.customAgentCheckTimedOut": "عامل طی 20 ثانیه پاسخ نداد.",
  "error.provider.customAgentCheckStopped": "عامل پیش از پاسخ‌دادن متوقف شد.",
  "error.provider.customAgentProtocolVersion":
    "عامل از نسخهٔ ACP {version} استفاده می‌کند. OpenBot از نسخهٔ 1 استفاده می‌کند.",
  "error.provider.customAgentCheckFailed": "عامل به‌عنوان عامل ACP پاسخ نداد.",
  "error.provider.customAgentRemoveBusy": "پیش از حذف این عامل سفارشی، صبر کنید نوبت فعال و صف تمام شوند.",
  "error.provider.customAgentNone": "هیچ عامل سفارشی‌ای ذخیره نشده است.",
  "error.provider.customAgentsUnavailable":
    "این سرور نمی‌تواند عامل‌های سفارشی‌اش را تغییر دهد. OpenBot را در آن به‌روز کنید.",
  "error.provider.customAgentMissing": "این عامل سفارشی اکنون ذخیره نشده است. مدل دیگری انتخاب کنید.",
  "error.provider.customAgentSignIn": "با فرمان خود عامل وارد شوید و سپس دوباره تلاش کنید.",
  "error.provider.customAgentsReadOnly":
    "عامل‌های سفارشی ذخیره‌شده را نسخهٔ جدیدتری از OpenBot نوشته یا خواندن فایل ممکن نیست. برای تغییرشان OpenBot را به‌روز کنید.",
  "error.provider.customAgentNoSecureStorage":
    "این رایانه فضای ذخیره‌سازی امن ندارد؛ بنابراین مقدارهای محیطی ذخیره نمی‌شوند. آن‌ها را حذف و دوباره تلاش کنید.",
  "error.provider.customAgentNotSaved": "این عامل سفارشی ذخیره نشده است. فهرست را تازه‌سازی و دوباره تلاش کنید.",
  "error.provider.customAgentWorkspaceOnly":
    "{reason}. گزینهٔ «فقط فضای کاری» مانع این کار است. «دسترسی کامل» را امتحان کنید.",
  "error.provider.customAgentModelsNotListed": "{agent} مدل‌های آن را فهرست نکرده است. {reason}",
  "error.provider.customAgentTooMany": "می‌توانید حداکثر {count} عامل سفارشی ذخیره کنید.",
  "error.provider.customAgentEnvValueMissing": "مقداری برای {name} وارد کنید.",
  "error.provider.off": "{provider} در OpenBot خاموش است. ابتدا آن را از تنظیمات ارائه‌دهنده روشن کنید.",
  "error.provider.inUse": "عاملی از {provider} استفاده می‌کند. پیش از خاموش‌کردن ارائه‌دهنده، مدل عامل را تغییر دهید.",
  "error.provider.useBusy": "صبر کنید بررسی ارائه‌دهنده یا ورود تمام شود و سپس دوباره تلاش کنید.",
  "error.provider.useSettingsReadOnly":
    "خواندن تنظیمات ذخیره‌شدهٔ ارائه‌دهنده ممکن نیست. پیش از تغییرشان، OpenBot را به‌روز کنید.",
  "error.provider.useChangeFailed": "OpenBot نتوانست تنظیم ارائه‌دهنده را تغییر دهد.",
  "error.provider.accountsUnsupported": "{provider} فقط می‌تواند یک حساب داشته باشد.",
  "error.provider.accountPoolUnsupported":
    "{provider} نمی‌تواند عامل‌ها را در بین حساب‌ها به اشتراک بگذارد. حساب هر عامل را انتخاب کنید.",
  "error.provider.accountNeedsConnection": "پیش از افزودن حسابی دیگر، {provider} را وصل کنید.",
  "error.provider.usageResetUnsupported": "{provider} نمی‌تواند محدودیت‌های استفاده را بازنشانی کند.",
  "error.provider.signOutUnsupported": "OpenBot نمی‌تواند ورود به {provider} را قطع کند.",
  "error.provider.usageResetNotConnected": "پیش از بازنشانی مصرف، دوباره به این حساب {provider} وارد شوید.",
  "error.provider.accountLimit": "{provider} می‌تواند حداکثر {limit} حساب داشته باشد.",
  "error.provider.accountNotFound": "این حساب {provider} در این رایانه نیست. تازه‌سازی و دوباره تلاش کنید.",
  "error.provider.accountAlreadyAdded": "این حساب {provider} از قبل وصل است.",
  "error.provider.accountAlreadyAddedFromBrowser":
    "Google با یک حساب {provider} وارد شده است که قبلاً متصل است. Google از حسابی استفاده می‌کند که به مرورگر وب شما وارد شده است. برای افزودن یک حساب دیگر، افزودن حساب با کد را انتخاب کنید، سپس حساب را در صفحه Google انتخاب کنید.",
  "error.provider.accountDefault": "حساب نخست {provider} را نمی‌توان حذف کرد.",
  "error.provider.accountUsesKey":
    "این حساب {provider} از کلید API ذخیره‌شده استفاده می‌کند و ورودی ندارد. کلید را از تنظیمات سرور > ارائه‌دهندگان تغییر دهید.",
  "error.provider.accountNeedsKey":
    "یک حساب {provider} بعد از اولین حساب از یک کلید API استفاده می‌کند. OpenBot را در این دستگاه به‌روزرسانی کنید، سپس دوباره امتحان کنید.",
  "error.provider.accountKeyRefused": "{provider} این کلید API را نپذیرفت. کلید را بررسی کنید، سپس دوباره امتحان کنید.",
  "error.provider.accountKeyUnreachable":
    "OpenBot نتوانست برای بررسی کلید API به {provider} برسد. اتصال اینترنت را بررسی کنید، سپس دوباره امتحان کنید.",
  "error.provider.accountKeySignedOut": "{provider} دیگر کلید API این حساب را نمی‌پذیرد. به حساب یک کلید جدید بدهید.",
  "error.provider.accountInUse": "عاملی در این حساب مشغول کار است. پس از توقف عامل دوباره تلاش کنید.",
  "error.provider.accountsReadOnly":
    "خواندن حساب‌های ذخیره‌شدهٔ ارائه‌دهنده ممکن نیست. پیش از تغییرشان، OpenBot را به‌روز کنید.",
  "error.provider.accountSignedOut": "از این حساب {provider} خارج شده‌اید. دوباره وارد شوید.",
  "error.provider.sessionSettingUnavailable": "این تنظیم در نشست فعلی ارائه‌دهنده در دسترس نیست.",
  "error.provider.sessionSettingInvalid": "این مقدار برای این تنظیم در دسترس نیست.",
  "error.provider.sessionSettingsBusy": "پیش از تغییر تنظیم نشست، صبر کنید نوبت فعلی تمام شود.",
  "error.provider.sessionSettingsTimedOut": "جلسه عامل به موقع جواب نداد. دوباره امتحان کنید.",
  "error.provider.piOutdated":
    "Pi {version} قدیمی است. برای پشتیبانی از RPC بومی و MCP، Pi 1.1.0 یا جدیدتر را نصب کنید.",
  "error.provider.nativeMissing": "{provider} CLI نصب نشده است. آن را از تنظیمات بارگیری کنید.",
  "error.provider.nativeNotStarted":
    "OpenBot {provider} را که شما نصب کردید پیدا کرد، اما شروع نشد. {provider} خود را به‌روزرسانی یا دوباره نصب کنید، سپس دوباره امتحان کنید.",
  "error.provider.nativeManagedNotStarted":
    "{provider} در رایانه‌ای که این سرور را اجرا می‌کند شروع نشده است. OpenBot را روی آن کامپیوتر ریستارت کنید. اگر باز هم شروع نشد، Help > Report a problem را انتخاب کنید.",
  "error.provider.nativeVersionUnreadable": "خواندن نسخهٔ {provider} CLI ممکن نشد.",
  "error.provider.piSessionBusy": "صبر کنید نوبت فعلی Pi تمام شود.",
  "error.provider.acpSessionBusy": "{provider} هنوز یک دور متوقف شده را تمام می‌کند. یک لحظه دیگر دوباره امتحان کنید.",
  "error.provider.acpSettingsConflict":
    "{provider} این گفت‌وگو را تغییر داد در حالی که OpenBot تنظیمات آن را اعمال کرد. دوباره امتحان کنید.",
  "error.provider.acpSessionStale":
    "{provider} نتوانست آخرین نسخه این گفت‌وگو را بارگیری کند. دوباره پیام خود را ارسال کنید",
  "error.provider.acpModelNotOffered":
    "{provider} اکنون {model} را ارائه نمی‌دهد. مدل دیگری را برای این عامل انتخاب کنید، سپس دوباره امتحان کنید.",
  "error.provider.piStopped": "Pi در حال اجرا نیست. Pi را وصل و دوباره تلاش کنید.",
  "error.provider.piStartTimeout":
    "{provider} برای شروع خیلی طول کشید. برای تلاش مجدد، {provider} را مجددا راه اندازی کنید.",
  "error.provider.piSessionMissing": "فایل نشست Pi در این رایانه در دسترس نیست.",
  "error.provider.piResumeCancelled": "Pi ازسرگیری نشست را لغو کرد. دوباره تلاش کنید.",
  "error.provider.piSessionIdentity": "Pi نشست دیگری برگرداند. نشست ذخیره‌شده جایگزین نشد.",
  "error.provider.piExtensionFailed":
    "Pi متوقف شد زیرا نتوانست یک برنامه افزودنی را بارگیری کند. این برنامه افزودنی را حذف یا به‌روزرسانی کنید، سپس دوباره امتحان کنید. {detail}",
  "error.provider.piThreadStopped":
    "پی قبل از اینکه این پیچ را تمام کند به طور غیرمنتظره ای متوقف شد. برای ادامه پیام دهید.",
  "error.provider.piModelInvalid": "مدل Piای انتخاب کنید که ارائه‌دهنده‌اش هم مشخص باشد.",
  "error.provider.piToolInvalid": "ابزار نتیجهٔ نامعتبری برگرداند.",
  "error.provider.piSignIn": "در Pi روی رایانهٔ میزبان از `/login` استفاده کنید. پس از پایان ورود، Pi را ببندید.",
  "error.provider.museBusy": "نشست Muse مشغول است.",
  "error.provider.museStopped": "کارخواه Muse در حال اجرا نیست.",
  "error.provider.museUnexpectedProvider": "Muse ارائه‌دهندهٔ مدل پیش‌بینی‌نشده‌ای برگرداند.",
  "error.provider.museNoActiveTurn": "Muse نوبت فعالی برای هدایت ندارد.",
  "error.provider.museInvalidProtocol": "Muse پاسخ پروتکلی نامعتبری برگرداند.",
  "error.provider.museNotStarted": "Muse شروع نشد.",
  "error.provider.museNativeWindows": "Muse در Windows به فایل اجرایی بومی نیاز دارد.",
  "error.provider.museStartTimeout": "مهلت آغاز Muse به پایان رسید.",
  "error.provider.museStartStopped": "Muse هنگام آغاز متوقف شد.",
  "error.provider.museProtocolVersion": "نسخهٔ پروتکل Muse پشتیبانی نمی‌شود.",
  "error.provider.museHistoryRequired": "Muse باید تاریخچهٔ نشست را نگه دارد.",
  "error.provider.museRequestUnsupported": "درخواست سرور Muse پشتیبانی نمی‌شود.",
  "error.provider.museConnectionFailed":
    "اتصال Muse ناموفق بود. برای بازیابی تاریخچهٔ ذخیره‌شده‌اش، گفت‌وگو را ادامه دهید.",
  "error.provider.museChatStopped": "میوز در طول این پاسخ متوقف شد. دوباره پیام خود را ارسال کنید",
  "error.provider.museUnknownSession": "نشست Muse ناشناخته است.",
  "error.provider.museInvalidToolResult": "نتیجهٔ ابزار OpenBot معتبر نیست.",
  "error.provider.museMcpRequired": "Muse باید از سرورهای MCP نشست پشتیبانی کند.",
  "error.provider.museSessionMismatch": "Muse نشست دیگری برگرداند.",
  "error.provider.museCompactRejected": "Muse فشرده‌سازی را نپذیرفت.",
  "error.provider.museTurnMismatch": "Muse نوبت دیگری برگرداند.",
  "error.provider.museHistoryMismatch": "تاریخچهٔ Muse میان نشست‌ها جابه‌جا شده است.",
  "error.provider.museRecoveryFailed": "Muse نتوانست رویدادهای ازدست‌رفته را بازیابی کند.",
  "error.provider.museHistoryStalled": "مکان‌نمای تاریخچهٔ Muse جلو نرفت.",
  "error.provider.museApprovalUnavailable": "Muse این پاسخ تأیید را ارائه نکرد.",
  "error.provider.museHistoryOwner": "تاریخچهٔ Muse به نشست دیگری تعلق دارد.",
  "error.provider.museHistoryMissing": "Muse تاریخچهٔ نشست را برنگرداند.",
  "error.provider.museEmptyInput": "Muse به متن یا تصویر نیاز دارد.",
  "error.provider.museMethodUnsupported": "Muse از {method} پشتیبانی نمی‌کند.",
  "error.provider.museTurnFailed": "نوبت Muse ناموفق بود.",
  "error.provider.museModelUnavailable":
    "Muse نمی‌تواند از این مدل استفاده کند. ممکن است Muse در کشوری که این عامل اجرا می‌شود در دسترس نباشد، یا این حساب به مدل دسترسی نداشته باشد. مدل دیگری را انتخاب کنید، سپس دوباره امتحان کنید.\n{detail}",
  "error.provider.museSavedKeyFailed":
    "Muse نتوانست این درخواست را تکمیل کند. Muse از کلید Meta API ذخیره شده شما استفاده می‌کند، نه ورود به سیستم. برای استفاده از ورود به سیستم، کلید را جایگزین کنید یا آن را در تنظیمات حذف کنید.\n{detail}",
  "error.provider.museProfileUnsupported":
    "Muse بدون دسترسی به ابزارهای بیرونی نمی‌تواند نمایه بسازد. برای ساخت نمایه از ارائه‌دهندهٔ دیگری استفاده کنید و سپس Muse را برای عامل انتخاب کنید.",
  "error.provider.museAuthUnverified":
    "احراز هویت Muse تأیید نشده است. در رایانهٔ میزبان وصل شوید یا کلید API Meta را تنظیم کنید.",
  "error.provider.museSignIn": "برای ادامه از رایانهٔ میزبان به Muse وارد شوید.",
  "error.provider.inceptionSignIn": "برای ادامه، کلید API Inception را اضافه کنید.",
  "error.provider.deepseekSignIn": "برای ادامه، کلید API DeepSeek را اضافه کنید.",
  "error.provider.openrouterKeyLimit":
    "این درخواست از محدودیت هزینه برای کلید ذخیره شده OpenRouter API بیشتر است. محدودیت صفحه کلیدها در OpenRouter را بررسی کنید.",
  "error.provider.openrouterInFlightBudget":
    "درخواست‌های فعال شما به سقف هزینه موقت OpenRouter رسیده است. یک لحظه صبر کنید، سپس دوباره امتحان کنید.",
  "error.provider.openrouterCreditLimit":
    "OpenRouter این درخواست را رد کرد. در OpenRouter، محدودیت کلید API را در قسمت Keys و موجودی را در قسمت Credits بررسی کنید. همچنین می‌توانید مدل ارزان تری را امتحان کنید.",
  "error.provider.openrouterSignIn": "برای ادامه، کلید API OpenRouter را اضافه کنید.",
  "error.provider.terminalLoginFailed":
    "ترمینال ورود باز نشد. CLI ارائه‌دهنده را در این میزبان باز و از آنجا وارد شوید؛ سپس ارائه‌دهنده‌ها را تازه‌سازی کنید.",
  "error.provider.nativeArchiveInvalid": "بارگیری ارائه‌دهنده نصب معتبری ندارد.",
  "error.provider.nativeChecksum": "نصب ارائه‌دهنده بررسی یکپارچگی را نگذرانده است.",
  "error.provider.registryUnavailable": "فهرست ACP در دسترس نیست. دوباره تلاش کنید.",
  "error.provider.registryInvalid": "فهرست ACP دادهٔ نامعتبری برگرداند.",
  "error.provider.registryMissing": "این عامل در فهرست ACP نیست.",
  "error.provider.registryBusy": "نصب این عامل از قبل در حال انجام است.",
  "error.provider.registryCancelled": "نصب عامل لغو شد.",
  "error.provider.registryPrerequisite": "پیش از نصب این عامل، {tool} را در میزبان نصب کنید.",
  "error.provider.registryBindingChanged": "عامل سفارشی هنگام نصب تغییر کرد. دوباره تلاش کنید.",
  "error.provider.registryInstallFailed": "نصب عامل ناموفق بود. نصب قبلی بدون تغییر باقی ماند.",
  "error.provider.hermesInstallFailed": "نصب Hermes Agent ناموفق بود. دوباره تلاش کنید یا از راهنمای نصب استفاده کنید.",
  "error.provider.hermesNeedsGitCurl": "Hermes Agent به git و curl نیاز دارد. آن‌ها را نصب و دوباره تلاش کنید.",
  "error.provider.registryRemoveBusy": "پیش از حذف عامل، صبر کنید نصب و کارهای فعال ACP تمام شوند.",
} as const satisfies PartialTranslation<typeof source>;
