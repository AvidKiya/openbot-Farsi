import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/connector";

export const messages = {
  "error.connector.githubUnavailable": "این نسخهٔ OpenBot برنامهٔ GitHub ندارد.",
  "error.connector.githubDenied": "ورود GitHub رد شد.",
  "error.connector.githubCodeExpired": "کد GitHub منقضی شد. دوباره به GitHub وصل شوید.",
  "error.connector.githubDeviceFlowDisabled": "برنامهٔ GitHub اجازهٔ ورود با دستگاه را نمی‌دهد.",
  "error.connector.githubClientUnknown": "GitHub شناسهٔ کارخواه این برنامهٔ GitHub را نمی‌شناسد.",
  "error.connector.githubUnexpected": "GitHub پاسخ پیش‌بینی‌نشده‌ای فرستاد: {detail}",
  "error.connector.githubUnreachable": "OpenBot نمی‌تواند به GitHub دسترسی پیدا کند: {detail}",
  "error.connector.githubOffline":
    "OpenBot نمی‌تواند به GitHub دسترسی پیدا کند. اتصال اینترنت و تنظیمات DNS رایانه یا سروری که OpenBot را اجرا می‌کند بررسی کنید، سپس دوباره امتحان کنید.",
  "error.connector.githubExpired": "اتصال GitHub منقضی شد. دوباره به GitHub وصل شوید.",
  "error.connector.githubTooManyAccounts":
    "OpenBot می‌تواند حداکثر {limit} حساب GitHub را متصل کند. ابتدا یک حساب کاربری را حذف کنید.",
  "error.connector.githubFileUnreadable": "فایل اتصال GitHub خواندنی نیست.",
  "error.connector.githubFileTooLarge": "فایل اتصال GitHub بیش از حد بزرگ است.",
  "error.connector.linkDenied": "ورود Link رد شد.",
  "error.connector.linkCodeExpired": "ورود Link منقضی شد. دوباره به Link وصل شوید.",
  "error.connector.linkUnexpected": "Link پاسخ پیش‌بینی‌نشده‌ای فرستاد: {detail}",
  "error.connector.linkUnreachable": "OpenBot نمی‌تواند به Link دسترسی پیدا کند: {detail}",
  "error.connector.linkExpired": "اتصال Link منقضی شد. دوباره به Link وصل شوید.",
  "error.connector.linkNotConnected": "Link وصل نیست. آن را از تنظیمات سرور > خزانه > کارت‌ها وصل کنید.",
  "error.connector.linkNoCard": "حساب Link کارتی ندارد. در Link کارتی اضافه کنید.",
  "error.connector.linkFileUnreadable": "فایل اتصال Link خواندنی نیست.",
  "error.connector.linkFileTooLarge": "فایل اتصال Link بیش از حد بزرگ است.",
  "error.connector.nearSignIn": "برای استفاده از کیف پول رمزنگاری شده، وارد OpenBot شوید.",
  "error.connector.nearServiceUnavailable": "سرویس کیف پول کریپتو در دسترس نیست. بعداً دوباره امتحان کنید.",
  "error.connector.nearWalletNotFound": "این کیف پول متعلق به این حساب یا سرور OpenBot نیست.",
  "error.connector.nearWalletLimit": "امروزه کیف پول‌های جدید بسیار زیاد است. فردا دوباره امتحان کنید",
  "error.connector.nearProviderBusy": "NEAR Intents در حال حاضر پاسخ نمی‌دهد. چند دقیقه دیگر دوباره امتحان کنید.",
  "error.connector.nearNoWallet":
    "هیچ کیف پول رمزنگاری تنظیم نشده است. آن را در تنظیمات سرور > خزانه > Crypto تنظیم کنید.",
  "error.connector.nearWalletExists": "یک کیف پول ارز دیجیتال از قبل راه اندازی شده است.",
  "error.connector.nearFrozen":
    "پرداخت‌ها از کیف پول کریپتو متوقف شده است. آنها را در تنظیمات سرور > خزانه > Crypto از سر بگیرید.",
  "error.connector.nearAgentNotAllowed":
    "این عامل نمی‌تواند از کیف پول کریپتو پرداخت کند. آن را در تنظیمات سرور > خزانه > Crypto روشن کنید.",
  "error.connector.nearGrantExpired":
    "OpenBot هیچ کمک هزینه ای برای کیف پول کریپتو ندارد. آن را در تنظیمات سرور > خزانه > Crypto تمدید کنید.",
  "error.connector.nearUnknownAsset": "کیف پول رمزنگاری دارایی {asset} ندارد.",
  "error.connector.nearAmountInvalid": "{amount} مقدار معتبری از {asset} نیست.",
  "error.connector.nearRecipientInvalid": "{recipient} یک حساب NEAR یا یک آدرس زنجیره ای نیست.",
  "error.connector.nearRefused": "API NEAR Intents Agent این درخواست را رد کرد: {detail}",
  "error.connector.nearUnexpected": "API NEAR Intents Agent یک پاسخ غیرمنتظره ارسال کرد: {detail}",
  "error.connector.nearUnreachable": "OpenBot نمی‌تواند به API NEAR Intents Agent دسترسی پیدا کند: {detail}",
  "error.connector.nearFileUnreadable": "فایل کیف پول کریپتو قابل خواندن نیست.",
  "error.connector.nearFileTooLarge": "فایل کیف پول کریپتو خیلی بزرگ است.",
  "error.connector.nearSigningCanceled": "امضا لغو شد.",
  "error.connector.nearSigningExpired": "امضا به موقع نرسید. دوباره امتحان کنید.",
  "error.connector.nearSigningInvalid": "امضای مرورگر معتبر نیست.",
  "error.connector.nearSigningBusy": "امضای دیگری در مرورگر منتظر می‌ماند. ابتدا آن را تمام کنید یا لغو کنید.",
  "error.connector.nearPolicyCooldown": "می‌توانید دوباره قوانین کیف پول را در {time} تغییر دهید.",
  "error.connector.nearPolicyPending": "تغییر سیاست به پایان نرسید. چند دقیقه دیگر دوباره امتحان کنید.",
  "error.connector.nearDeclined": "مالک پرداخت را رد کرد.",
  "error.connector.nearUncertain":
    "OpenBot نمی‌داند که آیا پرداخت ارسال شده است یا خیر. دوباره پرداخت نکنید. مالک می‌تواند سابقه کیف پول را بررسی کند.",
  "error.connector.nearPaymentFailed": "پرداخت ناموفق بود: {detail}",
  "error.connector.nearPaymentUnknown": "این پرداخت دیگر منتظر پاسخ نیست.",
  "error.connector.nearRuleFull": "یک قانون پرداخت می‌تواند حداکثر {limit} گیرنده داشته باشد.",
  "error.connector.nearRulesFull": "کیف پول می‌تواند حداکثر {limit} قوانین پرداخت داشته باشد.",
  "error.connector.onePasswordCliMissing":
    "OpenBot نمی‌تواند CLI 1Password را پیدا کند. آن را نصب و یکپارچه‌سازی‌اش را در برنامهٔ 1Password روشن کنید، یا از نشانهٔ حساب سرویس استفاده کنید.",
  "error.connector.onePasswordCliInstallFailed":
    "نصب CLI 1Password از سوی OpenBot ناموفق بود. اتصال اینترنت را بررسی و دوباره تلاش کنید.",
  "error.connector.onePasswordCliSignedOut":
    "CLI 1Password وارد نشده است. یکپارچه‌سازی‌اش را در برنامهٔ 1Password روشن کنید و دوباره وصل شوید.",
  "error.connector.onePasswordAppUnreachable":
    "OpenBot نمی‌تواند به برنامه 1Password دسترسی پیدا کند. 1Password را باز کرده و قفل آن را باز کنید. در تنظیمات > Developer، مطمئن شوید که «Integrate with 1Password CLI» روشن است. سپس دوباره امتحان کنید.",
  "error.connector.onePasswordCliFailed": "CLI 1Password با خطا روبه‌رو شد: {detail}",
  "error.connector.onePasswordCliForbidden":
    "حساب 1Password شما به شما اجازه نمی‌دهد که صندوق مشترک یا حساب سرویس ایجاد کنید. این مجوز را از مالک یا سرپرست حساب بخواهید، یا از آنها توکن حساب سرویس بخواهید و روی «استفاده از نشانه» کلیک کنید.",
  "error.connector.onePasswordUnexpected": "1Password پاسخ پیش‌بینی‌نشده‌ای فرستاد: {detail}",
  "error.connector.onePasswordTokenRejected": "1Password نشانهٔ حساب سرویس را نپذیرفت.",
  "error.connector.onePasswordUnreachable":
    "OpenBot نمی‌تواند به 1Password برسد. اتصال اینترنت را بررسی کنید، سپس دوباره امتحان کنید.",
  "error.connector.onePasswordRateLimited":
    "1Password درخواست‌های زیادی دریافت کرد. چند دقیقه صبر کنید، سپس دوباره امتحان کنید.",
  "error.connector.onePasswordRequestLimit":
    "1Password درخواست‌های زیادی از حساب‌های سرویس دریافت کرد. 1 ساعت دیگر دوباره امتحان کنید. اگر باز هم ناموفق بود، حساب 1Password شما به حد مجاز روزانه خود رسیده است: 24 ساعت دیگر دوباره امتحان کنید. همه حساب‌های خدمات حساب شما در این حد حساب می‌شوند.",
  "error.connector.onePasswordNoVault":
    "حساب سرویس نمی‌تواند مخزنی را بخواند. به آن دسترسی به یک مخزن بدهید و دوباره تلاش کنید.",
  "error.connector.onePasswordReadFailed":
    "OpenBot نمی‌تواند لاگین‌های شما را در 1Password بخواند. 1Password را قطع کنید، سپس آن را دوباره وصل کنید.",
  "error.connector.onePasswordFileUnreadable": "فایل اتصال 1Password خواندنی نیست.",
  "error.connector.onePasswordFileTooLarge": "فایل اتصال 1Password بیش از حد بزرگ است.",
  "error.connector.bitwardenFailed":
    "خواندن Bitwarden ممکن نشد. CLI bw را نصب کنید، وارد شوید و قفل آن را باز کنید؛ سپس پوشه‌ای به نام Shared with OpenBot بسازید. با یک کلید نشست تازه وصل شوید.",
  "error.connector.bitwardenCliMissing":
    "OpenBot نمی‌تواند Bitwarden CLI را پیدا کند. bw را نصب کنید، مطمئن شوید که در ترمینال جدید کار می‌کند، سپس دوباره وصل کنید.",
  "error.connector.bitwardenFolderMissing":
    "Bitwarden باید دقیقاً یک پوشه به نام Shared with OpenBot داشته باشد. آن را ایجاد کنید یا مورد اضافی را حذف کنید، سپس دوباره وصل کنید.",
  "error.connector.bitwardenHostInput":
    "نشانی HTTPS سرور، client_id و client_secret کلید API، و گذرواژهٔ اصلی را وارد کنید.",
  "error.connector.bitwardenHostFailed":
    "بازکردن Bitwarden در این سرور ممکن نشد. نشانی سرور، کلید API و گذرواژهٔ اصلی را بررسی کنید و مطمئن شوید پوشه‌ای به نام Shared with OpenBot وجود دارد؛ سپس دوباره وصل شوید.",
  "error.connector.bitwardenHostSignInFailed":
    "در این سرور نمی‌توان به Bitwarden وارد شد. آدرس سرور و کلید API را بررسی کنید، سپس دوباره وصل شوید.",
  "error.connector.bitwardenHostUnlockFailed":
    "قفل Bitwarden در این سرور باز نشد. رمز عبور اصلی را بررسی کنید، سپس دوباره وصل شوید.",
  "error.connector.bitwardenCliInstallFailed":
    "نصب CLI Bitwarden در این سرور ممکن نشد. اتصال شبکهٔ آن را بررسی و دوباره وصل شوید.",
  "error.connector.bitwardenCliCannotStart":
    "Bitwarden CLI در این سرور شروع نشده است. دوباره وصل شوید. اگر باز هم شروع نشد، Help > Report a problem را انتخاب کنید.",
  "error.connector.bitwardenCliOutdated":
    "Bitwarden CLI Bitwarden را در این سرور رد کرد زیرا بسیار قدیمی است. OpenBot را در این سرور به‌روز کنید، سپس دوباره متصل شوید. اگر خودتان bw را روی این سرور نصب کرده‌اید، آن را نیز آپدیت کنید.",
  "error.connector.bitwardenFileUnreadable": "فایل اتصال Bitwarden خواندنی نیست.",
  "error.connector.passwordManagerUnknown": "OpenBot این مدیر گذرواژه را نمی‌شناسد.",
  "error.connector.passwordManagerMethod": "این مدیر گذرواژه نمی‌تواند از این روش وصل شود.",
  "error.connector.passwordManagerNoSignIn": "صفحهٔ ورود بازی نیست. دوباره وصل شوید.",
  "error.connector.protonPassFailed": "اتصال به Proton Pass ممکن نشد. دوباره وصل شوید.",
  "error.connector.protonPassCliInstallFailed": "نصب CLI Proton Pass ممکن نشد. اتصال شبکه را بررسی و دوباره وصل شوید.",
  "error.connector.protonPassPlan":
    "طرح Proton شما اجازهٔ استفاده از CLI Proton Pass را نمی‌دهد. طرح را تغییر دهید و دوباره وصل شوید.",
  "error.connector.protonPassPlanMissing":
    "طرح Proton شما شامل Proton Pass CLI نیست. به یک طرح Proton نیاز دارد که شامل Pass Plus باشد. طرح را تغییر دهید، سپس دوباره وصل شوید.",
  "error.connector.protonPassExpired": "دسترسی Proton Pass پایان یافت. دوباره وصل شوید.",
  "error.connector.protonPassKeyInvalid": "کلید دسترسی Proton Pass را وارد کنید که با pst_ شروع شود.",
  "error.connector.protonPassExtraPassword": "گذرواژهٔ اضافی درست نیست. دوباره آن را وارد کنید.",
  "error.connector.protonPassExtraPasswordNotAsked": "Proton Pass گذرواژهٔ اضافی نخواست.",
  "error.connector.protonPassFileUnreadable": "فایل اتصال Proton Pass خواندنی نیست.",
  "error.connector.protonPassSignInTimeout": "ورود Proton بیش از حد طول کشید. دوباره وصل شوید.",
  "error.connector.protonPassSetupFailed":
    "ساخت مخزن Shared with OpenBot یا کلید دسترسی آن در Proton Pass ممکن نشد. دوباره وصل شوید.",
} as const satisfies PartialTranslation<typeof source>;
