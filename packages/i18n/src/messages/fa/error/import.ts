import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/import";

export const messages = {
  "error.import.manifestNotJson": "{manifest} JSON معتبر نیست.",
  "error.import.notAgentExport": "{manifest} خروجی‌گیری عامل از OpenBot نیست.",
  "error.import.newerExportSkill":
    "این خروجی را نسخهٔ جدیدتری از مهارت خروجی‌گیری ساخته است. OpenBot را به‌روز کنید و دوباره تلاش کنید.",
  "error.import.noAgents": "خروجی‌گیری عاملی ندارد.",
  "error.import.tooManyAgents": "خروجی‌گیری بیش از {limit} عامل دارد.",
  "error.import.tooManyChannels": "خروجی‌گیری بیش از {limit} کانال دارد.",
  "error.import.channelSkipped": "{name}: کانال نادیده گرفته شد، چون هیچ‌یک از عامل‌هایش در خروجی‌گیری نیستند.",
  "error.import.membersLeftOut": "{name}: اعضایی که در این خروجی‌گیری عامل نیستند، کنار گذاشته می‌شوند.",
  "error.import.leadNotMember": "{name}: سرگروه عضو نیست؛ بنابراین کانال سرگروهی ندارد.",
  "error.import.routineLimit": "{name}: فقط {limit} روتین نخست وارد می‌شوند.",
  "error.import.routineInvalid": "{name}: روتین «{routine}» نادیده گرفته شد، چون نام، متن یا زمان‌بندی آن معتبر نیست.",
  "error.import.memoriesSkipped": "{name}: {skipped} حافظه نادیده گرفته شد، چون خالی یا بلندتر از {limit} نویسه بودند.",
  "error.import.memoryLimit": "{name}: فقط {limit} حافظهٔ نخست وارد می‌شوند.",
  "error.import.manifestMissing": "خروجی‌گیری باید {manifest} را داشته باشد.",
  "error.import.skillFolderMissing": "{name}: پوشهٔ مهارت {skill} فایل SKILL.md ندارد.",
  "error.import.avatarSkipped":
    "{name}: تصویر نادیده گرفته شد، چون PNG، JPEG یا WebP نیست یا حجمش کمتر از 512 KB نیست.",
  "error.import.exportClosed": "خروجی‌گیری دیگر باز نیست. دوباره آن را انتخاب کنید.",
  "error.import.agentNotInExport": "این انتخاب به عاملی اشاره می‌کند که در خروجی‌گیری نیست.",
  "error.import.channelNotInExport": "این انتخاب به کانالی اشاره می‌کند که در خروجی‌گیری نیست.",
  "error.import.serverAgentLimit": "یک سرور می‌تواند حداکثر {limit} عامل داشته باشد.",
  "error.import.exportChanged": "پس از بررسی، خروجی‌گیری تغییر کرد. دوباره آن را انتخاب کنید.",
  "error.import.noMembersImported": "هیچ‌یک از عامل‌های آن وارد نشدند.",
  "error.import.leadNotImported": "{name}: سرگروه آن وارد نشد؛ بنابراین سرگروهی ندارد.",
  "error.import.routineSkipped": "{name}: روتین «{routine}» نادیده گرفته شد. {reason}",
  "error.import.fileRenamed": "{name}: فایل {file} از قبل وجود دارد؛ بنابراین این نسخه با نام {saved} ذخیره می‌شود.",
  "error.import.fileSkipped": "{name}: فایل {file} نادیده گرفته شد. {reason}",
  "error.import.chooseZip": "یک فایل .zip انتخاب کنید.",
  "error.import.unsafeFile": "خروجی‌گیری این فایل ناامن را دارد: {name}",
  "error.import.tooManyFiles": "صادرات باید {limit} فایل یا کمتر داشته باشد.",
  "error.import.diskSpace":
    "{name}: فایل‌های آن به {size} گیگابایت فضای دیسک آزاد نیاز دارند و {free} گیگابایت رایگان است. فضا را آزاد کنید، سپس عامل را دوباره وارد کنید.",
  "error.import.remoteExpandedTooLarge": "حجم بازشدهٔ خروجی‌گیری باید کمتر از 500 MB و شامل حداکثر {limit} فایل باشد.",
  "error.import.zipInvalid":
    "فایل انتخاب‌شده .zip معتبری نیست. اگر Grok Bot هنوز در حال ذخیرهٔ آن است، صبر کنید و دوباره فایل را انتخاب کنید.",
  "error.import.entryDamaged": "فایل در صادرات آسیب دیده است.",
  "error.import.foldersSkipped":
    "{number} فایل در پوشه‌های .git و node_modules حذف می‌شوند. یک ابزار می‌تواند آنها را دوباره بسازد.",
  "error.import.empty": "خروجی‌گیری خالی است.",
  "error.import.remoteZipTooLarge":
    "برای واردکردن به سروری که به آن وصل شده‌اید، خروجی باید فایل .zipای با حجم کمتر از 100 MB باشد.",
  "error.import.hostBusy": "سرور در حال خواندن خروجی‌گیری‌های دیگر است. چند دقیقهٔ دیگر دوباره تلاش کنید.",
  "error.import.uploadDiskSpace":
    "صادرات به {size} گیگابایت فضای دیسک رایگان روی سرور نیاز دارد و {free} گیگابایت رایگان است. فضای سرور را آزاد کنید، سپس صادرات را دوباره انتخاب کنید.",
  "error.import.remoteZipTooLargeOldHost":
    "این سرور صادرات تا 100 مگابایت را می‌پذیرد. OpenBot را در سرور به‌روزرسانی کنید تا صادرات بزرگ‌تری وارد کنید.",
  "error.import.skillKept":
    "{name}: سرور از قبل مهارت «{skill}» را دارد؛ بنابراین عامل از همان مهارت استفاده می‌کند. از مدیر بخواهید آن را به‌روز کند.",
  "error.import.skillRenamed":
    '{name}: نام مهارت "{skill}" بسیار شبیه به نام یک مهارت دیگر است، بنابراین به عنوان "{renamed}" ذخیره می‌شود.',
  "error.import.hermesNoProfiles":
    "این پوشه نمایهٔ Hermes ندارد. پوشهٔ Hermes را انتخاب کنید که config.yaml یا SOUL.md دارد.",
  "error.import.hermesClosed": "نمایه‌های Hermes دیگر باز نیستند. دوباره آن‌ها را بخوانید.",
  "error.import.hermesProfileMissing": "این انتخاب به نمایهٔ Hermes اشاره می‌کند که خوانده نشده است.",
  "error.import.hermesSoulLong":
    "{name}: فایل SOUL.md بیش از {limit} نویسه است؛ بنابراین دستورالعمل‌ها از ابتدای آن نگه داشته می‌شوند. فایل کامل در imported/hermes/SOUL.md است.",
  "error.import.hermesSkillSkipped": "{name}: مهارت «{skill}» نادیده گرفته شد. {reason}",
  "error.import.hermesSkillCodeAdded":
    "پس از خواندن نمایه‌ها، کدی به آن افزوده شده است. برای مجازکردنش، دوباره آن‌ها را بخوانید.",
  "error.import.hermesLinkNotSaved":
    "{name}: OpenBot نتوانست ثبت کند که این عامل از این نمایه آمده است؛ بنابراین در ورود بعدی آن را عامل تازه‌ای می‌سازد.",
  "error.import.transferRemoteTooLarge":
    "حجم فایل انتقال برای سروری که به آن وصل شده‌اید باید کمتر از 100 MB باشد. فایل‌های فضای کاری را خاموش کنید یا عامل‌های کمتری خروجی بگیرید.",
  "error.import.transferNotFile": "این فایل، فایل انتقال OpenBot نیست.",
  "error.import.transferNewer":
    "این فایل را نسخهٔ جدیدتری از OpenBot ساخته است. OpenBot را به‌روز کنید و دوباره تلاش کنید.",
  "error.import.transferEmpty": "فایل هیچ عامل یا تنظیماتی ندارد.",
  "error.import.transferTooLarge":
    "حجم فایل انتقال باید کمتر از 2 GB و شامل حداکثر 50,000 فایل باشد. فایل‌های فضای کاری را خاموش کنید یا عامل‌های کمتری خروجی بگیرید.",
  "error.import.transferOverLimit":
    "یک فایل انتقال باید کمتر از 64 گیگابایت و 500000 فایل باشد. فایل‌های فضای کاری را خاموش کنید یا عامل کمتری صادر کنید.",
  "error.import.transferHostUpdate":
    "این سرور فایل‌های زیر 2 گیگابایت و 50000 فایل را انتقال می‌دهد. سرور را برای ارسال فایل بزرگتر به‌روز کنید.",
  "error.import.transferAgentInvalid": "عامل {number} در فایل معتبر نیست؛ بنابراین نادیده گرفته می‌شود.",
  "error.import.transferSettingsInvalid": "تنظیمات برنامه در فایل معتبر نیستند؛ بنابراین وارد نمی‌شوند.",
  "error.import.transferModelMissing":
    "{name}: مدل «{model}» هنوز اینجا در دسترس نیست؛ بنابراین عامل از مدل پیش‌فرض استفاده می‌کند. وقتی ارائه‌دهندهٔ آن آماده شد، مدل را دوباره انتخاب کنید.",
  "error.import.transferAgentSettingSkipped": "{name}: تنظیم عامل اعمال نمی‌شود. {reason}",
  "error.import.transferChannelInstructionsCut":
    "{name}: فقط اولین {limit} نویسه دستورالعمل‌های کانال در فایل موجود است، زیرا یک کانال جدید می‌تواند {limit} را داشته باشد.",
  "error.import.transferSettingSkipped": "{name} وارد نمی‌شود. {reason}",
  "error.import.transferRunsSkipped": '{name}: سابقه اجرای روتین "{routine}" وارد نشده است.',
  "error.import.transferSharedSkillsSkipped": "مهارت‌های مشترک خوانده نمی‌شوند، بنابراین در فایل نیستند.",
  "error.import.transferSharedSkillsNotAdded":
    "مهارت‌های به اشتراک گذاشته شده در فایل را نمی‌توان به این سرور اضافه کرد.",
  "error.import.transferMemberPreferencesSkipped": {
    one: "انتخاب‌های {count} عضو ذخیره نشدند.",
    other: "انتخاب‌های {count} اعضا نمی‌توانند ذخیره شوند.",
  },
  "error.import.transferSharedSkillExists":
    "یک مهارت مشترک با این نام و فایل‌های دیگر در حال حاضر در این سرور وجود دارد.",
  "error.import.transferServerPreferencesSkipped": {
    one: "{count} ترجیح سرور در فایل اینجا معتبر نیست، بنابراین وارد نمی‌شود.",
    other: "{count} تنظیمات برگزیده سرور در فایل در اینجا معتبر نیستند، بنابراین وارد نمی‌شوند.",
  },
  "error.import.transferRoutineFlowSkipped": "در فرایند ورود، یک جریان روتین کنار گذاشته شد. {reason}",
  "error.import.transferCustomAgentCommand":
    "{name}: عامل‌های سفارشی وارد نمی‌شوند، چون فرمانی را اجرا می‌کنند. فرمان «{command}» را بررسی و سپس عامل را دوباره از تنظیمات اضافه کنید.",
  "error.import.transferSkillLimit":
    "{name}: از {total} مهارت آن، فقط {limit} مهارت نخست در فایل هستند، چون هر عامل می‌تواند {limit} مهارت داشته باشد.",
  "error.import.transferFilesGone": "هنگام خروجی‌گیری، {number} فایل حذف شدند؛ بنابراین در فایل نیستند.",
  "error.import.transferProviderKey": "{name}: کلید API آن را دوباره از تنظیمات وارد کنید.",
  "error.import.transferAgentEnv": "{name}: مقدارهای {names} را دوباره از تنظیمات وارد کنید.",
  "error.import.transferMcpValues":
    "{name}: سرور MCP خاموش است. دستور آن را بررسی کنید، مقادیر و آدرس کامل آن را دوباره وارد کنید و آن را در بازارچه، Apps روشن کنید.",
  "error.import.transferMcpSignIn":
    "{name}: برنامه اضافه شده خاموش است. دوباره آن را وصل کنید و آن را در بازارچه، Apps روشن کنید.",
  "error.import.transferValuesCleared":
    "{name}: مقدارهایی که ممکن است محرمانه باشند از آرگومان‌ها یا نشانی آن پاک شدند. آن‌ها را دوباره از تنظیمات وارد کنید.",
  "error.import.transferSharedKept":
    "{number} فایل در پوشهٔ Shared از قبل اینجا هستند؛ بنابراین بدون تغییر نگه داشته می‌شوند.",
  "error.import.transferPartSkipped":
    "برخی از قسمت‌های فایل نمی‌تواند وارد شود. سایر قسمت‌ها در این سرور هستند، بنابراین فایل را دوباره وارد نکنید.",
  "error.import.transferChannelInvalid": "کانال {number} در فایل نامعتبر است، بنابراین از آن صرفنظر می‌شود.",
  "error.import.transferChannelLimit": "فقط اولین کانال {limit} در فایل موجود است.",
  "error.import.transferWorkflowInvalid": "یک گردش کار در فایل نامعتبر است، بنابراین از آن صرفنظر می‌شود.",
  "error.import.transferRoutineWebhook":
    '{name}: روتین "{routine}" یک آدرس وب هوک جدید دارد. آن را باز کنید، یک راز جدید ایجاد کنید و هر دو را به فرستنده بدهید.',
  "error.import.transferWorkflowWebhook":
    "{name}: گردش کار به یک آدرس وب هوک جدید نیاز دارد. آن را باز کنید و دوباره آدرس را بسازید و به فرستنده بدهید.",
  "error.import.transferWorkflowConnection":
    "{name}: پس از اتصال آن به اینجا، دوباره اتصال Slack، Discord یا Telegram را انتخاب کنید.",
  "error.import.transferWorkflowNewer":
    "{name}: برخی از مراحل نیاز به نسخه جدیدتر OpenBot دارند. آنها به عنوان یادداشت‌های قفل شده نگهداری می‌شوند.",
  "error.import.transferWorkflowNewerSettings":
    "{name}: برخی تنظیمات به نسخه جدیدتر OpenBot نیاز دارند. گردش کار را باز کنید و مراحل آن را بررسی کنید.",
  "error.import.transferWorkflowPaused":
    "گردش کار وارد شده متوقف شده است. هر گردش کار را بررسی کنید، سپس آن را از سر بگیرید.",
  "error.import.transferHistorySkipped": "{name}: سابقه گفت‌وگو در فایل نامعتبر است، بنابراین وارد نمی‌شود.",
  "error.import.transferChatsSkipped": {
    one: "{name}: {count} گفت‌وگو وارد نمی‌شود.",
    other: "{name}: {count} گفت‌وگو وارد نشده است.",
  },
  "error.import.transferLocalScripts":
    "{name}: «اسکریپت‌های محلی» برای این عامل روشن بود. اگر به فایل اعتماد دارید، آن را دوباره در تنظیماتش روشن کنید.",
  "error.import.transferAgentNewChats":
    "{name}: «عامل گفت‌وگوهای تازه شروع کند» برای این عامل روشن بود. اگر به فایل اعتماد دارید، آن را دوباره در تنظیماتش روشن کنید.",
  "error.import.transferAlwaysAllow":
    "{name}: شما همیشه به این عامل در رایانه دیگر اجازه می‌دهید. در اینجا ابتدا درخواست می‌کند تا زمانی که دوباره اجازه دهید.",
  "error.import.transferFolders":
    "{name}: از پوشه‌های {number} خارج از فضای کاری خود استفاده می‌کرد. آنها را دوباره در تنظیمات آن در پوشه‌ها اضافه کنید.",
  "error.import.transferPartsClosed": "انتقال با سرور متوقف شد. دوباره امتحان کنید.",
  "error.import.transferPartInvalid": "بخشی از فایل انتقال به درستی وارد نشده است. دوباره امتحان کنید.",
  "error.import.transferStepFailed": "این سرور آن را ذخیره نکرد.",
  "error.import.transferNoSpace": "فضای دیسک آزاد کافی برای این فایل انتقالی روی سرور وجود ندارد.",
} as const satisfies PartialTranslation<typeof source>;
