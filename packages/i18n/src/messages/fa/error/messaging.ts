import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/messaging";

export const messages = {
  "error.messaging.notConnected": "این فضای کاری Slack وصل نیست.",
  "error.messaging.unsupported": "این رایانه نمی‌تواند به Slack وصل شود.",
  "error.messaging.relayUnavailable":
    "OpenBot نمی‌تواند رویدادهای Slack را در این رایانه دریافت کند. وارد شوید، برای این رایانه نامی بگذارید و دوباره تلاش کنید.",
  "error.messaging.discordNotConnected": "این سرور Discord وصل نیست.",
  "error.messaging.discordUnsupported": "این رایانه نمی‌تواند به Discord وصل شود.",
  "error.messaging.discordRelayUnavailable":
    "OpenBot نمی‌تواند رویدادهای Discord را در این رایانه دریافت کند. وارد شوید، برای این رایانه نامی بگذارید و دوباره تلاش کنید.",
  "error.messaging.discordRolesUnsupported":
    "OpenBot هنوز نمی‌تواند نقش‌های Discord را فهرست کند. بعداً دوباره تلاش کنید.",
  "error.messaging.telegramNotConnected": "این گفت‌وگوی Telegram وصل نیست.",
  "error.messaging.telegramUnsupported": "این رایانه نمی‌تواند به Telegram وصل شود.",
  "error.messaging.telegramRelayUnavailable":
    "OpenBot نمی‌تواند از این رایانه به Telegram دسترسی پیدا کند. وارد شوید، برای این رایانه نامی بگذارید و دوباره تلاش کنید.",
  "error.messaging.telegramRelayUnreachable":
    "OpenBot نمی‌تواند از این رایانه به سرویس خود متصل شود. اتصال اینترنت، VPN، پروکسی یا فایروال را بررسی کنید و دوباره امتحان کنید.",
  "error.messaging.telegramRelayCertificate":
    "OpenBot نمی‌تواند از طریق این رایانه به سرویس خود اتصال ایمن برقرار کند. نرم افزار امنیتی که ترافیک HTTPS یا تاریخ و زمان اشتباه در این رایانه را اسکن می‌کند، می‌تواند باعث این امر شود. آنها را بررسی کنید و دوباره امتحان کنید.",
  "error.messaging.telegramServiceUnavailable": "OpenBot اکنون نمی‌تواند به Telegram وصل شود. بعداً دوباره تلاش کنید.",
  "error.messaging.whatsappNotConnected": "این شمارهٔ WhatsApp وصل نیست.",
  "error.messaging.whatsappUnsupported": "این رایانه نمی‌تواند به WhatsApp وصل شود.",
  "error.messaging.whatsappTooManySenders": "یک شمارهٔ WhatsApp می‌تواند حداکثر 200 مخاطب و گروه را مجاز کند.",
  "error.messaging.whatsappNumberNotFound":
    "این شماره اکانت واتساپ ندارد. آن را با کد کشور آن، مانند +44 7700 900123 تایپ کنید.",
  "error.messaging.whatsappSenderNotFound": "این مخاطب یا گروه اکنون در لیست نیست.",
  "error.messaging.whatsappRequestEnded": "این درخواست پایان یافت. از فرد بخواهید دوباره پیام بدهد تا کد تازه‌ای بگیرد.",
  "error.messaging.whatsappAgentUnsupported": "این رایانه نمی‌تواند به عامل واتس‌اپ متصل شود.",
  "error.messaging.whatsappAgentAgentMissing": "این عامل در حال حاضر وجود ندارد. عامل دیگری انتخاب کنید",
  "error.messaging.whatsappAgentTokenRefused":
    "WhatsApp این کلید API را نپذیرفت. کلید را دوباره از WhatsApp → Settings → Agents کپی کنید یا یک کلید جدید بسازید.",
  "error.messaging.whatsappAgentUnreachable":
    "OpenBot اکنون نمی‌تواند به واتس اپ دسترسی پیدا کند. اتصال اینترنت را بررسی کنید و دوباره امتحان کنید.",
  "error.messaging.whatsappAgentLimit":
    "واتس اپ به حداکثر 5 عامل اجازه می‌دهد. یکی را در اینجا قطع کنید، سپس کلید جدید را وصل کنید.",
  "error.messaging.memoryLimit": "فضای کاری متصل می‌تواند حداکثر {limit} حافظه داشته باشد. ابتدا یکی را حذف کنید.",
} as const satisfies PartialTranslation<typeof source>;
