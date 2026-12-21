import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/agent";

export const messages = {
  "error.agent.followUpsChange": "Proactivity تغییر نکرد. دسترسی خود را بررسی کنید و دوباره امتحان کنید.",
  "error.agent.followUpsStale": "فعال بودن در دستگاه دیگری تغییر کرد. دوباره آن را بارگذاری کنید.",
  "error.agent.followUpsRead": "بارگذاری پیش‌دستی ممکن نشد.",
  "error.agent.historyUnavailable":
    "تاریخچه برای این درخواست در دسترس نیست. تاریخچهٔ اخیر را دوباره بخوانید یا برای کار کانالی از channel_history استفاده کنید.",
  "error.agent.historyArgumentsInvalid":
    "آرگومان‌های تاریخچه نادرست: {detail} آرگومان‌ها را تصحیح کنید و دوباره امتحان کنید. openbot.tool_describe طرحواره را می‌دهد.",
  "error.agent.toolRequestInvalid":
    "آرگومان‌های جست‌وجوی ابزار نامعتبر است. از شِمای اعلام‌شده و نام کامل اصلی ابزار استفاده کنید.",
  "error.agent.toolCallArgumentsNotObject":
    "ابزار اجرا نشد. در tool_call، آرگومان‌ها باید یک شی JSON باشند، نه متن. دوباره تماس را با آرگومان‌ها به عنوان یک شی ارسال کنید.",
  "error.agent.toolCallDiscoveryTool":
    "ابزار اجرا نشد. tool_call نمی‌تواند openbot.tool_search یا openbot.tool_describe را اجرا کند. آنها را مستقیماً با همان استدلال‌ها صدا کنید.",
  "error.agent.toolCallEnvelopeKeys":
    "ابزار اجرا نشد. tool_call فقط نام و آرگومان‌ها را می‌گیرد. آرگومان‌های ابزار را به عنوان یک شی در آرگومان‌ها قرار دهید و دوباره فراخوانی را ارسال کنید.",
  "error.agent.toolCallMissingName":
    "ابزار اجرا نشد. tool_call نامی ندارد. نام واجد شرایطی را که tool_search در نام می‌دهد، مانند openbot.history_read قرار دهید و دوباره تماس را ارسال کنید.",
  "error.agent.toolCallUnknownTool":
    "ابزار اجرا نشد. tool_call هیچ ابزاری با این نام پیدا نکرد. از نام واجد شرایطی که tool_search می‌دهد، مانند openbot_browser.snapshot استفاده کنید.",
  "error.agent.toolCallUnknownToolSuggest":
    "ابزار اجرا نشد. tool_call هیچ ابزاری با این نام پیدا نکرد. نام واجد شرایط احتمالاً {name} باشد. اگر هست، دوباره با آن نام تماس را ارسال کنید.",
  "error.agent.toolCallNullValue":
    "ابزار اجرا نشد. {name} به یک شی یا یک لیست در {paths} نیاز دارد، اما هر یک از این موارد فهرست به عنوان پوچ دریافت شدند. دوباره تماس را ارسال کنید و هر یک از این موارد را به عنوان یک رشته که JSON خود را نگه می‌دارد، بدهید.",
  "error.agent.toolDescribeUnknownNames":
    "tool_describe هیچ ابزار OpenBot با نام {names} پیدا نکرد. فقط OpenBot و ابزارهای مرورگری را که openbot.tool_search لیست می‌کنند، توصیف می‌کند، نه ابزار MCP.",
  "error.agent.toolDescribeDiscoveryNames":
    "مستقیماً با {names} تماس بگیرید. tool_describe ابزارهای کشف را توصیف نمی‌کند.",
  "error.agent.routineScheduleArgumentsInvalid":
    "زمان‌بندی معمول نامعتبر است: {detail} زمان‌بندی را تصحیح کنید و دوباره امتحان کنید. openbot.tool_describe طرحواره را می‌دهد.",
  "error.agent.approvalWhileDeleting": "هنگام حذف عامل نمی‌توان تأیید داد.",
  "error.agent.accessLocalOnly": "دسترسی عامل را فقط در رایانه‌ای می‌توان تغییر داد که عامل را اجرا می‌کند.",
  "error.agent.duplicateCleanupFailed": "رونوشت‌کردن عامل ناموفق بود و رونوشت ناتمام را نتوانست حذف کند.",
  "error.agent.commitEffectsFailed": "تراکنش ثبت شد، اما اثرهای ذخیره‌شدهٔ آن ناموفق بودند.",
  "error.agent.settingsLocalOnly": "تنظیمات عامل را فقط در رایانه‌ای می‌توان تغییر داد که عامل را اجرا می‌کند.",
  "error.agent.skillsLocalOnly": "مهارت‌ها را فقط در رایانه‌ای می‌توان تغییر داد که عامل را اجرا می‌کند.",
  "error.agent.addLocalOnly": "عامل‌ها را فقط در رایانه‌ای می‌توان افزود که آن‌ها را اجرا می‌کند.",
  "error.agent.joinedServerUpdate": "عاملِ سروری که به آن پیوسته‌اید را نمی‌توان از اینجا به‌روز کرد.",
  "error.agent.searchQueryRequired": "عبارت جست‌وجو لازم است.",
  "error.agent.searchTimedOut": "جستجو خیلی طول کشید. از کلمات خاص تر استفاده کنید و دوباره امتحان کنید.",
  "error.agent.searchBusy": "اکنون جستجوهای زیادی انجام می‌شود. به زودی دوباره امتحان کنید.",
  "error.agent.messageTooLong": "پیام بیش از حد بلند است.",
  "error.agent.messageOrAttachmentRequired": "پیام یا پیوست لازم است.",
  "error.agent.promptAnswersTooLong": "پاسخ‌های درخواست بیش از حد بلندند.",
  "error.agent.gone": "این عامل دیگر وجود ندارد.",
  "error.agent.instructionsTooLarge":
    "فایل دستورالعمل برای بازکردن از اینجا بیش از حد بزرگ است. آن را در ویرایشگر متن کوتاه کنید.",
  "error.agent.instructionsOutside":
    "فایل دستورالعمل به محلی بیرون از فضای کاری عامل پیوند دارد؛ بنابراین OpenBot آن را باز نمی‌کند.",
  "error.agent.instructionsReadFailed": "خواندن فایل دستورالعمل ناموفق بود.",
  "error.agent.instructionsSaveFailed": "ذخیرهٔ فایل دستورالعمل ناموفق بود.",
  "error.agent.profileGenerationBusy": "ایجاد نمایه مشغول است. کمی بعد دوباره تلاش کنید.",
  "error.agent.instructionsHiddenSecrets":
    "دستورالعمل‌ها حاوی رازهایی هستند که اسکریپت‌ها نمی‌توانند آنها را ببینند. آنها را در تنظیمات عامل در OpenBot تغییر دهید.",
  "error.agent.instructionsChanged":
    "عامل فایل دستورالعمل را تغییر داد. آخرین تغییر شما ذخیره نشد؛ آن را دوباره اعمال کنید.",
  "error.agent.initialMessageRequired": "پیام آغازین لازم است.",
  "error.agent.initialMessageTooLong": "پیام آغازین بیش از حد بلند است.",
  "error.agent.setupCleanupFailed": "راه‌اندازی عامل ناموفق بود و عامل ناتمام را نتوانست حذف کند.",
  "error.agent.modelUnavailable": "مدل انتخاب‌شدهٔ عامل در دسترس نیست.",
  "error.agent.modelProviderNotConnected": "مدل انتخاب‌شدهٔ عامل «{model}» در دسترس نیست: {provider} وصل نیست.",
  "error.agent.modelProviderFailed": 'مدل عامل انتخاب شده "{model}" در دسترس نیست. {provider} یک خطا دارد: {detail}',
  "error.agent.modelProviderFailedCheck":
    'مدل عامل انتخاب شده "{model}" در دسترس نیست. {provider} را در تنظیمات سرور > ارائه دهندگان علامت بزنید، سپس دوباره امتحان کنید. آخرین خطا: {detail}',
  "error.agent.modelProviderSignInRequired":
    'مدل عامل انتخاب شده "{model}" در دسترس نیست: {provider} نیاز به ورود به سیستم دارد. وارد {provider} شوید، سپس دوباره امتحان کنید.',
  "error.agent.modelProviderNotInstalled": 'مدل عامل انتخاب شده "{model}" در دسترس نیست: {provider} نصب نشده است.',
  "error.agent.modelProviderOutdated":
    'مدل عامل انتخاب شده "{model}" در دسترس نیست: {provider} به به‌روزرسانی نیاز دارد.',
  "error.agent.modelListEmpty":
    "مدل انتخاب‌شدهٔ عامل «{model}» در دسترس نیست: {provider} هیچ مدلی فهرست نکرد. آخرین خطا: {detail}",
  "error.agent.modelListEmptyNoError": "مدل انتخاب‌شدهٔ عامل «{model}» در دسترس نیست: {provider} هیچ مدلی فهرست نکرد.",
  "error.agent.modelNotInProviderList": "مدل انتخاب‌شدهٔ عامل «{model}» در دسترس نیست: {provider} آن را فهرست نکرده است.",
  "error.agent.modelVariantNotListed":
    "مدل انتخاب‌شدهٔ عامل «{model}» در دسترس نیست: {provider} آن را فهرست نکرده است. برای این مدل از یکی از مقدارهای فهرست‌شدهٔ {provider} استفاده کنید: {models}.",
  "error.agent.modelProviderMismatch": "مدل انتخاب‌شده متعلق به آن ارائه‌دهنده نیست.",
  "error.agent.modelNotListed": "مدل «{model}» در دسترس نیست. مدل‌های در دسترس: {models}.",
  "error.agent.providerNotListed":
    "اکنون مدل {provider}ای در دسترس نیست. برای دیدن مدل‌های موجود، list_models را فراخوانی کنید.",
  "error.agent.providerNotReady": "{provider} اکنون نمی‌تواند اجرا شود: {reason} کاربر آن را در {settings} رفع می‌کند.",
  "error.agent.providerOff": "{provider} خاموش است. کاربر آن را در {settings} روشن می‌کند.",
  "error.agent.creatorModelNotListed":
    'مدل شما "{model}" در حال حاضر در لیست مدل نیست، بنابراین عامل جدید نمی‌تواند در آن شروع به کار کند. چند ثانیه دیگر دوباره امتحان کنید یا ارائه دهنده و مدل را روی مدلی تنظیم کنید که list_models نشان می‌دهد.',
  "error.agent.reasoningEffortUnsupported":
    "مدل «{model}» از میزان استدلال «{effort}» پشتیبانی نمی‌کند. میزان‌های پشتیبانی‌شده: {efforts}.",
  "error.agent.reasoningEffortNotConfigurable":
    "مدل «{model}» تنظیم تلاش استدلالی ندارد، بنابراین نمی‌توانید تلاش آن را تغییر دهید.",
  "error.agent.noStartingModelInSettings":
    "{provider} هیچ مدلی در دسترس ندارد و هیچ ارائه‌دهندهٔ واردشدهٔ دیگری هم مدل ندارد. به یک ارائه‌دهنده وارد شوید یا ارائه‌دهندهٔ پیش‌فرض را از تنظیمات سرور > ارائه‌دهندگان تغییر دهید.",
  "error.agent.noStartingModel":
    "{provider} هیچ مدلی در دسترس ندارد و هیچ ارائه‌دهندهٔ واردشدهٔ دیگری هم مدل ندارد. به یک ارائه‌دهنده وارد شوید یا ارائه‌دهندهٔ پیش‌فرض را از «ارائه‌دهندگان و مجوزها» تغییر دهید.",
  "error.agent.waitBeforeProviderChange": "پیش از تغییر ارائه‌دهنده، صبر کنید نوبت فعال و صف تمام شوند.",
  "error.agent.waitForTasksBeforeProviderChange":
    "کارهای این عامل در حال اجرا هستند. پیش از تغییر ارائه‌دهنده، صبر کنید تمام شوند یا آن‌ها را متوقف کنید.",
  "error.agent.waitBeforeClearContext": "پیش از شروع گفت‌وگوی تازه، صبر کنید نوبت فعال و صف تمام شوند.",
  "error.agent.waitBeforeCompactContext": "پیش از فشرده‌کردن زمینه، صبر کنید نوبت فعال و صف تمام شوند.",
  "error.agent.waitBeforeDeleteHistory": "قبل از حذف تاریخچه منتظر بمانید تا نوبت و صف فعال تمام شود.",
  "error.agent.compactContextUnavailable": "این عامل اکنون نمی‌تواند زمینه‌اش را فشرده کند.",
  "error.agent.unknown": "عامل ناشناخته: {id}",
  "error.agent.onlyUserWidensSettings":
    "فقط کاربر می‌تواند به عامل دسترسی کامل بدهد یا Computer Use را روشن کند. از کاربر بخواهید آن را در تنظیمات عامل تغییر دهد.",
  "error.agent.queuedMessageCreateFailed": "ساخت پیام در صف ناموفق بود.",
  "error.agent.messageUnavailable": "پیام دیگر در دسترس نیست.",
  "error.agent.hostLimit": "یک میزبان می‌تواند حداکثر {limit} عامل داشته باشد.",
  "error.agent.changedWhileDuplicating": "هنگام رونوشت‌کردن، عامل تغییر کرد. دوباره تلاش کنید.",
  "error.agent.duplicatedAgentGone": "عامل رونوشت‌شده دیگر وجود ندارد.",
  "error.agent.stateCorrupt": "وضعیت عامل خراب است یا از نسخهٔ جدیدتری از OpenBot آمده است؛ از بازنویسی آن خودداری شد.",
  "error.agent.oldRoleField":
    "نمایه‌های ذخیره‌شدهٔ عامل از فیلد نقش قدیمی استفاده می‌کنند؛ پیش از اجرای OpenBot داده‌ها را به‌روز کنید.",
  "error.agent.duplicateIds": "وضعیت عامل شناسهٔ عامل تکراری دارد؛ از بازنویسی آن خودداری شد.",
  "error.agent.copyNameFailed": "OpenBot نتوانست برای رونوشت عامل نام یکتایی بسازد.",
  "error.agent.endpointRemoved": "نقطهٔ پایانی‌ای که این عامل استفاده می‌کرد حذف شده است. مدل دیگری برای آن انتخاب کنید.",
  "error.agent.turnStalled":
    "{provider} دیگر پاسخ نمی‌دهد؛ بنابراین OpenBot این نوبت را پایان داد. پیام را دوباره بفرستید یا مدل دیگری انتخاب کنید.",
  "error.agent.stepStalled":
    'مرحله "{detail}" برای مدت طولانی هیچ پیشرفتی را نشان نداد، بنابراین OpenBot به این نوبت پایان داد. دوباره پیام را ارسال کنید.',
  "error.agent.promptCancelled": "{provider} این پیام را قبل از شروع لغو کرد. دوباره پیام را ارسال کنید.",
  "error.agent.toolLoopStopped":
    "{provider} یک مرحله ناموفق را بارها تکرار کرد، بنابراین OpenBot این نوبت را متوقف کرد. دوباره پیام را ارسال کنید یا مدل دیگری را انتخاب کنید.",
  "error.agent.repeatedStepStopped":
    "{provider} همان مرحله را بارها تکرار کرد، بنابراین OpenBot این نوبت را متوقف کرد. دوباره پیام را ارسال کنید یا مدل دیگری را انتخاب کنید.",
  "error.agent.answerCutOff":
    "عامل قبل از اینکه پاسخ خود را تمام کند متوقف شد، بنابراین پاسخ کامل نیست. دوباره پیام را ارسال کنید.",
  "error.agent.compactionConnectionLost":
    "اتصال متوقف شد در حالی که عامل زمینه خود را فشرده می‌کرد، بنابراین کار متوقف شد. اتصال اینترنت خود را بررسی کنید، سپس برای ادامه پیامی ارسال کنید.",
  "error.agent.compactionConnectionLostAddress":
    "اتصال متوقف شد در حالی که عامل زمینه خود را فشرده می‌کرد، بنابراین کار متوقف شد. اتصال اینترنت خود را بررسی کنید. همچنین مطمئن شوید که {variable} در زیر متغیرها در تنظیمات {provider} آدرس API سرویس مدل شما باشد که اغلب به /v1 ختم می‌شود. سپس یک پیام ارسال کنید.",
  "error.agent.compactionLoopStopped":
    "{provider} متن را بارها و بارها فشرده می‌کرد، و هر بار برای ادامه آن بیش از حد پر می‌ماند، بنابراین OpenBot این نوبت را متوقف کرد. مدلی با پنجره زمینه بزرگتر انتخاب کنید. اگر زمانی که {provider} فشرده می‌شود، شما یا عامل تغییر کرده‌اید، آن تغییر را لغو کنید.",
  "error.agent.compactionLoopFreshSession":
    "{provider} متن را بارها و بارها فشرده می‌کرد، و هر بار برای ادامه آن بیش از حد پر می‌ماند، بنابراین OpenBot این نوبت را متوقف کرد. پیام بعدی شما یک جلسه {provider} جدید را در این گفت‌وگو آغاز می‌کند. عامل می‌تواند برخی از جزئیات کار قبلی خود را فراموش کند، بنابراین آنچه مهم است را تکرار کنید.",
  "error.agent.compactionRepeatStopped":
    "{provider} مجبور شد این گفت‌وگو را بارها و بارها در یک نوبت کوتاه کند، زیرا یک فایل یا یک نتیجه ابزار در پنجره زمینه مدل قرار نمی‌گیرد. OpenBot این نوبت را متوقف کرد. از عامل بخواهید قسمت کوچکتری از فایل را بخواند یا مدلی با پنجره زمینه بزرگتر انتخاب کند.",
  "error.agent.selectedGone": "عامل انتخاب‌شده دیگر وجود ندارد.",
  "error.agent.profileEndpointsChanged": "هنگام ایجاد نمایه، نقطه‌های پایانی سفارشی تغییر کردند. دوباره تلاش کنید.",
  "error.agent.profileInvalid": "ارائه‌دهنده نمایهٔ معتبری برنگرداند. درخواست خود را بازنویسی کنید.",
  "error.agent.profileSectionUnavailable": "بخش ایجادشده در دسترس نیست. دوباره تلاش کنید یا بخشی را دستی انتخاب کنید.",
  "error.agent.profileTimedOut": "مهلت ایجاد نمایه به پایان رسید. دوباره تلاش کنید.",
  "error.agent.profileDisconnected": "ارائه‌دهنده هنگام ایجاد نمایه قطع شد.",
  "error.agent.profileToolUse": "ارائه‌دهنده تلاش کرد از ابزاری استفاده کند. درخواست خود را بازنویسی کنید.",
  "error.agent.profileFailed": "ارائه‌دهنده نتوانست نمایه‌ای بسازد. دوباره تلاش کنید.",
  "error.agent.profileTooLarge": "نمایهٔ ساخته‌شده بیش از حد بزرگ است. درخواست کوتاه‌تری بنویسید.",
  "error.agent.profileNotStarted": "ارائه‌دهنده نتوانست ساخت نمایه را شروع کند.",
  "error.agent.deletionBusy": "حذف عامل از قبل در حال انجام است.",
  "error.agent.stopBeforeDelete": "پیش از حذف عامل، آن را متوقف و پیام‌هایش را از صف لغو کنید.",
  "error.agent.deleteIncomplete": "داده‌های عامل به‌طور کامل حذف نشدند. دوباره عامل را حذف کنید.",
  "error.agent.deleteFolderInUse":
    "کار یک عامل دیگر همچنان از پوشه این عامل استفاده می‌کند. پس از پایان کار یا پس از راه اندازی مجدد OpenBot، دوباره این عامل را حذف کنید.",
  "error.agent.deleteFolderLocked":
    "برنامه دیگری همچنان از پوشه این عامل استفاده می‌کند، برای مثال برنامه ای که عامل شروع کرده است. آن برنامه را ببندید یا رایانه‌ای را که این عامل روی آن اجرا می‌شود مجدداً راه اندازی کنید، سپس عامل را دوباره حذف کنید.",
  "error.agent.deleteFolderNoPermission":
    "OpenBot اجازه حذف برخی از فایل‌های موجود در پوشه این عامل را ندارد. از سرپرست رایانه‌ای که این عامل روی آن اجرا می‌شود بخواهید آنها را حذف کند، سپس دوباره عامل را حذف کنید.",
  "error.agent.deleteWhenFolderFree":
    "کار یک عامل دیگر همچنان از پوشه این عامل استفاده می‌کند. OpenBot پس از پایان کار این عامل را حذف می‌کند.",
  "error.agent.duplicationBusy": "این عامل از قبل در حال رونوشت‌شدن است.",
  "error.agent.waitBeforeDuplicate": "پیش از رونوشت‌کردن عامل، صبر کنید کارش تمام و صفش خالی شود.",
  "error.agent.saveOtherAgent": "این ذخیره‌سازی به عامل دیگری تعلق دارد.",
  "error.agent.savedGone": "عامل ذخیره‌شده دیگر وجود ندارد.",
  "error.agent.storedProfileUnreadable":
    "مقدار «{field}» در یکی از نمایه‌های ذخیره‌شدهٔ عامل خواندنی نیست؛ پیش از اجرای OpenBot داده‌ها را به‌روز کنید.",
  "error.agent.storedProfileUnreadableId":
    "مقدار «{field}» در نمایهٔ ذخیره‌شدهٔ عامل {id} خواندنی نیست؛ پیش از اجرای OpenBot داده‌ها را به‌روز کنید.",
  "error.agent.queueEditRejected": "ویرایش صف رد شد: {reason}",
  "error.agent.computerUseLocalOnly": "Computer Use را فقط در رایانه‌ای می‌توان تغییر داد که عامل را اجرا می‌کند.",
  "error.agent.automationLocalOnly": "اجرای اسکریپت محلی را فقط در رایانه‌ای می‌توان مجاز کرد که عامل را اجرا می‌کند.",
  "error.agent.newChatLocalOnly": "فقط رایانه‌ای که عامل را اجرا می‌کند می‌تواند به آن اجازهٔ شروع گفت‌وگوهای تازه بدهد.",
  "error.agent.quickAcknowledgementLocalOnly": "این تنظیم را فقط در رایانه‌ای می‌توان تغییر داد که عامل را اجرا می‌کند.",
  "error.agent.sideQuestionBusy": "پرسش‌های فرعی زیادی در حال اجرا هستند. کمی بعد دوباره تلاش کنید.",
  "error.agent.sideQuestionFailed": "عامل نتوانست به پرسش فرعی پاسخ دهد. دوباره تلاش کنید.",
  "error.agent.webSearchSignIn": "جستجوی وب نیاز به ورود به سیستم Codex با یک حساب ChatGPT دارد.",
  "error.agent.webSearchBusy": "جستجوها و سوالات جانبی بسیار زیادی در حال اجرا هستند. به زودی دوباره امتحان کنید.",
  "error.agent.webSearchFailed": "جستجوی وب به پایان نرسید. دوباره امتحان کنید.",
  "error.agent.busyMessageModeLocalOnly":
    "رفتار پیام‌ها هنگام کار عامل را فقط در رایانه‌ای می‌توان تنظیم کرد که عامل را اجرا می‌کند.",
  "error.agent.backupModelsLocalOnly": "مدل‌های پشتیبان را فقط در رایانه‌ای می‌توان تنظیم کرد که عامل را اجرا می‌کند.",
  "error.agent.backupModelsAtLimit":
    "هیچ مدل پشتیبان‌گیری نمی‌تواند اکنون کنترل شود: هر کدام به حد مجاز استفاده خود رسیده یا مدت کوتاهی پیش شکست خورده است. مدل‌های یک حساب می‌توانند یک محدودیت مشترک داشته باشند. اکنون برای ادامه، یک مدل پشتیبان از ارائه‌دهنده دیگر یا حساب دیگری اضافه کنید یا منتظر بازنشانی باشید.",
  "error.agent.backupModelsWorkspaceOnly":
    "در حال حاضر هیچ مدل پشتیبان گیری نمی‌تواند کنترل شود: در ویندوز و لینوکس، مدل‌های پشتیبان این عامل فقط با Workspace کار نمی‌کنند. اکنون برای ادامه، مجوزها را به دسترسی کامل در تنظیمات عامل تغییر دهید، یک مدل پشتیبان از Claude یا ChatGPT اضافه کنید، یا منتظر تنظیم مجدد باشید.",
  "error.agent.taskLimitLocalOnly": "محدودیت کار را فقط در رایانه‌ای می‌توان تنظیم کرد که عامل را اجرا می‌کند.",
  "error.agent.localScriptsOff": "این عامل اجازهٔ اجرای اسکریپت‌های محلی را نمی‌دهد.",
  "error.agent.localScriptsRateLimited":
    "اسکریپت‌های محلی در ساعت گذشته {limit} درخواست پیام یا روتین برای این عامل فرستاده‌اند. بعداً دوباره تلاش کنید.",
  "error.agent.automationOff": "این عامل اجازه نمی‌دهد اسکریپت‌های محلی روتین‌هایش را اجرا کنند.",
  "error.agent.automationPayloadTooLong": "حجم داده بیش از {limit} نویسه است.",
  "error.agent.automationRateLimited":
    "اسکریپت‌های محلی در ساعت گذشته روتین‌های این عامل را {limit} بار اجرا کرده‌اند. بعداً دوباره تلاش کنید.",
  "error.agent.workspaceOnlyMacOnly":
    "گزینهٔ «فقط فضای کاری» برای این ارائه‌دهنده فقط در macOS در دسترس است. در تنظیمات عامل، «دسترسی کامل» را انتخاب کنید.",
  "error.agent.lowMemory":
    "حافظهٔ سرور کم است. پیام شما در صف می‌ماند و پس از آزادشدن حافظه شروع می‌شود. طرح بزرگ‌تر حافظهٔ بیشتری به سرور می‌دهد.",
  "error.agent.lowMemoryServer": "حافظهٔ سرور کم است. پیام شما در صف می‌ماند و پس از آزادشدن حافظه شروع می‌شود.",
  "error.agent.workspaceOnlyToolMissing":
    "گزینهٔ «فقط فضای کاری» به {tool} نیاز دارد، اما OpenBot آن را پیدا نکرد. آن را نصب کنید یا در تنظیمات عامل «دسترسی کامل» را انتخاب کنید.",
  "error.agent.codexSandboxUnavailable":
    "Workspace فقط به جعبه شنی Codex نیاز دارد که Codex نمی‌تواند آن را در این رایانه راه اندازی کند، بنابراین دستورات عامل با شکست مواجه می‌شوند. در تنظیمات عامل گزینه Ask first یا Full access را انتخاب کنید.",
  "error.agent.codexSandboxLinkRefused":
    "فقط Workspace نمی‌تواند از یکی از پوشه‌های این عامل استفاده کند، زیرا مسیر آن از طریق پیوندی می‌گذرد که فقط یک عامل Workspace می‌تواند آن را تغییر دهد. آن پیوند را حذف کنید یا در تنظیمات عامل، ابتدا درخواست یا دسترسی کامل را انتخاب کنید.",
  "error.agent.claudeSandboxUnavailable":
    "گزینهٔ «فقط فضای کاری» به sandbox Claude نیاز دارد، اما Claude نمی‌تواند آن را در این رایانه شروع کند: {reason}. در تنظیمات عامل «دسترسی کامل» یا ارائه‌دهندهٔ دیگری را انتخاب کنید.",
  "error.agent.claudeNoSandbox":
    "Claude نمی‌تواند از جعبه ایمنی در این رایانه استفاده کند، بنابراین Workspace فقط برای آن کار نمی‌کند. دسترسی کامل یا ارائه دهنده دیگری را در تنظیمات عامل انتخاب کنید.",
  "error.agent.claudeSandboxBlocked":
    "Workspace فقط به sandbox Claude نیاز دارد، که Claude نمی‌تواند آن را در این رایانه راه اندازی کند، بنابراین دستورات عامل با شکست مواجه می‌شوند. دسترسی کامل یا ارائه دهنده دیگری را در تنظیمات عامل انتخاب کنید.",
  "error.agent.screenCaptureOff":
    "ثبت تصویر صفحه برای این عامل خاموش است. کاربر می‌تواند Computer Use را در تنظیمات عامل روشن کند.",
  "error.agent.screenCaptureUnavailable": "ثبت تصویر صفحه در این رایانه در دسترس نیست.",
  "error.agent.screenCaptureShared":
    "ثبت تصویر صفحه در گفت‌وگوی Slack، Discord یا Telegram کار نمی‌کند، چون افراد دیگر هم فایل‌های آن را دریافت می‌کنند.",
  "error.agent.screenCaptureDeclined": "کاربر اجازهٔ ثبت این تصویر صفحه را نداد. چیزی ثبت نشد.",
  "error.agent.creditMediaDeclined": "کاربر اجازه این نسل را نداد. اعتباری خرج نشد.",
  "error.agent.creditMediaNotSaved": "فایل ساخته شد، اما OpenBot نتوانست آن را در گفت‌وگو ذخیره کند.",
  "error.agent.mcpServerDeclined": "کاربر اجازهٔ این تغییر در سرور MCP را نداد. چیزی تغییر نکرد.",
  "error.agent.mcpToolDeclined": "کاربر اجازه این تماس ابزار MCP را نداد. ابزار اجرا نشد.",
  "error.agent.mcpServerNotSaved": "سرور MCP پاسخ نداد؛ بنابراین ذخیره نشد. {error}",
  "error.agent.mcpServerKeysMove":
    "سرور MCP {name} کلیدهایی را برای سرور فعلی خود نگه می‌دارد. از کاربر بخواهید آدرس، فرمان، آرگومان‌ها یا انتقال خود را در بازارچه، Apps، {name} تغییر دهد.",
  "error.agent.mcpServerHeadersNeedHttp":
    "سرور MCP {name} یک فرمان محلی را اجرا می‌کند، بنابراین هیچ هدری نمی‌گیرد. از کاربر بخواهید کلیدهای خود را در بازارچه، Apps، {name} وارد کند.",
  "error.agent.mcpServerHeadersNeedPerson":
    "فقط کاربر این OpenBot در گفت‌وگو با شما می‌تواند کلیدهای سرور MCP {name} را بدهد. از کاربر بخواهید آنها را در بازارچه، Apps، {name} وارد کند.",
  "error.agent.mcpServerBuiltIn":
    "{name} بخشی از OpenBot است، بنابراین ابزارهای MCP نمی‌توانند آن را آزمایش یا روشن و خاموش کنند یا حذف کنند. کاربر آن را در رایانه‌ای که OpenBot را اجرا می‌کند کنترل می‌کند: اتصال GitHub در بازارچه، Apps، GitHub و Computer Use در بخش Computer Use تنظیمات.",
  "error.agent.mcpServerUnknown": "سروری با نام {name} وجود ندارد. برای دیدن نام‌ها، list_mcp_servers را فراخوانی کنید.",
  "error.agent.screenCaptureWindowMissing":
    "این پنجره اکنون باز نیست. برای دیدن شناسه‌های فعلی پنجره‌ها، list_capture_sources را فراخوانی کنید.",
  "error.agent.screenCaptureDisplayMissing":
    "این نمایشگر اکنون وصل نیست. برای دیدن شناسه‌های فعلی نمایشگرها، list_capture_sources را فراخوانی کنید.",
  "error.agent.screenCaptureRegionOutside":
    "این ناحیه داخل یک نمایشگر نیست. از نقطه‌های دسکتاپ در محدودهٔ یکی از نمایشگرهای فهرست‌شده در list_capture_sources استفاده کنید.",
  "error.agent.screenCapturePermissionMissing":
    "OpenBot مجوز ضبط صفحه را ندارد. از کاربر بخواهید به تنظیمات سیستم > حریم خصوصی و امنیت > ضبط صفحه و صدای سیستم برود، OpenBot را روشن کند و سپس OpenBot را ببندد و دوباره باز کند.",
  "error.agent.screenCaptureListPermission":
    "OpenBot هنوز مجوز ضبط صفحه را ندارد، بنابراین نمی‌تواند پنجره‌ها را لیست کند. برای گرفتن یک نمایشگر، capture_screen را با صفحه هدف تماس بگیرید. کاربر ابتدا ضبط را تایید می‌کند و سپس macOS می‌تواند از کاربر اجازه بخواهد.",
  "error.agent.screenCaptureEmptyWindows":
    "Windows تصویری خالی داد. از کاربر بخواهید قفل رایانه را باز کند و محتوای محافظت‌شده را ببندد. سیاست سازمان هم می‌تواند مانع ثبت تصویر صفحه شود.",
  "error.agent.screenCaptureFailed": "ثبت تصویر صفحه ناموفق بود. دوباره تلاش کنید.",
  "error.agent.screenCaptureDenied":
    "دسکتاپ شما به OpenBot اجازه اسکرین شات گرفتن را نداد. در تنظیمات حریم خصوصی دسکتاپ خود، تصاویر صفحه OpenBot را مجاز کنید، سپس دوباره امتحان کنید.",
  "error.agent.terminalNoAgent": "پوشه این عامل در این رایانه نیست.",
  "error.agent.terminalFailed": "ترمینال راه‌اندازی نشد.",
  "error.agent.retryUnavailable": "این نوبت اکنون نمی‌تواند دوباره تلاش شود.",
  "error.agent.retryModelUnavailable": "این مدل در حال حاضر برای این عامل موجود نیست.",
  "error.agent.memorySourceAccount": "ابتدا به برنامه حافظه این عامل وارد شوید.",
} as const satisfies PartialTranslation<typeof source>;
