import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/mcp";

export const messages = {
  "error.mcp.managementFailed":
    "OpenBot نمی‌تواند دسترسی MCP را به‌روز کند. نام اتصال، مجوزها و محدودیت‌ها را بررسی کنید، سپس دوباره امتحان کنید.",
  "error.mcp.linkUnavailable":
    "این سرور نمی‌تواند با سرورهای دیگر پیوند برقرار کند. ابتدا آن را در حساب خود منتشر کنید.",
  "error.mcp.redirectByName": "این نشانی با نام میزبان در دسترس نیست.",
  "error.mcp.redirectNotSignIn": "این نشانی بخشی از فرایند ورود نیست.",
  "error.mcp.redirectRefused": "ورود رد شد. به OpenBot برگردید و دوباره تلاش کنید.",
  "error.mcp.redirectNoSignIn":
    "این ورود به سیستم دیگر فعال نیست. به OpenBot برگردید و دوباره ورود به سیستم را شروع کنید.",
  "error.mcp.redirectNotWaiting":
    "OpenBot در این رایانه منتظر این ورود نیست. اگر آن را در برنامه وب OpenBot، در برنامه تلفن یا رایانه دیگری راه اندازی کرده‌اید، آدرس کامل این صفحه را از نوار آدرس کپی کنید و آن را در پنجره ورود به سیستم در آنجا قرار دهید. اگر آن را روی این رایانه راه‌اندازی کرده‌اید، به OpenBot برگردید و دوباره ورود به سیستم را شروع کنید.",
  "error.mcp.redirectSignedIn": "ورود OpenBot انجام شد. می‌توانید این پنجره را ببندید.",
  "error.mcp.redirectNotSaved": "ورود به سیستم تمام نشد. برای دیدن دلیل آن به OpenBot برگردید.",
  "error.mcp.signInFileUnreadable": "فایل ورود MCP خواندنی نیست.",
  "error.mcp.signInFileTooLarge": "فایل ورود MCP بیش از حد بزرگ است.",
  "error.mcp.unsupported": "این سرور از سرورهای MCP پشتیبانی نمی‌کند.",
  "error.mcp.signInOnHost": "ورود به سرور MCP فقط از OpenBot در رایانهٔ میزبان امکان‌پذیر است.",
  "error.mcp.signInPageOnServer": "این صفحه ورود فقط در سرور باز می‌شود. از مالک یا سرپرست سرور بخواهید وارد سیستم شود.",
  "error.mcp.signInPageOnServerSwitch":
    "این صفحه ورود فقط در سرور باز می‌شود. به این سرور بروید، سپس دوباره ورود به سیستم را انتخاب کنید.",
  "error.mcp.signInAppUnsupported": "این سرور از برنامه‌های ورود پشتیبانی نمی‌کند. OpenBot را در میزبان به‌روز کنید.",
  "error.mcp.redirectRelayed": "OpenBot فرایند ورود را به سرور فرستاد. می‌توانید این پنجره را ببندید.",
  "error.mcp.relayEnded": "این فرایند ورود پایان یافت. آن را دوباره شروع کنید.",
  "error.mcp.signInLinkNotReady": "صفحه ورود به سیستم هنوز باز نشده است. یک لحظه دیگر دوباره امتحان کنید.",
  "error.mcp.relayNoState":
    "صفحهٔ ورود سرور از نشانی بازگشت محافظت نمی‌کند؛ بنابراین OpenBot آن را در این رایانه باز نمی‌کند.",
  "error.mcp.relayAddressInvalid": "این نشانی، نشانی پایانی این فرایند ورود نیست. نشانی کامل را از مرورگر کپی کنید.",
} as const satisfies PartialTranslation<typeof source>;
