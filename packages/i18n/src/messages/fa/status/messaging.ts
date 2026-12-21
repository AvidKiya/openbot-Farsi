import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/messaging";

export const messages = {
  "status.messaging.working": "در حال انجام…",
  "status.messaging.queued": "در انتظار تکمیل درخواست قبلی پاسخ اینجا می‌آید.",
  "status.messaging.busy": "درخواست‌های زیادی در انتظارند. بعداً دوباره تلاش کنید.",
  "status.messaging.requestRefused":
    "پیامی از {name} به عامل نرسید زیرا درخواست‌های زیادی در انتظار بود. وقتی عامل آزاد شد دوباره ارسال کنید.",
  "status.messaging.failed": "OpenBot نتوانست این درخواست را کامل کند. جزئیات در میزبان OpenBot موجود است.",
  "status.messaging.stalled":
    "عامل برای مدت طولانی هیچ پیشرفتی نشان نداد، بنابراین OpenBot به این درخواست پایان داد. دوباره پیام را ارسال کنید.",
  "status.messaging.noAnswer": "OpenBot کار را تمام کرد، اما پاسخی ننوشت.",
  "status.messaging.noAgent": "هنوز هیچ عاملی نمی‌تواند اینجا پاسخ دهد. Slack Orchestrator را در OpenBot اضافه کنید.",
  "status.messaging.delegated": "هم‌تیمی‌ای در حال انجام آن است. پاسخ همین‌جا می‌آید.",
  "status.messaging.delegatedBehindOtherWork":
    "یک هم تیمی پس از اتمام کار فعلی خود، آن را شروع می‌کند. پاسخ اینجا می‌آید.",
  "status.messaging.delegatedTo": "هم تیمی {agent} روی آن کار می‌کند. پاسخ اینجا می‌آید.",
  "status.messaging.delegatedToBusy": "هم تیمی {agent} پس از اتمام کار فعلی خود، آن را شروع می‌کند. پاسخ اینجا می‌آید.",
  "status.messaging.stopped": "متوقف شد.",
  "status.messaging.stop": "توقف",
  "status.messaging.approvalTitle": "OpenBot برای ادامه تأیید می‌خواهد.",
  "status.messaging.approvalTitleTeammate": "هم تیمی {agent} برای ادامه تأیید درخواست می‌کند.",
  "status.messaging.approvalCommand": "اجرای فرمان",
  "status.messaging.approvalFileChange": "تغییر فایل‌ها",
  "status.messaging.approvalPermissions": "گرفتن مجوزهای بیشتر",
  "status.messaging.approve": "تأیید",
  "status.messaging.deny": "رد",
  "status.messaging.approvedBy": "{user} تأیید کرد.",
  "status.messaging.deniedBy": "{user} رد کرد.",
  "status.messaging.answeredOnHost": "پاسخ در میزبان OpenBot داده شد.",
  "status.messaging.requestInactive": "این درخواست دیگر فعال نیست.",
  "status.messaging.onlyRequester": "فقط {user} می‌تواند این کار را انجام دهد. میزبان OpenBot هم می‌تواند پاسخ دهد.",
  "status.messaging.hostOnly": "فقط میزبان OpenBot می‌تواند به این درخواست پاسخ دهد.",
  "status.messaging.filesSkipped": "بعضی فایل‌ها فرستاده نشدند: {names}.",
  "status.messaging.orchestratorName": "هماهنگ‌کنندهٔ Slack",
  "status.messaging.orchestratorTitle": "در Slack پاسخ می‌دهد و از تیم کمک می‌گیرد",
  "status.messaging.discordNoAgent":
    "هنوز هیچ عاملی نمی‌تواند اینجا پاسخ دهد. Discord Orchestrator را در OpenBot اضافه کنید.",
  "status.messaging.discordOrchestratorName": "هماهنگ‌کنندهٔ Discord",
  "status.messaging.discordOrchestratorTitle": "در Discord پاسخ می‌دهد و از تیم کمک می‌گیرد",
  "status.messaging.integrationsSection": "یکپارچه‌سازی‌ها",
  "status.messaging.signInReceived": "OpenBot نصب Slack را دریافت کرد. می‌توانید این زبانه را ببندید.",
  "status.messaging.signInUnknown": "OpenBot این نصب Slack را شروع نکرده است. آن را دوباره از OpenBot شروع کنید.",
  "status.messaging.telegramNoAgent":
    "هنوز هیچ عاملی نمی‌تواند در اینجا پاسخ دهد. در OpenBot، بازارچه > Apps > Telegram را باز کرده و روی Add agent کلیک کنید.",
  "status.messaging.telegramLinked":
    "OpenBot به این گفت‌وگو وصل شد. برای درخواست از عامل‌ها، {bot} را نام ببرید یا به پیام OpenBot پاسخ دهید.",
  "status.messaging.telegramNotLinked":
    "OpenBot به این گفت‌وگو متصل نیست. برای اتصال آن، برنامه OpenBot را باز کنید، به بازارچه → Apps → Telegram بروید و Add to a group یا Open a direct chat را انتخاب کنید.",
  "status.messaging.telegramLinkTaken":
    "یک حساب OpenBot دیگر به این گفت‌وگو متصل است. برای اتصال آن به OpenBot خود، ابتدا آن را در حساب دیگر قطع کنید: بازارچه → Apps → Telegram → Disconnect.",
  "status.messaging.telegramLinkLimit":
    "این سرور OpenBot دارای حداکثر تعداد گفت‌وگو تلگرام است. برای اتصال این گفت‌وگو، یک گفت‌وگو دیگر را در OpenBot قطع کنید: بازارچه → Apps → Telegram.",
  "status.messaging.telegramLinkExpired":
    "این پیوند منقضی شده یا قبلاً استفاده شده است. در OpenBot به بازارچه → Apps → Telegram رفته و Open a direct chat یا Add to a group را دوباره انتخاب کنید.",
  "status.messaging.telegramLinkFailed":
    "OpenBot نتوانست این گفت‌وگو را متصل کند. چند دقیقه صبر کنید. سپس در OpenBot به بازارچه → Apps → Telegram رفته و Add to a group یا Open a direct chat را دوباره انتخاب کنید.",
  "status.messaging.telegramLinkRefusedGroup":
    "OpenBot نتوانست این گروه را متصل کند. دلایل احتمالی: پیوند منقضی شده است، سرور OpenBot دارای حداکثر تعداد گفت‌وگو است، یا یک حساب OpenBot متفاوت به این گروه متصل است. در OpenBot به بازارچه → Apps → Telegram رفته و دوباره Add to a group را انتخاب کنید.",
  "status.messaging.telegramOrchestratorName": "هماهنگ‌کنندهٔ Telegram",
  "status.messaging.telegramOrchestratorTitle": "در Telegram پاسخ می‌دهد و از تیم کمک می‌گیرد",
  "status.messaging.whatsappGroupFailed": "من نتوانستم درخواست شما را تکمیل کنم.",
  "status.messaging.whatsappNoAgent":
    "هنوز هیچ عاملی نمی‌تواند اینجا پاسخ دهد. WhatsApp Orchestrator را در OpenBot اضافه کنید.",
  "status.messaging.whatsappApprovalMenu": "برای تأیید 1 یا برای رد 2 را پاسخ دهید.",
  "status.messaging.whatsappStopMenu": "برای توقف، stop را پاسخ دهید.",
  "status.messaging.whatsappPairingCode":
    "این شماره فقط به افرادی پاسخ می‌دهد که صاحبش اجازه داده است. این کد را به صاحب شماره بدهید: {code}",
  "status.messaging.whatsappPairingApproved": "حالا می‌توانید برای این شماره درخواست بفرستید.",
  "status.messaging.whatsappOwnChat": "پیام به خودم",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *OpenBot وصل شد*\n\nبرای درخواست از عامل‌ها، اینجا بنویسید. WhatsApp Orchestrator پاسخ می‌دهد یا کار را به عامل مناسب می‌سپارد.\n\nبرای توقف درخواست، *stop* را بفرستید.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *OpenBot وصل شد*\n\nافرادی که در OpenBot اجازه می‌دهید حالا می‌توانند به این شماره پیام بدهند. فرد تازه یک کد می‌گیرد: آن را در OpenBot، بخش Requests، تأیید کنید.\n\nبرای توقف درخواست، *stop* را بفرستید.",
  "status.messaging.whatsappOtherOpenBot":
    "OpenBot دیگری به این شماره واتساپ پیوند داده شده است، بنابراین می‌توانید دو پاسخ دریافت کنید. برای رفع این مشکل، دستگاه‌های لینک شده را در واتس اپ در گوشی خود باز کنید و از OpenBot که استفاده نمی‌کنید خارج شوید.",
  "status.messaging.whatsappPaused":
    "OpenBot به مدت 10 دقیقه در اینجا پاسخ نداد: پیام‌های زیادی در مدت کوتاهی ارسال شد. اگر OpenBot دیگری به این شماره پیوند داده شده است، دستگاه‌های Linked را در WhatsApp در تلفن خود باز کنید و از OpenBot که استفاده نمی‌کنید خارج شوید.",
  "status.messaging.whatsappNotDelivered": "واتس اپ این پاسخ را نپذیرفت، بنابراین شخص آن را دریافت نکرد.",
  "status.messaging.whatsappPartlyDelivered":
    "واتس اپ همه این پاسخ‌ها را نپذیرفت، بنابراین فرد تنها بخشی از آن را دریافت کرد.",
  "status.messaging.whatsappOrchestratorName": "هماهنگ‌کنندهٔ WhatsApp",
  "status.messaging.whatsappOrchestratorTitle": "در WhatsApp پاسخ می‌دهد و از تیم کمک می‌گیرد",
} as const satisfies PartialTranslation<typeof source>;
