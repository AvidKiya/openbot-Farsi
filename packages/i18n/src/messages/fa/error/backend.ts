import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/backend";

export const messages = {
  "error.backend.eventsUnavailable": "رویدادها در این میزبان در دسترس نیستند.",
  "error.backend.databaseIntegrity": "بررسی یکپارچگی پایگاه دادهٔ OpenBot ناموفق بود.",
  "error.backend.creditsHoldAdminOnly":
    "فقط یک مالک یا سرپرست این سرور می‌تواند به عامل‌ها اجازه استفاده از اعتبار را بدهد.",
  "error.backend.creditsHoldShort": "هنوز اعتبار کافی وجود ندارد.",
  "error.backend.creditsHoldAgentsOff":
    "عامل روی این سرور نمی‌توانند از اعتبار استفاده کنند. از مالک یا سرپرست سرور بخواهید آن را روشن کند.",
  "error.backend.webhookRouteLimit": "یک میزبان می‌تواند حداکثر {limit} روتین webhook داشته باشد.",
  "error.backend.webhookSettingsInvalid": "تنظیمات webhook را بررسی و دوباره تلاش کنید.",
  "error.backend.webhookSenderSecretInvalid":
    "راز امضای کامل را از فرستنده جای‌گذاری کنید. طول آن باید از 16 تا 1024 نویسه باشد و فاصله نداشته باشد.",
  "error.backend.webhookRouteUnavailable": "مسیر عمومی webhook آماده نیست. اتصال میزبان را بررسی و دوباره تلاش کنید.",
  "error.backend.webhookTestUnavailable":
    "میزبان اکنون نمی‌تواند رویداد آزمایشی را بگیرد. مطمئن شوید وارد شده است و دوباره تلاش کنید.",
  "error.backend.webhookTestFailed": "رویداد آزمایشی به روتین نرسید. دوباره تلاش کنید.",
  "error.backend.browserViewRemoteOnly": "نمای زندهٔ مرورگر فقط برای میزبان از راه دور است.",
  "error.backend.browserViewUnsupported": "این میزبان از راه دور از نمای زندهٔ مرورگر پشتیبانی نمی‌کند.",
  "error.backend.browserViewLimit": "نمای مرورگرهای زیادی در این میزبان باز است.",
  "error.backend.browserViewEnded": "نمای زندهٔ این صفحه پایان یافت.",
  "error.backend.browserViewFailed": "نمای زندهٔ این صفحه ناموفق بود.",
  "error.backend.windowTemporarilyUnavailable": "پنجرهٔ OpenBot موقتاً در دسترس نیست.",
  "error.backend.windowUnavailable": "پنجرهٔ OpenBot در دسترس نیست.",
  "error.backend.sunshineApiHttp": "API Sunshine با HTTP {status} ناموفق بود.",
  "error.backend.sunshinePortsUnavailable": "رزرو خانواده‌ای آزاد از درگاه‌های Sunshine برای Remote Desktop ممکن نشد.",
  "error.backend.moonlightPortsUnavailable":
    "رزرو بازه‌ای آزاد از درگاه‌های WebRTC Moonlight برای Remote Desktop ممکن نشد.",
  "error.backend.iceServerNoPort": "سرور ICE Remote Desktop درگاهی نگرفت.",
  "error.backend.remoteDesktopStoppedWhileStarting": "زمان اجرای دسکتاپ از راه دور هنگام شروع متوقف شد.",
  "error.backend.sunshineNotStarted": "Sunshine با خانوادهٔ درگاه رزروشده شروع نشد.",
  "error.backend.moonlightNoHost": "Moonlight میزبان محلی جفت‌شده‌ای ندارد.",
  "error.backend.sunshineNoDesktop": "Sunshine برنامهٔ Desktop را منتشر نکرد.",
  "error.backend.sunshineAmbiguousPairing": "Sunshine درخواست‌های جفت‌سازی محلی مبهمی برگرداند.",
  "error.backend.sunshineNoPairingRequest": "Sunshine درخواست مورد انتظار جفت‌سازی محلی را دریافت نکرد.",
  "error.backend.moonlightPairingHttp": "جفت‌سازی Moonlight با HTTP {status} ناموفق بود.",
  "error.backend.moonlightRejectedPairing": "Moonlight جفت‌سازی Sunshine را نپذیرفت.",
  "error.backend.moonlightNoPin": "Moonlight شمارهٔ PIN جفت‌سازی را برنگرداند.",
  "error.backend.moonlightPairingIncomplete": "جفت‌سازی Moonlight کامل نشد.",
  "error.backend.moonlightWebNotEmbedded": "Moonlight Web نسخهٔ جاسازی‌شدهٔ OpenBot نیست.",
  "error.backend.moonlightEmptyResponse": "Moonlight پاسخ خالی برگرداند.",
  "error.backend.remoteDesktopTimeout": "مهلت درخواست دسکتاپ از راه دور به پایان رسید.",
  "error.backend.moonlightApiHttp": "API Moonlight با HTTP {status} ناموفق بود.",
  "error.backend.sunshineExited": "Sunshine پیش از آماده‌شدن API HTTPS آن در درگاه {port} خارج شد.",
  "error.backend.sunshineNoAnswer": "Sunshine پاسخ نداد.",
  "error.backend.sunshineTlsUnexpected": "Sunshine گواهی TLS پیش‌بینی‌نشده‌ای برگرداند.",
  "error.backend.moonlightWebExited": "Moonlight Web پیش از آماده‌شدن {url} خارج شد.",
  "error.backend.moonlightWebNotReady": "Moonlight Web آماده نشد.",
  "error.backend.channelDeleteUnsupported": "این سرور از حذف کانال پشتیبانی نمی‌کند.",
  "error.backend.browserNavigateUnsupported":
    "این میزبان از راه دور از رفتن به نشانی تازه در نوار نشانیِ زبانهٔ باز پشتیبانی نمی‌کند.",
  "error.backend.browserUserControlBusy": "این زبانهٔ مرورگر منتظر یک راز است. ابتدا به درخواست راز پاسخ دهید.",
  "error.backend.browserTeachBusy": "شخص دیگری این برگه مرورگر را کنترل می‌کند. وقتی آنها تمام شدند دوباره امتحان کنید.",
  "error.backend.browserTeachUnavailable": "این تب مرورگر هیچ عاملی ندارد که بتواند یک کار را یاد بگیرد.",
  "error.backend.browserTeachUnsupported": "این میزبان راه دور از ضبط یک کار پشتیبانی نمی‌کند.",
  "error.backend.browserUserControlUnsupported": "این میزبان از راه دور اجازهٔ کنترل زبانهٔ مرورگر را نمی‌دهد.",
  "error.backend.browserSignInUnsupported": "این میزبان از راه دور نمی‌تواند از این رایانه ورود بگیرد.",
  "error.backend.browserSignInOpenFailed": "OpenBot نتوانست پنجرهٔ ورود را باز کند.",
  "error.backend.browserSignInLoadFailed":
    "OpenBot نتوانست صفحه را در پنجره ورود به سیستم بارگیری کند. اتصال اینترنت را بررسی کنید، سپس پنجره ورود به سیستم را دوباره باز کنید.",
  "error.backend.browserSignInReadFailed": "OpenBot نتوانست اطلاعات ورود را از پنجره بخواند.",
  "error.backend.browserSignInSitePrompt":
    "این سایت نام کاربری و رمز عبور خود را می‌خواهد. OpenBot نمی‌تواند این نوع ورود به سیستم را از این رایانه ارسال کند.",
  "error.backend.browserStopUnsupported": "این میزبان از راه دور نمی‌تواند بارگیری صفحه را متوقف کند.",
  "error.backend.browserLocationFailed": "مکان برای صفحه تنظیم نشد.",
  "error.backend.browserPermissionsUnsupported": "این میزبان راه دور نمی‌تواند به درخواست‌های مکان پاسخ دهد.",
  "error.backend.browserLocationRequired": "مکان دستگاه را برای اجازه درخواست ارسال کنید.",
  "error.backend.browserHttpSignInInactive":
    "این سایت دیگر درخواست ورود به سیستم نمی‌کند. صفحه را دوباره بارگیری کنید تا دوباره امتحان کنید.",
  "error.backend.browserHttpSignInUnsupported": "این میزبان راه دور نمی‌تواند وارد سایت شود.",
  "error.backend.browserElementNotesUnavailable": "یادداشت‌های عناصر صفحه در این برگه یا میزبان موجود نیستند.",
  "error.backend.sharedDataLocalOnly": "داده‌های اشتراکی در رایانه‌ای مدیریت می‌شوند که این عامل‌ها را اجرا می‌کند.",
  "error.backend.browserUrlProtocol": "فقط نشانی‌های HTTP(S) مرورگر مجازند.",
  "error.backend.sunshineNotReady": "Sunshine آماده نشد.",
  "error.backend.sunshineNotReadyReason": "Sunshine آماده نشد. {reason}",
  "error.backend.channelLeadModelUnavailable": "مدل سرپرست کانال در دسترس نیست.",
  "error.backend.contextCompactionIneffective":
    "فشرده‌سازی این گفت‌وگو را کوچک‌تر نمی‌کند: پس از دو بار فشرده‌سازی، هنوز {percent}% از پنجرهٔ زمینهٔ مدل را می‌گیرد؛ بنابراین OpenBot دیگر آن را فشرده نمی‌کند. ابزارها و دستورالعمل‌ها بیشتر پنجره را اشغال می‌کنند. سرورهای MCP یا استفاده از رایانه‌ای را که این عامل نیاز ندارد خاموش کنید، یا مدلی با پنجرهٔ بزرگ‌تر انتخاب کنید. سپس گفت‌وگوی تازه‌ای شروع کنید.",
  "error.backend.contextCompactionStopped":
    "دو بار پیاپی فشرده‌سازی این گفت‌وگو ناموفق بود؛ بنابراین OpenBot دیگر آن را خودکار فشرده نمی‌کند. هر تلاش، کل گفت‌وگو را برای مدل می‌فرستد و از سقف طرح شما استفاده می‌کند. «فشرده‌سازی اکنون» را انتخاب کنید تا دوباره تلاش شود، یا گفت‌وگوی تازه‌ای شروع کنید.",
  "error.backend.contextCompactionRetrying":
    "ارائه دهنده نتوانست این گفت‌وگو را فشرده کند و دوباره تلاش می‌کند. پیام‌های جدید در این گفت‌وگو تا پایان فشرده‌سازی منتظر می‌مانند. اگر به زودی تمام نشود، OpenBot آن را متوقف می‌کند و پیام‌های شما را ارسال می‌کند.",
  "error.backend.contextCompactionFailed":
    "فشرده سازی این گفت‌وگو انجام نشد. گفت‌وگو تغییر نکرد. پیام هایی که منتظر می‌مانند اکنون به عامل می‌روند.",
  "error.backend.contextCompactionTimedOut":
    "زمان فشرده سازی این گفت‌وگو تمام شد، بنابراین OpenBot آن را متوقف کرد. گفت‌وگو تغییر نکرد. پیام هایی که منتظر می‌مانند اکنون به عامل می‌روند.",
  "error.backend.providerModelAtCapacity":
    "مدل در ظرفیت است. ارائه دهنده چند دقیقه دیگر دوباره تلاش می‌کند. اکنون برای ادامه، نوبت را متوقف کرده و مدل دیگری را انتخاب کنید.",
  "error.backend.providerRetrying":
    "ارائه‌دهنده این درخواست را {attempts} بار ناموفق دریافت کرد و دوباره تلاش می‌کند. اگر عامل ادامه نداد، نوبت را متوقف کنید.",
  "error.backend.providerRetryingLargeContext":
    "ارائه‌دهنده این درخواست را {attempts} بار ناموفق دریافت کرد و دوباره تلاش می‌کند. این گفت‌وگو {percent}% از پنجرهٔ زمینهٔ مدل را می‌گیرد. اگر عامل ادامه نداد، نوبت را متوقف کنید تا OpenBot پیش از پیام بعدی گفت‌وگو را فشرده کند.",
  "error.backend.sharedDataUnavailable": "داده‌های اشتراکی در دسترس نیستند.",
  "error.backend.shuttingDown": "OpenBot در حال خاموش‌شدن است.",
  "error.backend.channelUnconfirmedStart":
    "شروع واگذاری کار به کانال تأیید نشده است. پیش از حذف، نتیجهٔ آن را بررسی کنید.",
  "error.backend.channelNotFound": "کانال پیدا نشد.",
  "error.backend.channelMemberUnavailable": "یکی از اعضای کانال در دسترس نیست.",
  "error.backend.channelInstructionsTooLong":
    "دستورالعمل‌ها را به 2000 کاراکتر کوتاه کنید. دستورالعمل‌های طولانی تر ذخیره نمی‌شوند.",
  "error.backend.channelWaitBeforeNewConversation":
    "صبر کنید تا کار در این کانال متوقف شود، سپس مکالمه جدیدی را شروع کنید.",
  "error.backend.channelWaitBeforeCompact": "صبر کنید تا کار در این کانال متوقف شود، سپس آن را فشرده کنید.",
  "error.backend.channelWaitBeforeDeleteHistory": "صبر کنید تا کار در این کانال متوقف شود، سپس سابقه آن را حذف کنید.",
  "error.backend.channelCompactUnavailable":
    "اکنون هیچ عضوی از این کانال نمی‌تواند زمینه آن را فشرده کند. یک عضو باید ابتدا در کانال پاسخ دهد و ارائه دهنده آن باید از فشرده سازی پشتیبانی کند.",
  "error.backend.channelCompactNoSession":
    "اعضای این کانال هنوز گفتگوی فشرده ای ندارند. پس از پاسخ یکی از اعضا در کانال، آن را فشرده کنید.",
  "error.backend.channelCompactNotSupported":
    "هیچ عضوی از این کانال در صورت درخواست نمی‌تواند جمع و جور کند. اعضایی که از آن پشتیبانی می‌کنند، وقتی تقریباً پر است، متن خود را به‌طور خودکار فشرده می‌کنند.",
  "error.backend.channelCompactProviderUnavailable":
    "ارائه دهنده اعضای کانال در حال حاضر کار نمی‌کند. ارائه دهندگان را تازه کنید، سپس کانال را دوباره فشرده کنید.",
  "error.backend.channelArchived": "پیش از فرستادن پیام یا تغییر کارها، این کانال را بازیابی کنید.",
  "error.backend.channelArchiveRunning": "کار در حال اجرا در این کانال را متوقف کنید، سپس آن را حذف کنید.",
  "error.backend.channelReferenceUnavailable": "پیام کانالِ ارجاع‌شده در دسترس نیست.",
  "error.backend.channelTaskNotFound": "کار کانال پیدا نشد.",
  "error.backend.channelTaskComplete": "این کار از قبل کامل شده است.",
  "error.backend.channelTaskNotStopped": "فقط کاری را می‌توان لغو کرد که متوقف یا ناموفق شده باشد.",
  "error.backend.channelSelectAgent": "یک عامل انتخاب کنید.",
  "error.backend.channelLeadRequired": "سرپرست کانالی در دسترس انتخاب کنید یا این کار را به یکی از اعضا بسپارید.",
  "error.backend.channelRoutingTooLong":
    "این درخواست از محدودیت زمینهٔ مسیریابی فراتر می‌رود. عضوی انتخاب کنید یا درخواست کوتاه‌تری بفرستید.",
  "error.backend.channelTaskMemberRequired": "برای این کار عضوی انتخاب کنید.",
  "error.backend.channelTaskStopped": "متوقف شد. این کار را ادامه دهید یا دوباره واگذار کنید.",
  "error.backend.channelSteerUnconfirmed":
    "عامل تأیید نکرد که پیام جدید شما را دریافت کرده است. آخرین پاسخ آن را بررسی کنید، سپس این کار را ادامه دهید یا دوباره اختصاص دهید.",
  "error.backend.channelRoutingUnreadable":
    "سرپرست نتوانست این پیام را مسیریابی کند. آن را دوباره به یکی از اعضا بسپارید.",
  "error.backend.channelRoutingFailed": "مسیریابی ناموفق بود. عضوی انتخاب کنید یا دوباره تلاش کنید.",
  "error.backend.channelLeadTimedOut": "سرپرست کانال به‌موقع پاسخ نداد. عضوی انتخاب کنید یا دوباره تلاش کنید.",
  "error.backend.channelLeadFailed":
    "سرپرست کانال نتوانست این پیام را مسیریابی کند. عضوی انتخاب کنید یا دوباره تلاش کنید.",
  "error.backend.channelLeadBusy": "مدل لید اکنون مشغول است. چند دقیقه دیگر دوباره امتحان کنید یا عضوی را انتخاب کنید.",
  "error.backend.channelLeadOffline": "مدل لید ارتباط خود را از دست داد. دوباره امتحان کنید یا عضوی را انتخاب کنید.",
  "error.backend.channelLeadSignIn":
    "ورود به سیستم ارائه دهنده سرنخ منقضی شده است. دوباره وارد شوید یا عضوی را انتخاب کنید.",
  "error.backend.channelLeadModelGone":
    "مدل سرب در دسترس نیست. مدل دیگری را برای لید انتخاب کنید یا یک عضو را انتخاب کنید.",
  "error.backend.channelLeadRefused":
    "مدل لید این درخواست را رد کرد. عضوی را انتخاب کنید یا مدل دیگری را برای رهبر انتخاب کنید.",
  "error.backend.channelLeadNotPermitted":
    "ارائه‌دهنده اصلی دسترسی به این حساب را رد کرد. حساب را بررسی کنید یا عضوی را انتخاب کنید.",
  "error.backend.channelLeadBilling":
    "حساب لید اعتباری ندارد یا طرح آن شامل این مدل نمی‌شود. طرح را بررسی کنید یا عضوی را انتخاب کنید.",
  "error.backend.channelLeadUsageLimit":
    "مدل لید به حد مجاز استفاده خود رسیده است. عضوی را انتخاب کنید یا مدل دیگری را برای رهبر انتخاب کنید.",
  "error.backend.channelLeadBlocked":
    "ارائه دهنده سرنخ این درخواست را مسدود کرد. درخواست را تغییر دهید یا عضوی را انتخاب کنید.",
  "error.backend.channelLeadNoAnswer": "مدل لید جوابی نداد. دوباره امتحان کنید یا عضوی را انتخاب کنید.",
  "error.backend.channelLeadProviderError":
    "ارائه دهنده لید خطا داشت. چند دقیقه دیگر دوباره امتحان کنید یا عضوی را انتخاب کنید.",
  "error.backend.channelLeadStopped":
    "مدل لید قبل از اینکه جواب دهد متوقف شد. دوباره امتحان کنید یا عضوی را انتخاب کنید.",
  "error.backend.channelRequestMemberRequired": "برای این درخواست عضوی انتخاب کنید.",
  "error.backend.channelDeliveryNotCreated": "تحویل به کانال ساخته نشد.",
  "error.backend.channelAssignmentStopped": "این واگذاری به کانال متوقف یا جایگزین شده است.",
  "error.backend.channelAssigneeUnavailable": "عامل واگذارشده در دسترس نیست.",
  "error.backend.channelAssigneeRemoved": "عضو واگذارشده حذف شده است.",
  "error.backend.channelAssigneeReassign": "عضو واگذارشده در دسترس نیست. این کار را دوباره واگذار کنید.",
  "error.backend.channelAssignmentChanged": "این واگذاری به کانال تغییر کرده است.",
  "error.backend.channelMemberRequired": "عضوی را انتخاب کنید که در این کانال در دسترس باشد.",
  "error.backend.memoryEssentialBudget":
    "حافظه‌های ضروری از حد درخواست فراتر می‌روند. ورودی‌ای را طوری تنظیم کنید که هنگام نیاز جست‌وجو شود و دوباره تلاش کنید.",
  "error.backend.memorySelectionConflict": "حافظه تغییر کرده است. آن را دوباره بارگیری و تلاش کنید.",
  "error.backend.memorySelectionUserControlled": "انتخاب این حافظه در اختیار کاربر است. انتخاب کاربر را نگه دارید.",
  "error.backend.memorySearchQuery": "یک یا چند واژهٔ جست‌وجو با حداکثر 256 نویسه وارد کنید.",
  "error.backend.memoryOperationFailed": "عملیات حافظه ناموفق بود. دوباره تلاش کنید.",
  "error.backend.memoryGone": "این حافظه دیگر وجود ندارد.",
  "error.backend.routineGone": "این روتین دیگر وجود ندارد.",
  "error.backend.routineCheckScriptInvalid": "چک اسکریپت باید نام یک فایل در پوشه اسکریپت‌های عامل باشد.",
  "error.backend.routineEndTimeInvalid": "زمان پایان باید یک تاریخ و زمان معتبر باشد.",
  "error.backend.routineEndTimePassed": "زمان پایان باید در آینده باشد.",
  "error.backend.routineRunGone": "این اجرای معمول دیگر وجود ندارد.",
  "error.backend.routineProviderFailures":
    "درخواست‌های ارائه دهنده در سه اجرای برنامه ریزی شده آخر «{name}» ناموفق بود. برنامه همچنان فعال است. تاریخچه اجرا و مدل عامل را بررسی کنید.",
  "error.backend.routineRunFailedNoReason":
    "اجرا با یک خطا متوقف شد، اما دلیلی برای آن وجود نداشت. اجرا را باز کنید تا ببینید عامل چه کرده است.",
  "error.backend.turnNotStarted": "ارائه‌دهنده این نوبت را شروع نکرد.",
  "error.backend.turnStartUnconfirmed":
    "{provider} به موقع تأیید نکرد که این پیام را شروع کرده است. OpenBot آن را دوباره ارسال نمی‌کند، بنابراین کار دو بار اجرا نمی‌شود. OpenBot تا 5 دقیقه منتظر می‌ماند تا عامل شروع به کار کند.",
  "error.backend.turnStartAbandoned": "عامل این پیام را در 5 دقیقه شروع نکرد. دوباره پیام را ارسال کنید.",
  "error.backend.routineResultConnectionOff": "این اتصال پیام‌رسانی خاموش یا حذف شده است. محل دیگری انتخاب کنید.",
  "error.backend.routineResultNoDelivery": "این اجرا پاسخی برای فرستادن دوباره ندارد.",
  "error.backend.channelMemoryLimit": "یک کانال می‌تواند حداکثر {limit} حافظه داشته باشد.",
  "error.backend.channelRoutineLimit": "یک کانال می‌تواند حداکثر {limit} روتین داشته باشد.",
  "error.backend.agentRoutineLimit": "یک عامل می‌تواند حداکثر {limit} روتین داشته باشد.",
  "error.backend.agentMemoryLimit": "یک عامل می‌تواند حداکثر {limit} حافظه داشته باشد.",
  "error.backend.agentMemoryLimitReached":
    "شما {saved} حافظه از {limit} حافظه را دارید. برای خالی‌کردن جا، با شناسهٔ memoryId یکی از حافظه‌ها را با متن ترکیبی دو حافظهٔ مرتبط به‌روز کنید و سپس دیگری را فراموش کنید؛ یا حافظه‌ای را فراموش کنید که دیگر درست نیست. بعد دوباره تلاش کنید.",
  "error.backend.agentMemoryArchivesLeastUsed":
    "شما {saved} از {limit} خاطره دارید. وقتی این حافظه ذخیره می‌شود، حافظه ای که اخیراً از آن استفاده کرده‌اید به بایگانی منتقل می‌شود. search_memories همچنین حافظه‌های آرشیو شده را پیدا کرده و آنها را بازیابی می‌کند.",
  "error.backend.agentMemoryArchiveFull":
    "این عامل {limit} حافظه دارد و هیچ یک از آنها نمی‌توانند به بایگانی منتقل شوند. ابتدا یک حافظه را حذف یا بایگانی کنید.",
  "error.backend.agentMemoryLimitExceeded":
    "شما {saved} حافظه دارید و محدودیت {limit} است. کاربر محدودیت را کمتر از تعداد حافظه‌های ذخیره‌شده تعیین کرده است. برای خالی‌کردن جا، حافظه‌ای را فراموش نکنید. به کاربر بگویید این حافظه ذخیره نشد.",
  "error.backend.channelHistoryArriving": "پیام اشتراکی هنوز در حال رسیدن است. پس از کامل‌شدنش ادامه دهید.",
  "error.backend.channelHistoryLeadRequired": "برای آماده‌کردن تاریخچهٔ اشتراکی، سرپرست کانال انتخاب کنید.",
  "error.backend.channelHistoryInvalid": "خلاصهٔ تاریخچه معتبر نیست. برای تلاش دوباره ادامه دهید.",
  "error.backend.channelContextTooLong":
    "این واگذاری از محدودیت زمینهٔ اشتراکی فراتر می‌رود. درخواست کوتاه‌تری بفرستید یا آن را دوباره واگذار کنید.",
  "error.backend.draftAttachmentLimit": "حداکثر {limit} پیوست پیش‌نویس نگه دارید.",
  "error.backend.recipientRequired": "دست‌کم یک گیرنده لازم است.",
  "error.backend.recipientLimit": "یک پیام می‌تواند حداکثر {limit} گیرنده داشته باشد.",
  "error.backend.attachmentDraftGone": "فایل پیوست دیگر موجود نیست. آن را بردارید و دوباره وصل کنید.",
  "error.backend.attachmentInQueueEdit": "پیوستی به ویرایش صف تعلق دارد.",
  "error.backend.messageEmpty": "پیام نمی‌تواند خالی باشد.",
  "error.backend.attachLimit": "حداکثر {limit} فایل پیوست کنید.",
  "error.backend.queuedMessageNotFound": "پیام در صف پیدا نشد.",
  "error.backend.cancelQueuedOnly": "فقط پیام‌های در صف را می‌توان لغو کرد.",
  "error.backend.messageBeingEdited": "این پیام در حال ویرایش است. ابتدا ویرایش را ذخیره یا لغو کنید.",
  "error.backend.queuedMessageUnavailable": "این پیام در صف دیگر در دسترس نیست.",
  "error.backend.editedOnOtherDevice": "این پیام در دستگاه دیگری در حال ویرایش است.",
  "error.backend.editUnavailable": "این ویرایش دیگر در دسترس نیست.",
  "error.backend.attachmentInOtherEdit": "پیوستی به ویرایش دیگری تعلق دارد.",
  "error.backend.messageBeingSaved": "این پیام در حال ذخیره‌شدن است. پس از پایان دوباره تلاش کنید.",
  "error.backend.editQueuedOnly": "فقط پیام‌های در صف را می‌توان ویرایش کرد.",
  "error.backend.attachmentNotInMessage": "پیوستی به پیام در صف تعلق ندارد.",
  "error.backend.queueOrderStale": "ترتیب صف قدیمی است. صف را تازه‌سازی و دوباره تلاش کنید.",
  "error.backend.fileGone": "فایل وجود ندارد یا قبلاً حذف شده است.",
  "error.backend.managedAttachmentChanged": "پیوست مدیریت‌شده وجود ندارد یا تغییر کرده است: {name}",
  "error.backend.mailboxStateCorrupt":
    "وضعیت صندوق پیام خراب است یا از نسخهٔ جدیدتری از OpenBot آمده است؛ از بازنویسی آن خودداری شد.",
  "error.backend.recipientDeleting": "گیرنده در حال حذف است. پس از پایان حذف دوباره تلاش کنید.",
  "error.backend.recipientHidden": "این عامل پنهان است. برای فرستادن پیام، آن را بازیابی کنید.",
  "error.backend.agentIdUnknown":
    "هیچ عاملی شناسه {id} را ندارد. شناسه‌ها را از openbot.list_agents دریافت کنید، سپس دوباره امتحان کنید.",
  "error.backend.agentIdNear":
    "هیچ عاملی شناسه {id} را ندارد. عامل {name} شناسه {nearId} را دارد که تقریباً یکسان است. اگر منظور شما آن عامل است، دوباره با شناسه آن امتحان کنید.",
  "error.backend.replyReferenceUnknown":
    "replyToMessageId {id} هیچ پیامی را نام نمی‌برد. از شناسه پیام پیامی که به آن پاسخ می‌دهید استفاده کنید یا replyToMessageId را کنار بگذارید.",
  "error.backend.replyReferenceRequests": "پیام‌های این گیرندگان در این نوبت: {ids}.",
  "error.backend.attachBetween": "از 1 تا {limit} فایل پیوست کنید.",
  "error.backend.attachmentNotFile": "پیوست فایل نیست: {path}",
  "error.backend.generatedImageTooLarge": "حجم تصویر ساخته‌شده از محدودیت 100 MB بیشتر است.",
  "error.backend.generatedVideoTooLarge": "ویدیوی تولید شده از حد مجاز 100 مگابایت فراتر رفته است.",
  "error.backend.videoGenerationFailed": "تولید ویدیو ناموفق بود.",
  "error.backend.videoGenerationNoVideo": "تولید ویدیو ویدیویی را برنگرداند.",
  "error.backend.videoGenerationInterrupted": "تولید ویدیو قطع شد.",
  "error.backend.grokVideoNoQuota": "حساب Grok شما نمی‌تواند ویدیو بسازد. در عوض ویدیو را با اعتبار تولید کنید.",
  "error.backend.attachmentNotRegularFile": "فقط فایل‌های عادی را می‌توان پیوست کرد: {name}",
  "error.backend.attachmentCopyFailed": "OpenBot نتوانست {name} را کپی کند.",
  "error.backend.routineNameRequired": "نام روتین لازم است.",
  "error.backend.routineNameTooLong": "نام روتین بیش از حد بلند است.",
  "error.backend.routineInstructionRequired": "دستورالعمل روتین لازم است.",
  "error.backend.routineInstructionTooLong": "دستورالعمل روتین بیش از حد بلند است.",
  "error.backend.routineScheduleInvalid": "زمان‌بندی روتین معتبر نیست.",
  "error.backend.routineIntervalTooShort":
    "فاصلهٔ زمانی روتین باید دست‌کم {minutes} دقیقه باشد. {minutes} دقیقه یا بیشتر، یا زمان‌بندی روزانه، هفتگی یا cron را انتخاب کنید.",
  "error.backend.routineIntervalTooShortFixed":
    "فاصلهٔ زمانی روتین باید دست‌کم {minutes} دقیقه باشد. {minutes} دقیقه یا بیشتر، یا زمان ثابتی انتخاب کنید.",
  "error.backend.routineCronTooOften": "زمان‌بندی سفارشی نباید بیش از یک بار در هر {minutes} دقیقه اجرا شود.",
  "error.backend.routineAnchorInvalid": "نقطهٔ شروع فاصلهٔ زمانی روتین معتبر نیست.",
  "error.backend.routineNoOccurrence": "زمان‌بندی طی پنج سال آینده هیچ نوبتی ندارد.",
  "error.backend.routineOncePassed": "زمان این روتین یک‌باره گذشته است. تاریخ یا زمان دیرتری انتخاب کنید.",
  "error.backend.routineTimezoneInvalid": "منطقهٔ زمانی روتین معتبر نیست.",
  "error.backend.routineCronFields": "زمان‌بندی سفارشی باید از پنج فیلد cron استفاده کند.",
  "error.backend.routineCronValueInvalid": "مقدار فیلد {field} در cron معتبر نیست.",
  "error.backend.routineCronFieldEmpty": "فیلد {field} در cron خالی است.",
  "error.backend.routineDeletionBusy": "حذف روتین دیگری برای این عامل در حال انجام است.",
  "error.backend.routineWaitForAgent": "پیش از اجرای روتین، صبر کنید کار عامل تمام شود.",
  "error.backend.routineRunStarting": "اجرای این روتین هنوز در حال شروع است. پس از شروع نوبتش دوباره تلاش کنید.",
  "error.backend.routineRunNoSession":
    "OpenBot نمی‌تواند اجرای فعال روتین را متوقف کند، چون نشست ارائه‌دهندهٔ آن در دسترس نیست.",
  "error.backend.interruptSelf": "عامل نمی‌تواند خودش را متوقف کند.",
  "error.backend.interruptOtherWork":
    "این عامل مشغول کاری است که پیام شما شروع نکرده است. فقط کاربر یا فرستندهٔ آن کار می‌تواند متوقفش کند.",
  "error.backend.interruptSharedWork":
    "نوبت این عامل روی پیام شما و همچنین روی پیامی از طرف کاربر یا عامل دیگری کار می‌کند. فقط کاربر می‌تواند آن را متوقف کند، با Stop agent در گفت‌وگو آن عامل.",
  "error.backend.interruptStarting": "این عامل هنوز در حال شروع نوبت است. پس از شروع نوبت دوباره تلاش کنید.",
  "error.backend.interruptNoSession": "OpenBot نمی‌تواند این عامل را متوقف کند، چون نشست ارائه‌دهندهٔ آن در دسترس نیست.",
  "error.backend.memoryTextRequired": "متن حافظه لازم است.",
  "error.backend.memoryTextTooLong": "متن حافظه بیش از حد بلند است.",
  "error.backend.mcpServerGone": "این سرور MCP دیگر وجود ندارد.",
  "error.backend.routineFlowLinkGone": "این اتصال دیگر وجود ندارد.",
  "error.backend.routineFlowSameAgent": "عامل نمی‌تواند کاری را به خودش بسپارد.",
  "error.backend.routineFlowIntoOwner":
    "روتین با عامل خودش شروع می‌شود؛ بنابراین آن عامل نمی‌تواند از عامل دیگری کار بگیرد.",
  "error.backend.routineFlowNotOnPath": "این عامل هنوز بخشی از روتین نیست. ابتدا آن را به روتین وصل کنید.",
  "error.backend.routineFlowDuplicate": "این عامل‌ها از قبل در این روتین به هم وصل‌اند.",
  "error.backend.routineFlowCycle": "این اتصال یک چرخه ایجاد می‌کند.",
  "error.backend.routineFlowLinkLimit": "یک روتین می‌تواند حداکثر {limit} اتصال داشته باشد.",
  "error.backend.agentWaitLimit":
    "این عامل همین حالا {count} انتظار باز دارد. پیش از بازکردن انتظار دیگری، با openbot.close_wait یکی را ببندید.",
  "error.backend.agentWaitGone": "این انتظار باز نیست. عامل آن را بسته یا کسی لغوش کرده است.",
  "error.backend.agentWaitNoRequest": "برای ادامهٔ انتظار، پیامی لازم است. این نوبت پیامی ندارد.",
  "error.backend.agentWaitOwnChatOnly":
    "یک انتظار را در گفت‌وگو خود یا در یک رشته جانبی باز کنید. یک کانال یا مکالمه پیام نمی‌تواند منتظر بماند.",
  "error.backend.agentWaitNoteRequired": "یادداشت کوتاهی بنویسید که دلیل انتظار را توضیح دهد.",
  "error.backend.agentWaitRoutineGone": "این عامل روتینی با این شناسه ندارد.",
  "error.backend.agentWaitNoRoutine":
    "فقط اجرای یکی از روتین‌های شما انتظاری را بیدار می‌کند و شما روتینی ندارید. با openbot.create_routine یکی بسازید و سپس انتظار را باز کنید.",
  "error.backend.markUnreadRemoteUnsupported":
    "علامت‌گذاری پیام به‌عنوان خوانده‌نشده فقط برای عامل‌های همین رایانه در دسترس است.",
  "error.backend.messageDeleteUnsupported": "این سرور از حذف پیام پشتیبانی نمی‌کند.",
  "error.backend.messageDeleteNotFound": "این پیام در گفت‌وگو نیست.",
  "error.backend.messageDeleteBusy": "این پیام بخشی از نوبت در حال اجراست. پس از پایان نوبت آن را حذف کنید.",
  "error.backend.messageDeleteForbidden": "فقط پیام‌هایی را می‌توانید حذف کنید که خودتان فرستاده‌اید.",
  "error.backend.messagePinNotFound": "پیام پین کردن در این گفت‌وگو نیست.",
  "error.backend.messagePinLimit":
    "این گفت‌وگو دارای 50 پیام پین شده است. قبل از اینکه پین ​​دیگری را پین کنید یکی را بردارید.",
  "error.backend.routineFlowHandoffFailed": "روتین نتوانست کار را به این عامل بسپارد.",
  "error.backend.mcpServerLimit": "OpenBot حداکثر {limit} سرور MCP نگه می‌دارد.",
  "error.backend.mcpServerNameTaken": "سرور MCPای با نام {name} از قبل وجود دارد.",
  "error.backend.mcpServerInvalid": "OpenBot نمی‌تواند پیکربندی این سرور MCP را ذخیره کند.",
  "error.backend.mcpHeaderNameInvalid":
    "نام سرصفحه‌ها نمی‌توانند حاوی فاصله یا علامت هایی مانند : ( ) / باشند. از نامی مانند Authorization استفاده کنید و کلید یا نشانه را در Value قرار دهید.",
  "error.backend.mcpServerNoAnswer": "سرور طی {seconds} ثانیه پاسخ نداد.",
  "error.backend.mcpServerNoAnswerWithOutput": "سرور در مدت {seconds} ثانیه پاسخ نداد. نوشته است: {detail}",
  "error.backend.mcpSignInNotAccepted": "سرور آن اطلاعات ورود را نپذیرفت.",
  "error.backend.mcpSignInGrantRefused":
    "سرور ورود به سیستم را نپذیرفت. دوباره وارد شوید. اگر مشکل ادامه داشت، مطمئن شوید که حساب شما در همان سایت یا منطقه ای است که این برنامه وجود دارد.",
  "error.backend.mcpSignInAccountRefused":
    "سرور حسابی را که شما با آن وارد شده‌اید رد کرد. بررسی کنید که این حساب بتواند از این سرویس استفاده کند. برای استفاده از حساب دیگری، از سیستم خارج شوید، سپس دوباره وارد شوید.",
  "error.backend.mcpSignInClientRefused":
    "پس از پایان ورود، سرور ورود OpenBot را نپذیرفت. دوباره وارد شوید تا OpenBot دوباره در سرور ثبت شود.",
  "error.backend.googleSignInNeedsAccount":
    "ابتدا وارد حساب OpenBot خود شوید. OpenBot برای تکمیل یک ورود به سیستم Google به آن نیاز دارد.",
  "error.backend.googleSignInUnavailable":
    "OpenBot نتوانست ورود به سیستم Google را تکمیل کند. بعداً دوباره امتحان کنید.",
  "error.backend.googleMcpDailyLimit":
    "{service} به محدودیت OpenBot امروز برای این حساب Google رسیده است. فردا دوباره کار میکنه",
  "error.backend.googleMcpLimited":
    "Google در حال حاضر استفاده از {service} را محدود کرده است. بعداً دوباره امتحان کنید.",
  "error.backend.googleAppsLimitReached":
    "{service} متوقف شد: این سرور از محدودیت اعتبار ماهانه خود برای برنامه‌های Google استفاده کرد. مالک یا سرپرست می‌تواند محدودیت را در تنظیمات سرور > برنامه‌های Google تغییر دهد.",
  "error.backend.googleAppsNoCredits":
    "{service} متوقف شد: این سرور اعتبار کافی برای تماس‌های بیشتر برنامه Google را ندارد. مالک یا سرپرست می‌تواند اعتبار را در تنظیمات سرور > برنامه‌های Google خریداری کند.",
  "error.backend.googleAppsCreditsUnavailable":
    "OpenBot اکنون نمی‌تواند برای تماس‌های {service} اعتبار دریافت کند. بعداً دوباره امتحان کنید.",
  "error.backend.googleAppsMonthlyLimit":
    "این سرور هیچ تماس پولی برنامه Google در این ماه ندارد. اعتبار اضافه کنید، سپس دوباره امتحان کنید.",
  "error.backend.mcpSignInAppRefused":
    "سرور ورود به سیستم، برنامه ورود به سیستم این سرور را نپذیرفت. شناسه مشتری و رمز سرویس گیرنده برنامه ورود به سیستم را بررسی کنید، سپس دوباره وارد شوید.",
  "error.backend.mcpSignInAppSecretMissing":
    "سرور ورود به سیستم به یک رمز مشتری نیاز دارد. رمز سرویس گیرنده را در برنامه ورود به سیستم این سرور وارد کنید، سپس دوباره وارد شوید.",
  "error.backend.mcpCommandNotFound": "فرمان پیدا نشد: {command}",
  "error.backend.mcpProviderLimit":
    "این عامل فقط می‌تواند از تعداد محدودی سرور MCP استفاده کند. برای استفاده از این سرور، یک سرور MCP را که عامل به آن نیاز ندارد، خاموش کنید.",
  "error.backend.mcpRegistrationRefused":
    "سرور ورود هنوز OpenBot را به‌عنوان برنامه نمی‌پذیرد. این مشکل از حساب شما نیست. از روش دیگری برای اتصال استفاده کنید، مانند سرور MCP محلی.",
  "error.backend.mcpRegistrationUnavailable":
    "سرور ورود نمی‌تواند OpenBot را به عنوان یک برنامه ثبت کند. حساب شما دلیل نیست. برای اتصال، این سرور را در بازارچه، Apps ذخیره کنید، سپس یک برنامه ورود به سیستم را به آن اضافه کنید.",
  "error.backend.mcpSignInAppNeeded":
    "سرور ورود نمی‌تواند OpenBot را به عنوان یک برنامه ثبت کند. حساب شما دلیل نیست. برای اتصال، این سرور را در بازارچه، Apps باز کنید، روی Test connection کلیک کنید، سپس یک برنامه ورود به سیستم اضافه کنید.",
  "error.backend.mcpSignInAbandonedGeneric": "ورود نیمه‌کاره رها شد.",
  "error.backend.mcpSignInForgotten": "هنگام اجرا، ورود MCP فراموش شد.",
  "error.backend.mcpSignInAbandoned": "ورود MCP نیمه‌کاره رها شد.",
  "error.backend.mcpSignInNoBrowser": "این ورود MCP نمی‌تواند مرورگری باز کند.",
  "error.backend.mcpSignInNotWebPage": "نشانی ورود، صفحهٔ وب نیست.",
  "error.backend.mcpSignInRequired":
    "این سرور از شما می‌خواهد وارد شوید. برای ادامه، «ورود» را انتخاب کنید تا در مرورگر باز شود.",
  "error.backend.mcpSignInOnHost": "این سرور درخواست ورود دارد. از OpenBot در رایانهٔ میزبان به آن وارد شوید.",
  "error.backend.mcpSignInNeedsHttps":
    "این سرور درخواست ورود دارد و OpenBot فقط از راه https وارد می‌شود. نشانی را به {url} تغییر دهید.",
  "error.backend.mcpSignInOtherAddress":
    "این سرور فقط در {url} وارد می‌شود. URL را به این آدرس تغییر دهید، سپس دوباره وارد شوید.",
  "error.backend.mcpSignInCancelled": "ورود لغو شد.",
  "error.backend.mcpSignInTimedOut": "ورود در مرورگر کامل نشد.",
  "error.backend.mcpSignInRefused": "صفحه ورود به سیستم دسترسی را رد کرد. دوباره وارد شوید.",
  "error.backend.mcpSignInResponseTimedOut": "پاسخ ورود به‌موقع نرسید.",
  "error.backend.mcpSignInMetadataUnreadable":
    "OpenBot نتوانست اطلاعات ورود این سرور را بخواند. نشانی سرور را بررسی و دوباره تلاش کنید.",
  "error.backend.mcpSignInAnswerUnreadable":
    "سرور ورود به سیستم پاسخی را ارسال کرد که OpenBot قادر به خواندن آن نیست. اگر سرویس یک کلید API یا یک توکن به شما داد، آن را به تنظیمات این سرور اضافه کنید، سپس دوباره اتصال را تست کنید.",
  "error.backend.mcpServerExited": "سرور پیش از پاسخ‌دادن متوقف شد. برای دیدن خطایش، فرمان را در ترمینال اجرا کنید.",
  "error.backend.mcpServerExitedWithOutput": "سرور قبل از پاسخ دادن متوقف شد. نوشت: {detail}",
  "error.backend.mcpServerDownloadFailed":
    "سرور راه اندازی نشد، زیرا دانلود آن انجام نشد. اتصال اینترنت را بررسی کنید، سپس دوباره امتحان کنید.",
  "error.backend.mcpServerFailedToStart": "سرور شروع نشد: {reason}",
  "error.backend.mcpServerProgramMissing":
    "OpenBot نمی‌تواند سرور MCP {name} را راه اندازی کند، زیرا برنامه آن بر روی رایانه‌ای که OpenBot را اجرا می‌کند نصب نشده است. برنامه‌ای را که {name} را در آن رایانه می‌دهد نصب کنید، یا {name} را در بازارچه، Apps خاموش کنید.",
  "error.backend.mcpServerToolNameUnsupported":
    "{provider} نمی‌تواند از سرور MCP {name} استفاده کند زیرا نام ابزار {tool} را نمی‌پذیرد. سایر ارائه دهندگان همچنان می‌توانند از {name} استفاده کنند.",
  "error.backend.mcpServerToolSchemaUnsupported":
    "{provider} نمی‌تواند از سرور MCP {name} استفاده کند، زیرا ابزار {tool} آن دارای قالب ورودی است که {provider} آن را پشتیبانی نمی‌کند. {provider} عامل بدون {name} کار می‌کنند. عامل‌ها با ارائه دهندگان دیگر همچنان می‌توانند از آن استفاده کنند.",
  "error.backend.mcpServerToolCheckPending":
    "عامل {provider} از سرور MCP {name} در این گفت‌وگو استفاده نمی‌کنند، زیرا {name} لیست ابزار خود را به موقع ارسال نکرده است. هنگامی که OpenBot ابزارهای خود را بررسی کرده است، یک گفت‌وگو بعدی می‌تواند از {name} استفاده کند.",
  "error.backend.mcpServerStartAbandoned":
    "{provider} قبل از راه‌اندازی سرور از انتظار متوقف شد، بنابراین عامل آن ابزارهای این سرور را دریافت نمی‌کنند.",
  "error.backend.mcpServerStoppedDuringCall": "سرور MCP قبل از اینکه به این تماس پاسخ دهد متوقف شد.",
  "error.backend.mcpToolSchemaRefused":
    "ابزار {tool} آن دارای قالب ورودی است که این ارائه دهنده نمی‌تواند آن را بخواند. عامل‌ها سایر ارائه دهندگان هنوز سرور را دریافت می‌کنند.",
  "error.backend.mcpServerSignInForProvider":
    "{provider} نمی‌تواند از سرور MCP {name} استفاده کند، زیرا سرور درخواست ورود به سیستم می‌کند. {name} را در بازارچه، Apps باز کنید و ورود به سیستم را انتخاب کنید.",
  "error.backend.mcpServerKeyForProvider":
    "{provider} نمی‌تواند از سرور MCP {name} استفاده کند، زیرا سرور یک کلید می‌خواهد. {name} را در بازارچه، Apps باز کنید، Edit را انتخاب کنید و کلید صحیح را در قسمت Headers وارد کنید.",
  "error.backend.mcpServerFailedForProvider":
    "{provider} نتوانست سرور MCP {name} را راه اندازی کند. {name} را در بازارچه، Apps باز کنید و برای مشاهده علت، Test connection را انتخاب کنید.",
  "error.backend.mcpServerFailedInProvider":
    "{provider} نتوانست سرور MCP {name} را راه اندازی کند. ابزارهای آن برای {provider} در دسترس نیست. {provider} خود سرور را راه اندازی می‌کند، بنابراین آزمایش اتصال در OpenBot می‌تواند انجام شود. یک گفت‌وگو جدید شروع کنید تا دوباره امتحان کنید.",
  "error.backend.mcpServerTimedOutInProvider":
    "{provider} نتوانست سرور MCP {name} را راه اندازی کند، زیرا سرور به موقع پاسخ نداد. یک گفت‌وگو جدید شروع کنید تا دوباره امتحان کنید.",
  "error.backend.mcpServerUnavailableInProvider":
    "{provider} نتوانست سرور MCP {name} را راه اندازی کند، زیرا سرور در حال حاضر در دسترس نیست. چند دقیقه صبر کنید، سپس یک گفت‌وگو جدید را شروع کنید تا دوباره امتحان کنید.",
  "error.backend.mcpServerUnreachableInProvider":
    "{provider} نتوانست به سرور MCP {name} دسترسی پیدا کند. {name} را در بازارچه، Apps باز کنید و مطمئن شوید که آدرس آن صحیح است و سرور در حال اجرا است. سپس یک گفت‌وگو جدید را شروع کنید تا دوباره امتحان کنید.",
  "error.backend.githubToolsNotStarted":
    "{provider} نتوانست ابزارهای GitHub را دریافت کند، زیرا GitHub پاسخ نداد. GitHub را در بازارچه، Apps باز کنید و اگر از شما خواست دوباره آن را وصل کنید. سپس یک گفت‌وگو جدید را شروع کنید تا دوباره امتحان کنید.",
  "error.backend.computerUseNotStarted":
    "{provider} نمی‌تواند Computer Use را شروع کند، بنابراین عامل‌ها نمی‌توانند اکنون از برنامه‌های دیگر استفاده کنند. یک گفت‌وگو جدید شروع کنید تا دوباره امتحان کنید. اگر دوباره شکست خورد، OpenBot را دوباره راه‌اندازی کنید و تنظیم Computer Use را در تنظیمات بررسی کنید.",
  "error.backend.mcpAppReconnect":
    "{name} در ChatGPT از شما می‌خواهد دوباره وارد شوید. دوباره {name} را در ChatGPT وصل کنید، سپس دوباره از عامل بپرسید.",
  "error.backend.mcpAppAutoReview":
    "این برنامه ChatGPT زمانی که عامل دسترسی اول یا کامل را داشته باشد اجرا نمی‌شود. این برنامه به بررسی تأیید خودکار Codex نیاز دارد که OpenBot هنوز از آن پشتیبانی نمی‌کند. می‌توانید Workspace را فقط برای دسترسی در تنظیمات عامل امتحان کنید، سپس دوباره از عامل بپرسید.",
  "error.backend.mcpServerSignInPage":
    "سرور MCP {name} از شما خواسته است که در یک صفحه وب وارد سیستم شوید. OpenBot این صفحه را برای سرور باز نمی‌کند، بنابراین آن را رد کرد. {name} را در بازارچه، Apps باز کنید و وارد شوید، سپس دوباره از عامل بپرسید.",
  "error.backend.mcpServerRequestDeclined":
    "سرور MCP {name} چیزی را درخواست کرد که OpenBot نتواند نشان دهد، بنابراین OpenBot آن را رد کرد.",
  "error.backend.mcpRequestDeclined":
    "یک سرور MCP چیزی را درخواست کرد که OpenBot نتواند آن را نشان دهد، بنابراین OpenBot آن را رد کرد.",
  "error.backend.mcpOAuthProxyUnavailable":
    "OpenBot نتوانست اتصال ورود محلی را برای این سرور شروع کند. OpenBot را دوباره راه‌اندازی و سپس تلاش کنید.",
  "error.backend.mcpOAuthSignInNeeded":
    "ورود به این سرور MCP پایان یافته است. کاربر باید دوباره از OpenBot وارد آن شود.",
  "error.backend.mcpOAuthRequestRefused":
    "سرور MCP این درخواست را رد کرد، اما ورود به آن هنوز فعال است. احتمالاً حساب نمی‌تواند از این ابزار استفاده کند یا ورود به سیستم همه دسترسی‌های لازم را ارائه نکرده است. کاربر می‌تواند طرح و دسترسی به حساب را در سرویس بررسی کند یا دوباره در OpenBot وارد سرور شود و تمام دسترسی‌هایی را که درخواست می‌کند اجازه دهد.",
  "error.backend.mcpOAuthScopeNeeded":
    "سرور MCP برای این درخواست به دسترسی بیشتری نسبت به ورود به سیستم نیاز دارد. ورود به سیستم برای سایر ابزارها حفظ می‌شود. کاربر باید مجدداً در OpenBot وارد سرور شود و اجازه دسترسی درخواستی را بدهد.",
  "error.backend.mcpApprovalDeclined":
    "کاربر این عمل را در OpenBot تأیید نکرد، بنابراین برنامه آن را انجام نداد. آن را دوباره امتحان نکنید مگر اینکه کاربر آن را بخواهد.",
  "error.backend.mcpApprovalClosed":
    "تأیید این اقدام قبل از پاسخ کاربر بسته شد، بنابراین برنامه آن را انجام نداد. قبل از اینکه دوباره آن را امتحان کنید از کاربر بپرسید.",
  "error.backend.mcpApprovalNobodyAnswers":
    "این برنامه برای این اقدام از کاربر تأییدیه می‌خواهد، اما هیچ‌کس نمی‌تواند در این مکالمه به تأییدیه پاسخ دهد، مثلاً در یک مکالمه برنامه گفت‌وگو، یا زمانی که OpenBot نمی‌تواند تشخیص دهد که کدام گفت‌وگو تماس برقرار کرده است. برنامه این کار را انجام نداد. از کاربر بخواهید این کار را در یک گفت‌وگو OpenBot یا در خود برنامه انجام دهد.",
  "error.backend.mcpApprovalUnavailable":
    "این برنامه برای این اقدام از کاربر تأیید می‌خواهد، اما این عامل هنوز تأیید را نشان نمی‌دهد. چیزی تغییر نکرد. کاربر می‌تواند این عمل را در خود برنامه، به عنوان مثال در صفحه وب خود انجام دهد.",
  "error.backend.mcpServerUnreachable": "OpenBot نتوانست به سرور دسترسی پیدا کند. نشانی و شبکهٔ خود را بررسی کنید.",
  "error.backend.mcpServerCertificateUntrusted":
    "OpenBot به گواهی امنیتی این سرور اعتماد ندارد. اطمینان حاصل کنید که رایانه‌ای که OpenBot را اجرا می‌کند به آن اعتماد دارد. اگر پس از شروع OpenBot به آن اعتماد کردید، OpenBot را در آن رایانه ترک کنید و دوباره آن را باز کنید.",
  "error.backend.mcpLocalServerOff":
    "در این رایانه، هیچ سروری در نشانی {address} پاسخ نمی‌دهد. سرور را اجرا یا در برنامه‌ای که آن را اجرا می‌کند روشن کنید و سپس دوباره تلاش کنید.",
  "error.backend.mcpServerBlocked":
    "این رایانه اتصال به سرور را مسدود کرد. فایروال یا نرم‌افزار امنیتی را بررسی و دوباره تلاش کنید.",
  "error.backend.mcpServerIncompatible":
    "چیزی در این نشانی پاسخ داد، اما سرور MCP با Streamable HTTP نبود. نشانی را بررسی و برنامه‌ای را که سرور را اجرا می‌کند به‌روز کنید.",
  "error.backend.mcpServerKeyNotAccepted": "سرور کلید API را قبول نکرد. کلید را بررسی کنید، سپس دوباره امتحان کنید.",
  "error.backend.mcpRemoteBridge":
    "{reason} این فرمان پل mcp-remote را اجرا می‌کند. به‌جای آن، Streamable HTTP را با نشانی {url} انتخاب کنید تا OpenBot شما را وارد کند.",
  "error.backend.oauthNotHttps":
    "نقطهٔ پایانی OAuth به نشانی {origin} از https استفاده نمی‌کند؛ بنابراین اطلاعات ورود فرستاده نشدند.",
  "error.backend.oauthTooManyRedirects": "نقطهٔ پایانی OAuth بیش از حد تغییر مسیر داد.",
  "error.backend.oauthRedirectOrigin":
    "نقطهٔ پایانی OAuth به {origin} تغییر مسیر داد؛ بنابراین اطلاعات ورود بازفرستاده نشدند.",
  "error.backend.oauthTimedOut": "نقطهٔ پایانی OAuth به نشانی {origin} به‌موقع پاسخ نداد.",
  "error.backend.oauthResponseTooLarge": "نقطهٔ پایانی OAuth به نشانی {origin} پاسخی بیش از حد بزرگ فرستاد.",
  "error.backend.oauthResponseUnreadable": "خواندن پاسخ نقطهٔ پایانی OAuth به نشانی {origin} ممکن نشد.",
  "error.backend.mcpOAuthPrivateEndpoint":
    "نقطهٔ پایانی OAuth به نشانی {origin} در شبکهٔ خصوصی است، اما سرور MCP عمومی است؛ بنابراین اطلاعات ورود فرستاده نشدند.",
  "error.backend.sidebarSectionLimit": "یک سرور می‌تواند حداکثر {limit} بخش در نوار کناری داشته باشد.",
  "error.backend.sectionNameRequired": "نام بخش لازم است.",
  "error.backend.sectionNameTooLong": "نام بخش بیش از حد بلند است.",
  "error.backend.sidebarFolderTooDeep": "پوشه‌ها فقط می‌توانند سه سطح تو‌در‌تو باشند.",
  "error.backend.sidebarFolderMoveInvalid": "این پوشه را نمی‌توان به آنجا برد.",
  "error.backend.libraryFolderName": "نام پوشه باید 1 تا {limit} کاراکتر داشته باشد.",
  "error.backend.libraryFolderLimit": "یک سرور می‌تواند تا {limit} پوشه کتابخانه داشته باشد.",
  "error.backend.libraryFolderFileLimit": "تعداد زیادی فایل در پوشه‌های کتابخانه وجود دارد.",
  "error.backend.libraryFolderTooDeep": "پوشه‌های کتابخانه فقط می‌توانند به سطح {limit} عمیق بروند.",
  "error.backend.libraryFolderGone": "پوشه وجود ندارد یا قبلاً حذف شده است.",
  "error.backend.libraryFolderOtherAgent": "یک فایل فقط می‌تواند به پوشه ای از عامل خود برود.",
  "error.backend.libraryFolderMoveInvalid": "این پوشه نمی‌تواند به آنجا برود.",
  "error.backend.dashboardCardLimit": "داشبورد فقط می‌تواند {limit} کارت را در خود جای دهد.",
  "error.backend.dashboardCardGone": "کارت وجود ندارد یا قبلاً حذف شده است.",
  "error.backend.customWidgetLimit": "این سرور فقط می‌تواند {limit} ویجت‌های صفحه اصلی را نگه دارد.",
  "error.backend.customWidgetGone": "ویجت وجود ندارد یا قبلاً حذف شده است.",
  "error.backend.customWidgetPictureGone": "تصویر ویجت وجود ندارد یا قبلا جایگزین شده است.",
  "error.backend.dashboardCardSize": "کارت نمی‌تواند این اندازه را داشته باشد.",
  "error.backend.dashboardChart": "نمودار روی کارت معتبر نیست.",
  "error.backend.dashboardContent": "عنوان یا محتوای کارت خالی یا خیلی طولانی است.",
  "error.backend.dashboardRefresh": "به‌روزرسانی خودکار نیاز به یک فرمان و فاصله زمانی بین 10 ثانیه تا 1 روز دارد.",
  "error.backend.dashboardPageLimit": "داشبورد فقط می‌تواند {limit} صفحه را نگه دارد.",
  "error.backend.dashboardPageGone": "صفحه وجود ندارد یا قبلاً حذف شده است.",
  "error.backend.dashboardPagePublishUnavailable": "برای انتشار یک صفحه به OpenBot وارد شوید.",
  "error.backend.dashboardPageContent": "عنوان یا متن صفحه خالی یا خیلی طولانی است یا منابع یا روتین آن معتبر نیستند.",
  "error.backend.dashboardPageMasked":
    "OpenBot وقتی یک صفحه را نشان می‌دهد اسرار را پنهان می‌کند و بخشی از متن {field} را در خط {line}، کاراکتر {column} پنهان می‌کند. رمز عبور، پین یا کلید ذخیره شده می‌تواند بخشی از یک کلمه یا رنگ در آنجا باشد یا یک فیلد در آنجا می‌تواند یک نام مخفی مانند کلید داشته باشد. آن قسمت را تغییر دهید، سپس دوباره صفحه را بنویسید.",
  "error.backend.workflowFolderLimit": "یک سرور می‌تواند تا {limit} پوشه گردش کار داشته باشد.",
  "error.backend.workflowFolderPlacementLimit": "تعداد زیادی گردش کار در پوشه‌ها هستند.",
  "error.backend.sectionNameDuplicate": "نام بخش‌ها باید یکتا باشند.",
  "error.backend.directMessageRequired": "ابتدا پیامی بنویسید.",
  "error.backend.directMessageTooLong": "پیام مستقیم می‌تواند حداکثر {limit} نویسه داشته باشد.",
  "error.backend.directMessageSelf": "نمی‌توانید برای خودتان پیام مستقیم بفرستید.",
  "error.backend.readBoundaryUnavailable": "مرز خواندن دیگر در دسترس نیست.",
  "error.backend.sharedFileOutside": "فایل اشتراکی باید داخل پوشهٔ اشتراکی باشد.",
  "error.backend.sharedPathIsFolder": "مسیر اشتراکی به پوشه می‌رسد، نه فایل.",
  "error.backend.pathIsFolder":
    "این پیوند به یک پوشه اشاره می‌کند نه یک فایل. از عامل بخواهید پیوندی به فایل موجود در پوشه بدهد.",
  "error.backend.spreadsheetTooLarge":
    "این کتاب کار برای ویرایش اینجا خیلی بزرگ است. آن را در یک برنامه دیگر باز کنید.",
  "error.backend.spreadsheetSheetMissing": "این برگه دیگر در کتاب کار نیست. دوباره فایل را باز کنید.",
  "error.backend.spreadsheetEditFailed": "OpenBot نتوانست این کتاب کار را تغییر دهد.",
  "error.backend.sharedPathNotFile": "مسیر اشتراکی فایل نیست.",
  "error.backend.workspaceFileOutside": "فایل فضای کاری باید داخل فضای کاری عامل باشد.",
  "error.backend.workspacePathNotFile": "مسیر فضای کاری فایل نیست.",
  "error.backend.workspacePathNotDirectory": "مسیر فضای کاری پوشه نیست.",
  "error.backend.workspacePathMissing": "در فضای کاری عامل {root} چیزی در {path} وجود ندارد.",
  "error.backend.workspacePathMissingForMember": "در فضای کاری عامل چیزی در {path} وجود ندارد.",
  "error.backend.useChannelTaskControls": "برای این واگذاری از کنترل‌های کار کانال استفاده کنید.",
  "error.backend.editFinished": "این ویرایش از قبل پایان یافته است.",
  "error.backend.editCancelled": "این ویرایش لغو شد؛ بنابراین متن اصلی پیام حفظ می‌شود.",
  "error.backend.editSaved": "این ویرایش از قبل ذخیره شده است.",
  "error.backend.editSavedDifferent": "این ویرایش از قبل با محتوای دیگری ذخیره شده است. تغییرات شما ذخیره نشدند.",
  "error.backend.useChannelTaskControlsWork": "برای کار کانالی از کنترل‌های کار کانال استفاده کنید.",
  "error.backend.steerTurnChanged": "پیش از هدایت این پیام، نوبت فعال تغییر کرد.",
  "error.backend.steerUnsupported": "این ارائه‌دهنده نمی‌تواند نوبت در حال اجرا را هدایت کند. پیام شما در صف می‌ماند.",
  "error.backend.steerRoutineRun": "اکنون روتینی در حال اجراست. پیام شما در صف می‌ماند و پس از روتین شروع می‌شود.",
  "error.backend.steerQueuedOnly": "فقط پیام‌های در صف را می‌توان هدایت کرد.",
  "error.backend.promptInactive": "این درخواست دیگر فعال نیست.",
  "error.backend.promptAnswerMismatch": "یکی از پاسخ‌ها با پرسش فعالی سازگار نیست.",
  "error.backend.uiBlockAnswerInvalid": "این پاسخ با بلوک عامل سازگار نیست.",
  "error.backend.uiBlockActionNotAllowed": "فقط مالک سرور یا مدیر می‌تواند این کار را انتخاب کند.",
  "error.backend.approvalInactive": "این تأیید دیگر فعال نیست.",
  "error.backend.approvalOwnerOnly": "فقط مالک سرور می‌تواند این کار را تأیید کند.",
  "error.backend.feedbackNeedsPhone":
    "فقط برنامه تلفن OpenBot می‌تواند این گزارش را ارسال کند، زیرا نسخه تلفن و گزارش پشتیبانی را اضافه می‌کند. این گفت‌وگو را روی تلفن باز کنید. اگر این پیام را در آنجا می‌بینید، برنامه تلفن را به‌روز کنید.",
  "error.backend.takeoverInactive": "این واگذاری کنترل مرورگر دیگر فعال نیست.",
  "error.backend.authSubmitting": "ارسال اطلاعات احراز هویت از قبل در حال انجام است.",
  "error.backend.apiKeyListFailed": "OpenBot نتوانست کلیدهای API ذخیره شده را بخواند.",
  "error.backend.apiKeySaveFailed": "OpenBot نتوانست کلید API را ذخیره کند. دوباره تلاش کنید.",
  "error.backend.apiKeySaving": "کلید API از قبل در حال ذخیره‌شدن است.",
  "error.backend.apiKeyAnswerUnreadable":
    "OpenBot نتوانست کلید API را بخواند. کلیدی با 8000 کاراکتر یا کمتر وارد کنید و انتخاب کنید چه کسی می‌تواند از آن استفاده کند.",
  "error.backend.vaultItemSaving": "مورد خزانه از قبل در حال ذخیره‌شدن است.",
  "error.backend.authRequestInactive": "این درخواست احراز هویت امن دیگر فعال نیست.",
  "error.backend.secureAuthUnavailable": "احراز هویت امن در دسترس نیست.",
  "error.backend.browserUrlRequired": "نشانی مرورگر لازم است.",
  "error.backend.browserUrlTooLong": "نشانی مرورگر بیش از حد بلند است.",
  "error.backend.browserTabLimit": "مرورگر می‌تواند حداکثر {limit} زبانهٔ باز داشته باشد.",
  "error.backend.browserProfileMissing":
    "نمایهٔ مرورگر این عامل دیگر وجود ندارد. از تنظیمات عامل نمایهٔ دیگری انتخاب کنید.",
  "error.backend.browserProfileNotFound": "این نمایهٔ مرورگر دیگر وجود ندارد.",
  "error.backend.browserProfileNameTaken": "نمایهٔ مرورگری با این نام از قبل وجود دارد.",
  "error.backend.browserSessionInUse": "زبانه‌ای هنوز از این نشست مرورگر استفاده می‌کند. دوباره تلاش کنید.",
  "error.backend.browserProfileLimit": "می‌توانید حداکثر {limit} نمایهٔ مرورگر داشته باشید.",
  "error.backend.browserProxyNotFound": "این پراکسی دیگر وجود ندارد.",
  "error.backend.browserProxyAddressInvalid":
    "نشانی پراکسی‌ای مانند socks5://host:1080 یا http://user:password@host:3128 وارد کنید.",
  "error.backend.browserProxyLimit": "می‌توانید حداکثر {limit} پراکسی داشته باشید.",
  "error.backend.browserProxyTaken": "پراکسی‌ای با این نشانی از قبل وجود دارد.",
  "error.backend.browserProxyChanged": "این پراکسی پس از بازکردنش تغییر کرد. دوباره آن را بررسی و تلاش کنید.",
  "error.backend.browserProxyUnreachable": "پراکسی {name} پاسخ نمی‌دهد؛ بنابراین صفحه باز نشد.",
  "error.backend.browserProxySignInRefused": "پراکسی {name} ورود را نپذیرفت؛ بنابراین صفحه باز نشد.",
  "error.backend.browserSystemProxyFailed":
    "پروکسی در تنظیمات رایانه‌ای که OpenBot را اجرا می‌کند پاسخ نمی‌دهد یا اتصال را رد می‌کند، بنابراین صفحه باز نمی‌شود. تنظیمات پراکسی آن کامپیوتر را بررسی کنید.",
  "error.backend.browserSystemProxyOrSiteClosed":
    "سایت یا پروکسی در تنظیمات رایانه‌ای که OpenBot را اجرا می‌کند بدون پاسخ، اتصال را بسته است، بنابراین صفحه باز نمی‌شود. اگر هیچ سایتی باز نشد، تنظیمات پراکسی آن رایانه را بررسی کنید.",
  "error.backend.browserProfileProxyOrSiteClosed":
    "سایت یا پروکسی این نمایه مرورگر بدون پاسخ، اتصال را بسته است، بنابراین صفحه باز نمی‌شود. اگر هیچ سایتی باز نشد، پروکسی نمایه را بررسی کنید.",
  "error.backend.browserProxyComputerUnreachable":
    "رایانه‌ای که این نمایه از آن استفاده می‌کند پاسخ نمی‌دهد؛ بنابراین صفحه باز نشد.",
  "error.backend.browserProxyMemberComputerOffline":
    "رایانه {name} آفلاین است، بنابراین صفحه باز نشد. OpenBot را در آن رایانه باز کنید. مالک یا سرپرست نیز می‌تواند پروکسی این نمایه مرورگر را به خودکار تغییر دهد.",
  "error.backend.browserProxyComputerOffline":
    "رایانه‌ای که این نمایه استفاده می‌کند آفلاین است، بنابراین صفحه باز نشد. OpenBot را در آن رایانه باز کنید. مالک یا سرپرست نیز می‌تواند پروکسی این نمایه مرورگر را به خودکار تغییر دهد.",
  "error.backend.browserProxyComputerSiteNotFound":
    "رایانه‌ای که این نمایه استفاده می‌کند نمی‌تواند این سایت را پیدا کند، بنابراین صفحه باز نشد. آدرس را بررسی کنید. اگر هیچ سایتی باز نشد، اتصال اینترنت آن رایانه را بررسی کنید.",
  "error.backend.browserProxyComputerSiteNoAnswer":
    "این سایت به رایانه‌ای که این نمایه استفاده می‌کند پاسخ نمی‌دهد، بنابراین صفحه باز نشد. بعداً دوباره امتحان کنید. اگر هیچ سایتی باز نشد، اتصال اینترنت آن رایانه را بررسی کنید.",
  "error.backend.browserProxyComputerLocalAddress":
    "رایانه‌ای که این نمایه از آن استفاده می‌کند فقط سایت‌های عمومی را باز می‌کند. آدرس‌ها را در یک شبکه محلی باز نمی‌کند، بنابراین صفحه باز نشد.",
  "error.backend.browserCertificateUntrusted": "گواهی امنیتی این سایت قابل اعتماد نیست، بنابراین صفحه باز نشد.",
  "error.backend.browserLowMemory":
    "حافظهٔ این سرور کم است؛ بنابراین مرورگر نمی‌تواند زبانهٔ دیگری باز کند. زبانه‌ای را ببندید یا صبر کنید کار عامل‌های دیگر تمام شود.",
  "error.backend.browserNoMemory":
    "حافظه این سرور تقریباً تمام شده است، بنابراین مرورگر اکنون نمی‌تواند یک برگه را باز کند. منتظر بمانید تا عامل دیگر تمام شوند، سپس دوباره امتحان کنید.",
  "error.backend.browserOpenFailed": "بازکردن {url} ممکن نشد: {reason}",
  "error.backend.popupSecureInput":
    "هنگام ورود امن، پنجره‌های بازشو مسدودند. ابتدا ورود امن را کامل یا لغو کنید و سپس از صفحه دوباره تلاش کنید.",
  "error.backend.popupUnsupportedType":
    "این نوع پنجرهٔ بازشو پشتیبانی نمی‌شود. از پیوند عادی یا دکمهٔ ورود صفحه استفاده کنید.",
  "error.backend.popupUnsupportedAddress":
    "این پنجرهٔ بازشو از نشانی پشتیبانی‌نشده‌ای استفاده می‌کند. از گزینهٔ ورود با HTTP یا HTTPS در صفحه استفاده کنید.",
  "error.backend.popupTabLimit": "به سقف زبانه‌های مرورگر رسیده‌اید. زبانه‌ای را ببندید و سپس از صفحه دوباره تلاش کنید.",
  "error.backend.popupLoadFailed": "بارگیری پنجرهٔ بازشو ممکن نشد. از صفحهٔ اصلی دوباره وارد شوید.",
  "error.backend.browserTabNotFound": "زبانهٔ مرورگر پیدا نشد.",
  "error.backend.authActive": "احراز هویت از قبل فعال است.",
  "error.backend.authWebPageRequired": "احراز هویت ایمن به HTTP یا HTTPS نیاز دارد.",
  "error.backend.authDigitsRange": "کدهای احراز هویت باید 4 تا 12 رقم داشته باشند.",
  "error.backend.authExpired": "درخواست احراز هویت منقضی شد.",
  "error.backend.authDigitsRequired": "تعداد رقم‌های خواسته‌شده را وارد کنید.",
  "error.backend.browserViewProtected": "نمای مرورگر هنگام احراز هویت محافظت می‌شود.",
  "error.backend.browserPreviewPageChanged": "صفحهٔ مرورگر هنگام پیش‌نمایش تغییر کرد. دوباره تلاش کنید.",
  "error.backend.browserInputProtected": "ورودی مرورگر هنگام احراز هویت محافظت می‌شود.",
  "error.backend.browserClickMoved":
    "چیزی کلیک نشد. وقتی نشانگر نزدیک شد، صفحه هدف را جابجا کرد و فشار به {element} رفت. یک عکس فوری تازه بگیرید.",
  "error.backend.browserTypingFocusMoved":
    "صفحه پیش از تایپ، تمرکز را از فیلد مقصد برد. چیزی تایپ نشد. تصویر تازه‌ای از صفحه بگیرید.",
  "error.backend.browserTypingFocusMovedWhileTyping":
    "قبل از اینکه تمام متن تایپ شود، صفحه فوکوس را حذف کرد. فقط قسمت اول متن در فیلد است. قبل از اینکه دوباره تایپ کنید، یک عکس فوری بگیرید و فیلد را بررسی کنید.",
  "error.backend.browserTypingSubmitSkipped":
    "متن در فیلد است، اما صفحه تمرکز را از آن برد؛ بنابراین Enter فرستاده نشد. متن را دوباره تایپ نکنید. تصویر تازه‌ای از صفحه بگیرید.",
  "error.backend.mcpServerHttpCredentials": "سرور {status} پاسخ داد. کلید API یا اطلاعات ورود دیگر را بررسی کنید.",
  "error.backend.mcpServerHttpUrl":
    "سرور {status} پاسخ داد. نشانی را بررسی کنید. شاید پیوند نادرست، منقضی یا حذف شده باشد.",
  "error.backend.mcpServerTemporaryFailure": "{host} اکنون مشکل دارد. چند دقیقه دیگر دوباره امتحان کنید.",
  "error.backend.mcpServerBlocksNetwork":
    "{host} اتصالات را از شبکه رایانه‌ای که OpenBot را اجرا می‌کند مسدود می‌کند. ورود مجدد به سیستم کمکی نمی‌کند. بعداً دوباره امتحان کنید یا از شبکه دیگری استفاده کنید.",
  "error.backend.mcpServerBearerKey":
    "این سرور یک کلید API می‌گیرد، نه ورود به سیستم. در قسمت Headers، کلید را روی Authorization و مقدار را روی Bearer، یک فاصله و کلید API خود قرار دهید.",
  "error.backend.mcpSignInAppUrl": "برنامهٔ ورود به نشانی معتبر سرور نیاز دارد.",
  "error.backend.mcpSignInAppClientId": "شناسهٔ کارخواه برنامهٔ ورود را وارد کنید.",
  "error.backend.mcpSignInAppIssuerChanged":
    "سرور ورود این سرور MCP تغییر کرد؛ بنابراین OpenBot برنامهٔ ورود را برایش نفرستاد. اگر تغییر درست است، برنامهٔ ورود را حذف و دوباره اضافه کنید.",
  "error.backend.mcpSignInAppNoServer": "پیش از افزودن برنامهٔ ورود، این سرور MCP را به‌صورت سرور نشانی‌دار ذخیره کنید.",
  "error.backend.mcpSignInAppUnavailable": "این رایانه نمی‌تواند برنامهٔ ورود را نگه دارد.",
  "error.backend.taskMoveRefused": "فقط پیامی که تنها برای این عامل فرستاده‌اید می‌تواند به‌صورت کار اجرا شود.",
  "error.backend.taskNotFound": "این کار در دسترس نیست.",
  "error.backend.taskClosed": "این کار بسته شده است. برای فرستادن پیام، دوباره آن را باز کنید.",
  "error.backend.taskStillRunning": "این کار هنوز در حال اجراست. پیش از بستن، صبر کنید متوقف شود.",
  "error.backend.threadNotFound": "این رشته در دسترس نیست.",
  "error.backend.threadStillRunning": "این رشته هنوز در حال اجراست. آن را متوقف و سپس دوباره تلاش کنید.",
  "error.backend.threadArchived": "این رشته بایگانی شده است. برای فرستادن پیام، آن را بازیابی کنید.",
  "error.backend.threadTitleRequired": "عنوان کوتاهی برای رشته بگذارید.",
  "error.backend.threadOpenLimitReached":
    "این عامل {count} رشتهٔ باز دارد. رشته‌ای را بایگانی کنید و سپس رشتهٔ دیگری را شروع یا بازیابی کنید.",
  "error.backend.threadRemoteUnsupported": "رشته‌ها فقط برای عامل‌های همین رایانه در دسترس‌اند.",
  "error.backend.branchSourceBusy": "پیش از منشعب‌کردن این گفت‌وگو، نوبت فعلی را متوقف کنید.",
  "error.backend.branchMessageNotFound": "فقط از پاسخ کامل‌شدهٔ عامل می‌توانید رشتهٔ منشعب بسازید.",
  "error.backend.branchRemoteUnsupported": "رشته‌های منشعب فقط برای عامل‌های همین رایانه در دسترس‌اند.",
  "error.backend.feedbackWithdrawRemoteUnsupported": "برای حذف این گزارش، از عامل بخواهید آن را حذف کند.",
  "error.backend.threadMoveRefused": "فقط پیامی که تنها برای این عامل فرستاده‌اید می‌تواند در رشته‌ای تازه اجرا شود.",
  "error.backend.taskTitleRequired": "عنوان کوتاهی برای کار بگذارید.",
  "error.backend.taskToolInvalid": "عنوان کار باید حداکثر 120 نویسه باشد و شرح آن بگوید چه کاری انجام شود.",
  "error.backend.taskControlInvalid": "TaskId کاری را که شروع کرده‌اید بدهید. یک پیام به متن نیز نیاز دارد.",
  "error.backend.taskOwnChatOnly":
    "فقط از گفت‌وگوی خودتان کار شروع کنید. کانال، گفت‌وگوی پیام‌رسانی یا کار دیگری نمی‌تواند کار تازه‌ای شروع کند.",
  "error.backend.taskUnfinishedLimit":
    "این عامل از قبل {count} کار ناتمام دارد. پس از پایان یکی از آن‌ها، کار دیگری شروع کنید.",
  "error.backend.taskOpenLimitReached":
    "این عامل {count} کار باز دارد. کاری را ببندید و سپس کار دیگری را شروع یا باز کنید.",
  "error.backend.taskRemoteUnsupported": "کارها فقط برای عامل‌های همین رایانه در دسترس‌اند.",
  "error.backend.taskMessageFailed": "OpenBot نمی‌تواند پیام را به کار ارسال کند. بعداً دوباره امتحان کنید.",
  "error.backend.taskStartFailed": "OpenBot نتوانست کار را شروع کند. به‌جای آن، همین نوبت کار را انجام دهید.",
  "error.backend.uiBlockActionRunning": "OpenBot هنوز این کار را انجام می‌دهد. صبر کنید تا انجام شود.",
  "error.backend.gmailDraftChanged":
    "پیش نویس پس از نمایش OpenBot تغییر کرد، بنابراین ارسال نشد. از عامل بخواهید دوباره آن را نشان دهد.",
  "error.backend.gmailSendFailed": "Gmail پیش‌نویس را ارسال نکرد: {reason}",
  "error.backend.outlookSendFailed": "Outlook پیش‌نویس را ارسال نکرد: {reason}",
  "error.backend.memorySourceSignedOut":
    "{name} برای این عامل وارد نشده است. از کاربر بخواهید دوباره در تنظیمات شما وارد سیستم شود.",
  "error.backend.memorySourceUnavailable":
    "{name} برای این عامل در دسترس نیست. از کاربر بخواهید آن را دوباره در تنظیمات شما وصل کند.",
  "error.backend.webhookDomainInvalid": "یک نام دامنه، به عنوان مثال hooks.example.com را وارد کنید.",
  "error.backend.webhookDomainUnreachable":
    "OpenBot نتوانست به https://{domain}. رکورد DNS و گواهی TLS را بررسی کنید، سپس دوباره امتحان کنید.",
  "error.backend.webhookDomainNotForwarded":
    "{domain} درخواست‌های webhook را بدون تغییر به hooks.openbot.run ارسال نمی‌کند. پروکسی را بررسی کنید، سپس دوباره امتحان کنید.",
  "error.backend.dashboardPageChanged": "صفحه داشبورد تغییر کرد. آن را مرور کنید و دوباره امتحان کنید.",
} as const satisfies PartialTranslation<typeof source>;
