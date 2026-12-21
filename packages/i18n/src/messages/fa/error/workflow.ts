import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/workflow";

export const messages = {
  "error.workflow.missing": "این گردش‌کار دیگر وجود ندارد.",
  "error.workflow.versionMissing": "این نسخه از گردش‌کار دیگر وجود ندارد.",
  "error.workflow.annotation": "متن، یادداشت و شکل نمی‌توانند اتصال داشته باشند.",
  "error.workflow.port": "یک گام نمی‌تواند این نوع ورودی را بپذیرد.",
  "error.workflow.unknownValue":
    "این OpenBot تنظیم یک مرحله را نمی‌شناسد. OpenBot را به‌روز کنید، سپس دوباره امتحان کنید.",
  "error.workflow.branch": "فقط شرط می‌تواند اتصال بله و خیر داشته باشد.",
  "error.workflow.conditionBranch": "هر اتصال به یک شرط باید بله یا خیر باشد.",
  "error.workflow.duplicateEdge": "این دو گام از قبل این اتصال را دارند.",
  "error.workflow.serverTooOld":
    "این سرور از گردش‌کار پشتیبانی نمی‌کند. OpenBot را در رایانه‌ای که آن را اجرا می‌کند به‌روز کنید.",
  "error.workflow.newerSteps":
    "این گردش کار گام‌هایی از نسخهٔ جدیدتری از OpenBot دارد. برای تغییرش OpenBot را به‌روز کنید.",
  "error.workflow.nodeUnsupported": "این نسخهٔ OpenBot هنوز نمی‌تواند گام‌های تصویر، فایل و پیام را اجرا کند.",
  "error.workflow.approvalAlone":
    "مرحله تایید نمی‌تواند به تنهایی اجرا شود. گردش کار را اجرا کنید یا از این مرحله اجرا کنید.",
  "error.workflow.interrupted": "OpenBot هنگام اجرای این گام متوقف شد. دوباره اجرا کنید.",
  "error.workflow.agentMissing": "برای این گام یک عامل انتخاب کنید.",
  "error.workflow.handoffFailed": "OpenBot نتوانست این گام را به عاملش بسپارد.",
  "error.workflow.agentStepEnded": "پیام عامل برای این گام، پیش از پاسخ‌دادنش حذف شد.",
  "error.workflow.agentStepStopped": "عامل قبل از پاسخ دادن به این مرحله متوقف شد. مرحله را دوباره اجرا کنید.",
  "error.workflow.conditionUnclear": "مدل بله یا خیر پاسخ نداد.",
  "error.workflow.answerInvalid":
    "پاسخ، فیلدهایی را که این مرحله درخواست می‌کند نداشت: {fields}. مرحله را دوباره اجرا کنید.",
  "error.workflow.answerSetup":
    "فیلدهای پاسخ این گردش کار در اینجا مشکل دارند: {fields}. گردش کار را اصلاح کنید، سپس مرحله را دوباره اجرا کنید.",
  "error.workflow.answerSourceEnded":
    "این فیلدها ارزشی ندارند، زیرا مرحله ای که آنها را می‌دهد تمام نشد: {fields}. ابتدا آن مرحله را دوباره اجرا کنید.",
  "error.workflow.runInputInvalid":
    "ورودی اجرا با فیلدهای پاسخ تریگر مطابقت ندارد: {fields}. یک شی JSON با این فیلدها ارسال کنید.",
  "error.workflow.sourceNotDone":
    "یک قدم قبل از این که آخرین باری که اجرا شد شکست خورد یا متوقف شد. ابتدا آن مرحله را دوباره اجرا کنید.",
  "error.workflow.checkInvalid": "بررسی این مرحله معتبر نیست. آن را تصحیح کنید، سپس مرحله را دوباره اجرا کنید.",
  "error.workflow.modelFailed": "مدل نتوانست پاسخ دهد. گام را دوباره اجرا کنید.",
  "error.workflow.modelTimedOut":
    "مدل به موقع جواب نداد. تلاش کمتر یا مدل سریع‌تری را برای این مرحله انتخاب کنید، سپس آن را دوباره اجرا کنید.",
  "error.workflow.modelToolUse":
    "مدل سعی کرد از یک ابزار استفاده کند، اما این مرحله فقط می‌تواند با متن پاسخ دهد. مرحله را دوباره اجرا کنید یا مدل دیگری را برای آن انتخاب کنید.",
  "error.workflow.modelImageUnsupported":
    "مدل این مرحله نمی‌تواند تصاویر را بخواند. مدلی را انتخاب کنید که بتواند یا اتصال تصویر را حذف کند.",
  "error.workflow.modelImageType":
    "یک گام مدل فقط می‌تواند تصاویر PNG، JPEG، GIF و WebP را بخواند. تصویر یکی از این نوع را وصل کنید.",
  "error.workflow.modelUnavailable": "مدل این مرحله در دسترس نیست. مدل متفاوتی را برای این مرحله انتخاب کنید.",
  "error.workflow.providerBusy": "ارائه دهنده مشغول است. چند دقیقه صبر کنید، سپس مرحله را دوباره اجرا کنید.",
  "error.workflow.providerOffline":
    "OpenBot نتوانست به ارائه دهنده دسترسی پیدا کند. اتصال اینترنت را بررسی کنید، سپس مرحله را دوباره اجرا کنید.",
  "error.workflow.providerBilling":
    "حساب اعتباری ندارد یا طرح آن شامل این مدل نمی‌شود. طرح را بررسی کنید یا مدل دیگری را انتخاب کنید.",
  "error.workflow.modelRefused": "ارائه‌دهنده این مدل را برای این حساب مجاز نمی‌داند. مدل متفاوتی را انتخاب کنید",
  "error.workflow.modelRefusedReason":
    'مدل متفاوتی را انتخاب کنید ارائه‌دهنده این مدل را برای این حساب مجاز نمی‌داند: "{reason}"',
  "error.workflow.contentBlocked":
    "ارائه دهنده ورودی را مسدود کرده است. ورودی یا فرمان را تغییر دهید، سپس مرحله را دوباره اجرا کنید.",
  "error.workflow.inputTooLong": "ورودی برای این مدل خیلی طولانی است. آن را کوتاهتر کنید یا مدل دیگری را انتخاب کنید.",
  "error.workflow.requestRefused": "ارائه دهنده این مرحله را نپذیرفت. مدل متفاوتی را انتخاب کنید",
  "error.workflow.requestRefusedReason": 'مدل متفاوتی را انتخاب کنید ارائه‌دهنده این مرحله را نپذیرفت: "{reason}"',
  "error.workflow.providerRefused":
    'مدل دیگری را انتخاب کنید یا مرحله را دوباره اجرا کنید. ارائه دهنده گفت: "{reason}"',
  "error.workflow.modelBusy": "درخواست دیگری به مدل در حال اجراست. کمی بعد گام را دوباره اجرا کنید.",
  "error.workflow.mediaFailed": "مدل نمی‌تواند تصویر یا ویدیو بسازد. مرحله را دوباره اجرا کنید.",
  "error.workflow.mediaNotMade": "مدل تصویر یا ویدیو را تهیه نکرده است. گفته شد: {answer}",
  "error.workflow.pictureMissing": "عکس دیگر روی سرور نیست. دوباره بفرست",
  "error.workflow.pictureType": "از یک تصویر PNG، JPEG یا WebP استفاده کنید.",
  "error.workflow.assetType":
    "از یک تصویر PNG، JPEG یا WebP، یک ویدیوی MP4 یا MOV، یا یک فایل صوتی MP3، M4A، WAV، AAC، OGG یا FLAC استفاده کنید.",
  "error.workflow.mediaInputMissing": "تصویری از یک مرحله قبل از این تصویر موجود نیست. آن مرحله را دوباره اجرا کنید.",
  "error.workflow.mediaEmptyRequest": "توضیحی بنویسید یا مراحل قبل از این را اجرا کنید تا یک متن یا یک عکس وارد شود.",
  "error.workflow.mediaInputNotImage": "این مرحله فقط عکس می‌گیرد نه فیلم. اتصال را از ویدیو حذف کنید.",
  "error.workflow.mediaInputTooLarge":
    "یک تصویر برای این مرحله خیلی بزرگ است. از تصاویر 7 مگابایت یا کمتر هر کدام و 14 مگابایت یا کمتر با هم استفاده کنید.",
  "error.workflow.mediaInputType": "این مدل فقط تصاویر PNG، JPEG و WebP می‌گیرد. تصویر یکی از این نوع را وصل کنید.",
  "error.workflow.creditMediaPictureRequired":
    "این مدل نیاز به عکس دارد. یک مرحله تصویر را به این مرحله وصل کنید، سپس آن را دوباره اجرا کنید.",
  "error.workflow.creditMediaPromptRequired":
    "این مدل نیاز به توضیح دارد. در این مرحله یکی بنویسید یا یک مرحله متنی را به آن وصل کنید.",
  "error.workflow.mediaInputNotClip": "این ورودی فقط فیلم‌ها و فایل‌های صوتی را می‌گیرد. اتصال را از فایل حذف کنید.",
  "error.workflow.stepMissing": "این گام دیگر وجود ندارد.",
  "error.workflow.nodeMissing": "این گام در گردش‌کار نیست.",
  "error.workflow.runMissing": "این اجرا دیگر وجود ندارد.",
  "error.workflow.queuedMissing": "این رویداد در صف دیگر وجود ندارد.",
  "error.workflow.githubItemBusy":
    "اجرای این مشکل یا درخواست کشش هنوز باز است. این رویداد زمانی شروع می‌شود که اجرا به پایان برسد.",
  "error.workflow.notRetryable": "فقط گامی را می‌توان دوباره اجرا کرد که ناموفق یا متوقف شده باشد.",
  "error.workflow.noDecision": "این گام منتظر تصمیم نیست.",
  "error.workflow.outputPlaceMissing": "برای این خروجی یک محل پیام‌رسانی انتخاب کنید.",
  "error.workflow.outputChannelMissing": "یک کانال برای این خروجی انتخاب کنید.",
  "error.workflow.outputChannelFailed": "OpenBot نتوانست نتیجه را در کانال پست کند. مرحله را دوباره اجرا کنید.",
  "error.workflow.discordNoMessage":
    "این خروجی روی پیام Discordای کار می‌کند که اجرا را شروع کرده است. اجرا را با نام‌بردن از عامل در Discord شروع کنید یا «ارسال در کانال» را انتخاب کنید.",
  "error.workflow.slackNoMessage":
    "این خروجی روی پیام Slackای کار می‌کند که اجرا را شروع کرده است. اجرا را با نام‌بردن از عامل در Slack شروع کنید یا «ارسال در کانال» را انتخاب کنید.",
  "error.workflow.telegramNoMessage":
    "این خروجی روی پیام Telegramای کار می‌کند که اجرا را شروع کرده است. اجرا را با نام‌بردن از عامل در Telegram شروع کنید یا «ارسال در گفت‌وگو» را انتخاب کنید.",
  "error.workflow.emailNoMessage":
    "این خروجی به ایمیلی که اجرا را شروع کرده پاسخ می‌دهد. اجرا را از یک ایمیل جدید در این صندوق پستی شروع کنید یا ایمیل جدید را انتخاب کنید.",
  "error.workflow.emailNoRecipient": "یک نشانی در «گیرنده» اضافه کنید.",
  "error.workflow.emailNoSubject": "یک موضوع برای ایمیل اضافه کنید.",
  "error.workflow.emailMailboxGone": "صندوق پستی این خروجی حذف می‌شود. دوباره یک صندوق پستی را انتخاب کنید.",
  "error.workflow.emailOff":
    "OpenBot اکنون نمی‌تواند به صندوق پستی متصل شود. صندوق پست ایمیل را بررسی کنید، سپس دوباره امتحان کنید.",
  "error.workflow.emailRefused": "سرور پست الکترونیکی ایمیل را رد کرد. آدرس‌ها و اندازه ایمیل را بررسی کنید.",
  "error.workflow.emailUncertain":
    "ایمیل در راه متوقف شد. قابل ارسال است. قبل از اینکه دوباره امتحان کنید به پوشه Sent نگاه کنید.",
  "error.workflow.emailDisabled": "ایمیل در این سرور خاموش است. مالک یا سرپرست می‌تواند آن را در تنظیمات سرور روشن کند.",
  "error.workflow.outputConnectionOff": "اتصال پیام‌رسانی این خروجی خاموش یا حذف شده است. دوباره یک محل انتخاب کنید.",
  "error.workflow.outputNotRunning": "اتصال پیام‌رسانی اکنون اجرا نمی‌شود. پس از اجراشدنش دوباره تلاش کنید.",
  "error.workflow.outputRefused": "این محل پیام را نپذیرفت. مطمئن شوید OpenBot می‌تواند آنجا پیام بفرستد.",
  "error.workflow.outputUncertain":
    "ارسال پیام در میانهٔ راه متوقف شد؛ شاید بخشی از آن به مقصد رسیده باشد. پیش از تلاش دوباره، آنجا را بررسی کنید.",
  "error.workflow.tooLarge":
    "این گردش‌کار برای ذخیره‌کردن بیش از حد بزرگ است. چند شکل یا متن بلند را حذف و دوباره تلاش کنید.",
  "error.workflow.tooLargeToSend":
    "این گردش‌کار برای فرستادن به رایانه‌ای دیگر بیش از حد بزرگ است. آن را در رایانه‌ای که سرور را اجرا می‌کند باز کنید.",
  "error.workflow.webhookMissing": "این گام، راه‌انداز webhook نیست. گردش‌کار را ذخیره و دوباره تلاش کنید.",
  "error.workflow.githubActionMissing": "کاری را انتخاب کنید که این خروجی در GitHub انجام می‌دهد.",
  "error.workflow.githubRepositoryMissing": "برای این خروجی یک مخزن انتخاب کنید.",
  "error.workflow.githubItemMissing":
    "این خروجی issue یا pull request ندارد. اجرا را از رویداد GitHub شروع کنید یا شمارهٔ آن را در ورودی بگذارید.",
  "error.workflow.githubPullRequestOnly": "این کار فقط روی pull requestها انجام می‌شود.",
  "error.workflow.githubTextMissing": "این خروجی متنی برای فرستادن ندارد. گامی را به آن وصل کنید که متن را می‌نویسد.",
  "error.workflow.githubEventText":
    "این خروجی نمی‌تواند رویداد خام راه‌انداز را بفرستد. عاملی را میان راه‌انداز و این خروجی بگذارید.",
  "error.workflow.githubChoiceMissing": "برچسب‌ها یا فردی را برای این خروجی انتخاب کنید.",
  "error.workflow.githubChoseNothing": "مدل هیچ برچسب یا فردی از این مخزن را انتخاب نکرد.",
  "error.workflow.githubNotConnected": "GitHub را در رایانه‌ای که این گردش‌کار را اجرا می‌کند وصل کنید.",
  "error.workflow.githubNoAccess":
    "برنامهٔ GitHub مربوط به OpenBot نمی‌تواند این مخزن یا مورد را ببیند. در GitHub دسترسی لازم را به آن بدهید.",
  "error.workflow.githubNoWrite":
    "برنامهٔ GitHub مربوط به OpenBot نمی‌تواند این مخزن را تغییر دهد. در GitHub دسترسی لازم را به آن بدهید.",
  "error.workflow.githubLocked": "این گفت‌وگو در GitHub قفل شده است.",
  "error.workflow.githubRefused": "GitHub تغییر را نپذیرفت: {detail}",
  "error.workflow.githubUnreachable": "OpenBot نتوانست به GitHub دسترسی پیدا کند. گام را دوباره اجرا کنید.",
  "error.workflow.githubUncertain":
    "تغییر در میانهٔ راه متوقف شد؛ شاید در GitHub ثبت شده باشد. پیش از اجرای دوبارهٔ گام، آنجا را بررسی کنید.",
  "error.workflow.githubNoEvent": "GitHub هیچ issue یا pull requestی ندارد که این راه‌انداز برای آن شروع شود.",
  "error.workflow.sunraSignIn": "برای استفاده از مدل‌های Sunra، وارد برنامه Sunra شوید.",
  "error.workflow.sunraNoCredits":
    "حساب Sunra شما اعتبار کافی ندارد. اعتبارات را در sunra.ai/pricing اضافه کنید، سپس مرحله را دوباره اجرا کنید.",
  "error.workflow.sunraNeedsPlan":
    "این مدل سونرا به طرح سونرا نیاز دارد. طرحی را در sunra.ai/pricing دریافت کنید یا مدل دیگری را انتخاب کنید.",
  "error.workflow.sunraTeamInputs":
    "Sunra از تصاویر ورودی فقط با یک حساب شخصی استفاده می‌کند. حساب شخصی خود را در Sunra انتخاب کنید یا اتصالات تصویر را حذف کنید.",
  "error.workflow.sunraFailed": "Sunra نتوانست فایل را بسازد: {reason}",
  "error.workflow.sunraTimeout":
    "سونرا پرونده را به موقع تمام نکرد. قبل از اجرای مجدد مرحله، به پروژه OpenBot در sunra.ai نگاه کنید.",
  "error.workflow.higgsfieldSignIn": "برای استفاده از مدل‌های Higgsfield در Apps وارد Higgsfield شوید.",
  "error.workflow.higgsfieldNoCredits":
    "حساب هیگزفیلد شما اعتبار کافی ندارد. اعتبارات را در higgsfield.ai/pricing اضافه کنید، سپس مرحله را دوباره اجرا کنید.",
  "error.workflow.higgsfieldNeedsPlan":
    "این مدل هیگزفیلد به یک طرح هیگزفیلد نیاز دارد. طرحی را در higgsfield.ai/pricing دریافت کنید یا مدل دیگری را انتخاب کنید.",
  "error.workflow.higgsfieldBlocked":
    "هیگزفیلد فایل را ایجاد نکرد زیرا بررسی محتوای آن باعث توقف آن شد. درخواست یا تصاویر ورودی را تغییر دهید، سپس مرحله را دوباره اجرا کنید.",
  "error.workflow.higgsfieldFailed": "هیگزفیلد نتوانست فایل را بسازد: {reason}",
  "error.workflow.higgsfieldTimeout":
    "هیگزفیلد پرونده را به موقع تمام نکرد. قبل از اینکه مرحله را دوباره اجرا کنید، به تاریخچه خود در higgsfield.ai نگاه کنید.",
} as const satisfies PartialTranslation<typeof source>;
