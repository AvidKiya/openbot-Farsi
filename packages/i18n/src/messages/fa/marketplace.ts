import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/marketplace";

export const messages = {
  "marketplace.category.coding": "برنامه‌نویسی",
  "marketplace.category.design": "طراحی",
  "marketplace.category.dataAnalytics": "داده و تحلیل",
  "marketplace.category.documents": "اسناد",
  "marketplace.category.productivity": "بهره‌وری",
  "marketplace.category.research": "پژوهش",
  "marketplace.category.automation": "خودکارسازی",
  "marketplace.category.other": "دیگر",
  "marketplace.loadFailed": "بارگیری بازارچه ممکن نشد.",
  "marketplace.loading.skills": "در حال بارگیری مهارت‌ها",
  "marketplace.loading.agents": "در حال بارگیری عامل‌ها",
  "marketplace.noMatch.skills": "هیچ مهارتی با این جست‌وجو جور نیست.",
  "marketplace.noMatch.agents": "هیچ عاملی با این جست‌وجو جور نیست.",
  "marketplace.loadMore": "بارگیری بیشتر",
  "marketplace.version": "نسخهٔ {version}",
  "marketplace.title": "بازارچه",
  "marketplace.kinds": "انواع محتوای بازارچه",
  "marketplace.tab.agents": "عامل‌ها",
  "marketplace.tab.skills": "مهارت‌ها",
  "marketplace.description.apps": "ابزارها و سرویس‌هایی را وصل کنید که عامل‌هایتان با آن‌ها کار می‌کنند.",
  "marketplace.description.agents": "عامل‌های آماده با دستورالعمل‌ها و مهارت‌های ویژهٔ خودشان.",
  "marketplace.description.skills": "دستورالعمل‌هایی که انجام یک کار یا استفاده از ابزاری را به عامل یاد می‌دهند.",
  "marketplace.plugins.missing": "این افزونه در فهرست OpenBot نیست.",
  "marketplace.agents.loadingDetail": "در حال بارگیری جزئیات عامل…",
  "marketplace.agents.skills": "مهارت‌ها",
  "marketplace.agents.routines": "روتین‌ها",
  "marketplace.agents.routineInactive": "غیرفعال",
  "marketplace.agents.by": "از {name}",
  "marketplace.agents.routineCount": { one: "{count} روتین", other: "{count} روتین" },
  "marketplace.agents.yours": "عامل‌های شما",
  "marketplace.agents.all": "همهٔ عامل‌ها",
  "marketplace.agents.missing": "این عامل در بازارچه نیست.",
  "marketplace.agents.trust.reviewed":
    "کاربر دیگری از OpenBot آن را ساخته است. OpenBot پیش از انتشار بررسی‌اش کرده است.",
  "marketplace.agents.trust.reviewedBeforeAdd":
    "کاربر دیگری از OpenBot آن را ساخته است. OpenBot پیش از انتشار بررسی‌اش کرده است. پس از افزودن می‌تواند از طرف شما کار انجام دهد.",
  "marketplace.agents.trust.pending": "سازنده آن را پیش از بررسی OpenBot به‌اشتراک گذاشته است.",
  "marketplace.agents.trust.pendingBeforeAdd":
    "سازنده آن را پیش از بررسی OpenBot به‌اشتراک گذاشته است. پس از افزودن می‌تواند از طرف شما کار انجام دهد.",
  "marketplace.agents.source.pending": "هنوز بررسی نشده است",
  "marketplace.skill.loading": "در حال بارگیری مهارت",
  "marketplace.try.readFailed": "OpenBot نتوانست مهارت‌های این عامل را بخواند. دوباره تلاش کنید.",
  "marketplace.try.enable": "برای امتحان‌کردن، این مهارت را در تنظیمات عامل روشن کنید.",
  "marketplace.try.repair": "برای امتحان‌کردن، این مهارت را در تنظیمات عامل تعمیر کنید.",
  "marketplace.try.update": "برای امتحان این نسخه، مهارت را به‌روزرسانی کنید.",
  "marketplace.try.composerUnavailable": "ویرایشگر عامل در دسترس نیست.",
  "marketplace.open": "بازکردن {name}",
  "marketplace.tab.apps": "برنامه‌ها",
  "marketplace.crumbs.label": "مکان",
  "marketplace.search.label": "جست‌وجو در بازارچه",
  "marketplace.search.placeholder": "جست‌وجو",
  "marketplace.installs": { one: "{installs} بار نصب", other: "{installs} بار نصب" },
  "marketplace.filter.clear": "پاک‌کردن پالایه‌ها",
  "marketplace.noMatch.apps": "هیچ برنامه‌ای با این جست‌وجو جور نیست.",
  "marketplace.noMatch.filters": "هیچ موردی با پالایه‌ها جور نیست.",
  "marketplace.noMatch.showAgents": { one: "نمایش {count} عامل", other: "نمایش {count} عامل" },
  "marketplace.noMatch.showApps": { one: "نمایش {count} برنامه", other: "نمایش {count} برنامه" },
  "marketplace.noMatch.showSkills": { one: "نمایش {count} مهارت", other: "نمایش {count} مهارت" },
  "marketplace.empty.agents": "هنوز عاملی در بازارچه نیست.",
  "marketplace.empty.apps": "هنوز برنامه‌ای در بازارچه نیست.",
  "marketplace.empty.skills": "هنوز مهارتی در بازارچه نیست.",
  "marketplace.properties.creator": "سازنده",
  "marketplace.properties.category": "دسته‌بندی",
  "marketplace.properties.version": "نسخه",
  "marketplace.properties.updated": "به‌روزرسانی",
  "marketplace.properties.installs": "نصب‌ها",
  "marketplace.agent.add": "افزودن",
  "marketplace.agent.addNamed": "افزودن {name}",
  "marketplace.agent.addAgent": "افزودن عامل",
  "marketplace.agent.added": "افزوده شد",
  "marketplace.agent.updateAvailable": "به‌روزرسانی موجود است",
  "marketplace.agent.update": "به‌روزرسانی",
  "marketplace.agent.openChat": "بازکردن گفت‌وگو",
  "marketplace.agentUpdate.title": "{name} به‌روزرسانی شود؟",
  "marketplace.agentUpdate.body": {
    one: "{count} مهارت تغییرهای محلی دارد. تا وقتی «جایگزینی» را انتخاب نکنید، همان‌طور می‌ماند.",
    other: "{count} مهارت تغییرهای محلی دارد. تا وقتی «جایگزینی» را انتخاب نکنید، همان‌طور می‌مانند.",
  },
  "marketplace.agentUpdate.listLabel": "مهارت‌های دارای تغییر محلی",
  "marketplace.agentUpdate.keep": "تغییرهایتان باقی می‌مانند",
  "marketplace.agentUpdate.lost": "تغییرهایتان از دست می‌روند",
  "marketplace.agentUpdate.choiceLabel": "نگه‌داشتن یا جایگزینی {name}",
  "marketplace.agentUpdate.keepOption": "نگه‌داشتن",
  "marketplace.agentUpdate.replace": "جایگزینی",
  "marketplace.agentUpdate.others": {
    one: "{count} مهارت دیگر هم به‌روزرسانی می‌شود.",
    other: "{count} مهارت دیگر هم به‌روزرسانی می‌شود.",
  },
  "marketplace.agentUpdate.confirm": "به‌روزرسانی عامل",
  "marketplace.app.connect": "اتصال",
  "marketplace.app.reconnect": "اتصال دوباره",
  "marketplace.app.connectNamed": "اتصال {name}",
  "marketplace.app.reconnectNamed": "اتصال دوبارهٔ {name}",
  "marketplace.app.connected": "متصل",
  "marketplace.app.attention": "نیازمند رسیدگی",
  "marketplace.app.partialTitle": "{name} کامل نیست",
  "marketplace.app.partialDescription": "بعضی از برنامه‌ها یا مهارت‌های آن نصب نشده‌اند. با اتصال دوباره نصب می‌شوند.",
  "marketplace.app.pausedTitle": "{name} خاموش است",
  "marketplace.app.pausedDescription": "عامل‌ها ابزار {name} را دریافت نمی‌کنند. Reconnect آن را روشن می‌کند.",
  "marketplace.app.notConnected": "متصل نیست",
  "marketplace.app.paused": "مکث‌شده",
  "marketplace.app.custom": "سرور MCP",
  "marketplace.app.githubTagline": "مخزن‌ها، مسئله‌ها و درخواست‌های ادغام",
  "marketplace.app.onePasswordTagline": "ورود به سایت‌ها با اطلاعات ورودِ به‌اشتراک‌گذاشته‌شده",
  "marketplace.app.slackTagline": "نام‌بردن و پیام مستقیم در Slack",
  "marketplace.app.discordTagline": "نام‌بردن و پیام مستقیم در Discord",
  "marketplace.app.telegramTagline": "گروه‌ها و گفت‌وگوهای مستقیم در Telegram",
  "marketplace.app.whatsappTagline": "گفت‌وگوی خودتان و افرادی که در WhatsApp اجازه می‌دهید",
  "marketplace.app.bitwardenTagline": "ورود به سایت‌ها با اطلاعات ورودِ پوشهٔ مشترک",
  "marketplace.app.protonPassTagline": "ورود به سایت‌ها با اطلاعات ورودِ خزانهٔ مشترک",
  "marketplace.xApp.title": "X",
  "marketplace.xApp.tagline": "به یک پست در X با @openbot_ پاسخ دهید، و یک عامل کار را انجام می‌دهد",
  "marketplace.xApp.description":
    "X یک عامل، که X نیز نامیده می‌شود، به این سرور اضافه می‌کند. در X، به هر پستی پاسخ دهید و @openbot_ را با آنچه می‌خواهید ذکر کنید: آن را خلاصه کنید، ترجمه کنید، یک پاسخ را پیش نویس کنید، یادداشتی ذخیره کنید یا یک یادآوری تنظیم کنید. برنامه افزودنی OpenBot برای Chrome پست را می‌خواند و آن را برای عامل X ارسال می‌کند و X پاسخ شما را طبق معمول پست می‌کند. پاسخ در گفت‌وگو X در OpenBot منتظر می‌ماند. عامل X هرگز در X پست، لایک، فالو یا پیام ارسال نمی‌کند.",
  "marketplace.xApp.developer": "OpenBot",
  "marketplace.xApp.notSetUp": "راه‌اندازی‌نشده",
  "marketplace.xApp.setUp": "راه‌اندازی",
  "marketplace.xApp.howTitle": "روش کار",
  "marketplace.xApp.howReplyTitle": "پاسخ در X.",
  "marketplace.xApp.howReply":
    'به هر پستی پاسخ دهید و @openbot_ را با آنچه می‌خواهید ذکر کنید، به عنوان مثال "@openbot_ این را خلاصه کنید".',
  "marketplace.xApp.howSendTitle": "افزونه آن را ارسال می‌کند.",
  "marketplace.xApp.howSend":
    "OpenBot برای Chrome پست و پست‌های بالای آن را می‌خواند و آن‌ها را برای عامل X ارسال می‌کند. X پاسخ شما را طبق معمول پست می‌کند.",
  "marketplace.xApp.howWorkTitle": "X کار را انجام می‌دهد.",
  "marketplace.xApp.howWork": "پاسخ در گفت‌وگو X در OpenBot منتظر می‌ماند. هیچ چیزی از OpenBot در X نشان داده نمی‌شود.",
  "marketplace.xApp.agentTitle": "عامل",
  "marketplace.xApp.agentDescription": "X به هر پستی که از X ارسال می‌کنید در گفت‌وگو خودش پاسخ می‌دهد.",
  "marketplace.xApp.extensionTitle": "در Chrome",
  "marketplace.xApp.extensionDescription": "X فقط از طریق افزونه OpenBot برای کروم کار می‌کند.",
  "marketplace.xApp.extensionName": "OpenBot برای Chrome",
  "marketplace.xApp.extensionNote":
    "پنل کناری آن را باز کرده و وارد این سرور شوید. فقط زمانی که شما با @openbot_ پاسخ می‌دهید، یک پست را می‌خواند.",
  "marketplace.xApp.getExtension": "دریافت افزونه",
  "marketplace.xApp.stepExtension": "افزونه",
  "marketplace.xApp.stepAgent": "عامل",
  "marketplace.xApp.next": "بعدی",
  "marketplace.xApp.extensionStepTitle": "افزودن OpenBot به Chrome",
  "marketplace.xApp.extensionStepDescription":
    "برنامه افزودنی وقتی با openbot_@ پاسخ می‌دهید، پستی را در X می‌خواند و آن را به این سرور ارسال می‌کند.",
  "marketplace.xApp.extensionStepStore": "صفحه OpenBot را در فروشگاه وب Chrome باز کنید",
  "marketplace.xApp.extensionStepAdd": "روی Add to Chrome کلیک کنید",
  "marketplace.xApp.extensionStepSignIn": "پنل کناری OpenBot را باز کنید و وارد این سرور شوید",
  "marketplace.xApp.agentStepTitle": "افزودن عامل X",
  "marketplace.xApp.agentStepDescription":
    "X پست هایی را که از X ارسال می‌کنید دریافت می‌کند. OpenBot آن را به این سرور اضافه می‌کند.",
  "marketplace.xApp.agentDoesReceive": "هر پستی را که در X با @openbot_ پاسخ می‌دهید دریافت می‌کند",
  "marketplace.xApp.agentDoesWork":
    "خلاصه می‌کند، ترجمه می‌کند، پاسخ‌ها را پیش نویس می‌کند، یادداشت‌ها را ذخیره می‌کند و یادآوری‌ها را تنظیم می‌کند",
  "marketplace.xApp.agentDoesNoPost": "هرگز در X پست نگذارید: پاسخ در گفت‌وگو آن منتظر می‌ماند",
  "marketplace.xApp.addAgent": "افزودن عامل",
  "marketplace.xApp.doneTitle": "X آماده است",
  "marketplace.xApp.doneDescription":
    "به یک پست در X پاسخ دهید و @openbot_ را ذکر کنید. پاسخ در گفت‌وگو X منتظر می‌ماند.",
  "marketplace.app.onePasswordCategory": "مدیریت ورود و اطلاعات هویتی",
  "marketplace.app.yourApps": "برنامه‌های شما",
  "marketplace.app.off": "خاموش",
  "marketplace.app.addCustom": "افزودن سفارشی",
  "marketplace.app.server": "سرور",
  "marketplace.app.command": "دستور",
  "marketplace.app.address": "نشانی",
  "marketplace.app.disconnect.title": "قطع اتصال {name}",
  "marketplace.app.disconnect.description":
    "{name} و مهارت‌هایش را از این رایانه بردارید. بعداً می‌توانید دوباره وصلش کنید.",
  "marketplace.app.disconnect.action": "قطع اتصال",
  "marketplace.app.remove.title": "برداشتن سرور",
  "marketplace.app.remove.description": "عامل‌هایتان دیگر نمی‌توانند از این سرور استفاده کنند. تنظیماتش حذف می‌شود.",
  "marketplace.app.remove.action": "برداشتن",
  "marketplace.app.remove.confirmTitle": "{name} برداشته شود؟",
  "marketplace.app.remove.keep": "نگه‌داشتن",
  "marketplace.app.replace.title": "{server} جایگزین شود؟",
  "marketplace.app.replace.description":
    "شما قبلاً سروری به نام {server} دارید، اما {name} نیست. آن را با {name} جایگزین کنید؟ آدرس و کلیدهای ذخیره شده آن حذف می‌شوند.",
  "marketplace.app.replace.action": "جایگزینی",
  "marketplace.app.connection": "اتصال",
  "marketplace.app.access.use": "می‌تواند استفاده کند",
  "marketplace.app.access.noAgents": "عاملی نیست",
  "marketplace.app.access.agentsOf": "عامل‌هایی که می‌توانند از {name} استفاده کنند",
  "marketplace.app.access.chooseAgents": "{name}: {summary}. عامل‌ها را انتخاب کنید",
  "marketplace.app.access.level": "دسترسی {role} به {name}",
  "marketplace.app.setup.account": "در مرورگر به حساب {name} وارد شوید.",
  "marketplace.app.setup.key": "به کلید API از حساب {name} نیاز دارد.",
  "marketplace.app.setup.keySaved": "{field} در {host} ذخیره شد.",
  "marketplace.app.account.removeDescription": "OpenBot ورود این حساب را از {host} حذف می‌کند.",
  "marketplace.app.setup.desktop": "در برنامهٔ رومیزی {name} در نشانی {address} اجرا می‌شود.",
  "marketplace.app.setup.desktopConnected": "به {address} وصل شد.",
  "marketplace.app.setup.open": "به ورود یا کلید نیازی نیست.",
  "marketplace.app.blocked.update":
    "{host} نسخه قدیمی OpenBot را اجرا می‌کند که نمی‌تواند برنامه‌ها را به هم متصل کند. OpenBot را در {host} به‌روزرسانی کنید یا از مالک آن بخواهید آن را به‌روزرسانی کند.",
  "marketplace.app.blocked.member":
    "فقط مالک یا سرپرست {host} می‌تواند برنامه‌ها را به آنجا متصل کند. از یکی از آنها بخواهید {name} را متصل کند، یا OpenBot را در {host} به‌روزرسانی کند تا اعضا بتوانند برنامه‌ها را متصل کنند.",
  "marketplace.app.blocked.mac": "{name} فقط روی Mac که OpenBot را اجرا می‌کند کار می‌کند.",
  "marketplace.app.connectAgain": "اتصال دوباره",
  "marketplace.app.automation.askOnInstall": "هنگام نصب، درخواست دسترسی از macOS",
  "marketplace.app.automation.title": "دسترسی به برنامه‌های Apple",
  "marketplace.app.automation.description":
    "macOS برای هر برنامه یک پیام نشان می‌دهد. برنامهٔ بسته برای لحظه‌ای باز و سپس بسته می‌شود.",
  "marketplace.app.automation.request": "درخواست دسترسی",
  "marketplace.app.automation.allowed": "اکنون OpenBot می‌تواند همهٔ برنامه‌های Apple را کنترل کند.",
  "marketplace.app.automation.refused":
    "macOS به {apps} دسترسی نداد. در System Settings › Privacy & Security › Automation به OpenBot اجازه دهید.",
  "marketplace.app.automation.failed": "OpenBot نتوانست دربارهٔ {apps} از macOS اجازه بگیرد. دوباره تلاش کنید.",
  "marketplace.app.automation.app.calendar": "تقویم",
  "marketplace.app.automation.app.contacts": "مخاطبان",
  "marketplace.app.automation.app.mail": "ایمیل",
  "marketplace.app.automation.app.notes": "یادداشت‌ها",
  "marketplace.app.automation.app.reminders": "یادآوری‌ها",
  "marketplace.app.automation.app.messages": "پیام‌ها",
  "marketplace.app.automation.app.safari": "Safari",
  "marketplace.app.signInTitle": "دوباره به {name} وارد شوید",
  "marketplace.app.signInDescription":
    "{name} ورود ذخیره‌شده را نپذیرفت. تا وقتی دوباره وارد نشوید، عامل‌ها نمی‌توانند از آن استفاده کنند.",
  "marketplace.plugin.aave.tagline": "داده‌ها و تراکنش‌های Aave",
  "marketplace.plugin.aave.description":
    "Aave به کاربران کمک می‌کند بازارهای زندهٔ Aave V3 و V4 را بررسی کنند، وضعیت کیف پول و حاکمیت DAO را مرور کنند، کارهای وام‌دهی را شبیه‌سازی و تراکنش‌های غیرامانی را آماده کنند. همهٔ تراکنش‌ها بدون امضا برگردانده می‌شوند: افزونه بازارها را می‌خواند و فراخوانی را آماده می‌کند، اما کیف پول نزد کاربر می‌ماند.",
  "marketplace.plugin.aave.app":
    "بازارهای زندهٔ V3 و V4، وضعیت کیف پول، حاکمیت DAO و تراکنش‌های آماده‌شده از راه یک سرور MCP.",
  "marketplace.plugin.aave.prompt.stablecoinYield": "الان در Aave از کدام بازار استیبل‌کوین‌ها بیشترین سود را می‌گیرم؟",
  "marketplace.plugin.aave.prompt.usdcRates": "در حال حاضر، USDC در Aave V3 سود بیشتری دارد یا V4 روی Ethereum؟",
  "marketplace.plugin.aave.prompt.healthFactor":
    "ضریب سلامت 0x0a42b2f3a0d54157dbd7cc346335a4f1909fc02c چقدر است و چه‌قدر با لیکوییدشدن فاصله دارد؟",
  "marketplace.plugin.t3Code.tagline": "شروع و دنبال کردن رشته‌های T3 Code",
  "marketplace.plugin.t3Code.description":
    "به عامل اجازه دهید موضوعات T3 Code را در پروژه‌های شما راه اندازی کنند، منتظر آنها باشید و نتایج آنها را بخوانید. کد T3 تصمیم می‌گیرد که OpenBot چه کاری انجام دهد: فقط خواندنی، نظارت شده یا دسترسی کامل.",
  "marketplace.plugin.t3Code.app": "موضوعات، پروژه‌ها و مدل‌های یک محیط کد T3.",
  "marketplace.plugin.t3Code.prompt.launch": "یک رشته کد T3 در پروژه من راه اندازی کنید که تست رد شدن را برطرف می‌کند.",
  "marketplace.plugin.t3Code.prompt.wait":
    "منتظر بمانید تا موضوعات کد T3 من تمام شود و به من بگویید که کدام یک به پاسخ نیاز دارند.",
  "marketplace.plugin.t3Code.prompt.list": "کدام رشته‌های کد T3 اکنون در حال اجرا هستند؟",
  "marketplace.t3Code.steps": "گام‌ها",
  "marketplace.t3Code.step.where": "محل اجرا",
  "marketplace.t3Code.step.signIn": "ورود",
  "marketplace.t3Code.step.agents": "عامل‌ها",
  "marketplace.t3Code.where.title": "T3 Code کجا اجرا شود؟",
  "marketplace.t3Code.where.description": "OpenBot به سرور MCP آن کد T3 متصل می‌شود.",
  "marketplace.t3Code.where.choice": "محل اجرای T3 Code",
  "marketplace.t3Code.where.here": "این رایانه",
  "marketplace.t3Code.where.server": "سرور {name}",
  "marketplace.t3Code.where.found": "پیدا شد",
  "marketplace.t3Code.where.looking": "در حال جست‌وجو",
  "marketplace.t3Code.where.notRunning": "در حال اجرا نیست",
  "marketplace.t3Code.where.foundHint": "{address} · نسخهٔ {version}",
  "marketplace.t3Code.where.notRunningHint": "کد T3 را در این رایانه باز کنید تا از آن در اینجا استفاده کنید.",
  "marketplace.t3Code.where.notRunningServerHint": "کد T3 را روی {name} شروع کنید تا در آنجا از آن استفاده کنید.",
  "marketplace.t3Code.where.other": "رایانهٔ دیگر",
  "marketplace.t3Code.where.otherHint": "از MCP URL آن از T3 Code › تنظیمات › اشتراک گذاری و دسترسی استفاده کنید.",
  "marketplace.t3Code.where.address": "نشانی MCP",
  "marketplace.t3Code.where.invalid": "URL MCP را که T3 Code نشان می‌دهد جایگذاری کنید.",
  "marketplace.t3Code.where.notSecure":
    "ورود به سیستم به آدرس https نیاز دارد. T3 Connect را در T3 Code روشن کنید و از MCP URL آن استفاده کنید.",
  "marketplace.t3Code.agents.title": "عاملی را انتخاب کنید که از کد T3 استفاده می‌کنند",
  "marketplace.t3Code.agents.description":
    "فقط این عامل ابزار T3 Code را دریافت می‌کنند. می‌توانید بعداً در این صفحه این مورد را تغییر دهید.",
  "marketplace.t3Code.agents.label": "عامل‌هایی که می‌توانند از T3 Code استفاده کنند",
  "marketplace.plugin.canva.tagline": "طرح‌ها، دارایی‌ها و خروجی‌ها",
  "marketplace.plugin.canva.description":
    "Canva به کاربران اجازه می‌دهد با واژه‌ها طرح بسازند و ویرایش کنند، در کتابخانهٔ طرح‌هایشان جست‌وجو کنند، دارایی‌ها را بارگذاری و سامان‌دهی کنند، با قالب مناسب هر کانال خروجی بگیرند و در همان‌جا نظر بگذارند. هر کاربر به حساب Canva خودش وارد می‌شود و عامل می‌تواند همان کارهایی را انجام دهد که آن حساب اجازه می‌دهد.",
  "marketplace.plugin.canva.app":
    "ساخت و ویرایش طرح، جست‌وجوی کتابخانه، مدیریت دارایی‌ها و نشان تجاری، خروجی‌گرفتن و نظرگذاری از راه یک سرور MCP.",
  "marketplace.plugin.canva.prompt.recentDesign": "جدیدترین طرحی را که در Canva ویرایش کرده‌ام نشان بده.",
  "marketplace.plugin.canva.prompt.socialResize":
    "اندازهٔ پوستر رونمایی‌ام را برای Instagram تغییر بده و هر دو نسخه را به‌صورت PNG خروجی بگیر.",
  "marketplace.plugin.canva.prompt.deckFromNotes": "این یادداشت‌های انتشار را به ارائه‌ای شش‌اسلایدی در Canva تبدیل کن.",
  "marketplace.plugin.linear.tagline": "مسئله‌ها و اولویت‌بندی پروژه",
  "marketplace.plugin.linear.description":
    "Linear به عامل‌ها اجازه می‌دهد مسئله‌های واگذارشده را فهرست کنند، کارهای عقب‌مانده را اولویت‌بندی کنند، وضعیت‌ها را به‌روزرسانی و مسئله‌های تازه را در فضای کاری حساب واردشده پیش‌نویس کنند. هر کاربر از راه مرورگر به حساب Linear خودش وارد می‌شود.",
  "marketplace.plugin.linear.app":
    "جست‌وجوی مسئله، اولویت‌بندی، به‌روزرسانی وضعیت و ساخت مسئله از راه سرور MCP مربوط به Linear با ورود در مرورگر.",
  "marketplace.plugin.linear.prompt.myWeek": "این هفته چه چیزی به من واگذار شده است؟",
  "marketplace.plugin.linear.prompt.backlog":
    "کارهای عقب‌مانده را اولویت‌بندی کن: کدام‌ها کهنه یا مسدود شده‌اند یا مسئول ندارند؟",
  "marketplace.plugin.linear.prompt.newIssue":
    "برای ازکارافتادگی در صف همگام‌سازی، همراه با گام‌های بازتولید، یک مسئله ثبت کن.",
  "marketplace.plugin.notion.tagline": "اسناد و پایگاه دانش",
  "marketplace.plugin.notion.description":
    "Notion به عامل‌ها اجازه می‌دهد صفحه‌ها را بخوانند و بنویسند، در فضای کاری جست‌وجو کنند و یادداشت‌های جلسه و مشخصات را همان‌جایی نگه دارند که گروه کار می‌کند. هر کاربر از راه مرورگر به حساب Notion خودش وارد می‌شود.",
  "marketplace.plugin.notion.app":
    "جست‌وجو، خواندن و نوشتن صفحه‌ها و گشت‌وگذار در فضای کاری Notion از راه سرور MCP آن با ورود در مرورگر.",
  "marketplace.plugin.notion.prompt.findSpec": "مشخصات کنونی انتشار را پیدا کن و پرسش‌های بی‌پاسخ را خلاصه کن.",
  "marketplace.plugin.notion.prompt.meetingNotes":
    "این نکته‌ها را به یادداشت جلسه‌ای ساختارمند در فضای تیمی من تبدیل کن.",
  "marketplace.plugin.notion.prompt.updateDoc": "سند راه‌اندازی را با فهرست بررسی انتشار جدید به‌روزرسانی کن.",
  "marketplace.plugin.cobrain.tagline": "حافظهٔ مشترک برای عامل‌های هوش مصنوعی شما",
  "marketplace.plugin.cobrain.description":
    "Cobrain حافظه‌ای در قالب Markdown است که هر هوش مصنوعیِ وصل‌شده می‌تواند آن را بخواند و بنویسد. عامل‌ها پیش از کار، زمینهٔ مشتری یا پروژه را بارگیری می‌کنند، یادداشت‌ها و تصمیم‌های پیشین را می‌جویند و آموخته‌هایشان را ذخیره می‌کنند تا رشتهٔ بعدی از همان‌جا ادامه یابد. هر کاربر به حساب Cobrain خودش وارد می‌شود.",
  "marketplace.plugin.cobrain.app": "خواندن، جست‌وجو و نوشتن یادداشت در حافظهٔ Cobrain از راه یک سرور MCP.",
  "marketplace.plugin.cobrain.prompt.startSession": "پیش از شروع، زمینهٔ Cobrain من را برای این پروژه بارگیری کن.",
  "marketplace.plugin.cobrain.prompt.searchDecision":
    "یادداشت‌های Cobrain من را بگرد و تصمیممان دربارهٔ قیمت‌گذاری را پیدا کن.",
  "marketplace.plugin.cobrain.prompt.saveNote":
    "یادداشتی در Cobrain ذخیره کن که کارهای امروز و کارهای باقی‌مانده را ثبت کند.",
  "marketplace.plugin.honcho.tagline": "حافظهٔ شما میان ابزارهای هوش مصنوعی",
  "marketplace.plugin.honcho.description":
    "Honcho توسط Plastic Labs به عامل یک حافظه بلند مدت از شما می‌دهد که سایر ابزارهای هوش مصنوعی که به آن متصل می‌شوید می‌توانند به اشتراک بگذارند. عامل‌ها چیزهایی را که یاد می‌گیرند ذخیره می‌کنند و هونچو بر آن استدلال می‌کند تا مدلی از ترجیحات، اهداف و روش‌های کار شما بسازد. عامل‌ها قبل از شروع از آن سوال می‌پرسند. عامل OpenBot حافظه خود را نیز حفظ می‌کنند. Honcho حافظه ای است که شما را تا ابزارهای دیگر دنبال می‌کند. پیام هایی که عامل‌ها ذخیره می‌کنند به حساب Honcho شما می‌روند.",
  "marketplace.plugin.honcho.app": "حافظه بلندمدت را در فضاهای کاری Honcho خود از طریق یک سرور MCP ذخیره و جستجو کنید.",
  "marketplace.plugin.honcho.prompt.recall": "قبل از شروع کار، از هونچو بپرسید که درباره نحوه کار من چه می‌داند.",
  "marketplace.plugin.honcho.prompt.save": "تصمیمات این تاپیک را به Honcho ذخیره کنید.",
  "marketplace.plugin.honcho.prompt.preferences":
    "هونچو در مورد سبک نوشتن من چه می‌گوید؟ از آن برای این پیش نویس استفاده کنید.",
  "marketplace.plugin.honcho.hint.apiKey": "یک کلید در app.honcho.dev بسازید.",
  "marketplace.plugin.hindsight.tagline": "حافظه‌ای که در طول زمان می‌آموزد",
  "marketplace.plugin.hindsight.description":
    "Hindsight توسط Vectorize به عامل یک حافظه طولانی مدت در Hindsight Cloud می‌دهد. عامل حقایق و رویدادها را حفظ می‌کنند، آنها را با معنا، زمان و ماهیت به یاد می‌آورند و روی آن‌ها تأمل می‌کنند تا مدل‌های ذهنی را شکل دهند. خاطرات در بانک‌ها نگهداری می‌شوند و عامل‌ها می‌توانند برای هر پروژه یا شخص یک بانک بسازند. عامل OpenBot حافظه خود را نیز حفظ می‌کنند. Hindsight حافظه ای است که سایر ابزارهای هوش مصنوعی که به آن متصل می‌شوید می‌توانند به اشتراک بگذارند. آنچه که عامل‌ها حفظ می‌کنند به حساب Hindsight Cloud شما می‌رود.",
  "marketplace.plugin.hindsight.app":
    "حافظه‌های موجود در بانک‌های ابری Hindsight خود را از طریق یک سرور MCP حفظ کنید، به یاد بیاورید و روی آنها تأمل کنید.",
  "marketplace.plugin.hindsight.prompt.recall":
    "قبل از شروع، آنچه را که در مورد این پروژه می‌دانیم، از Hindsight به یاد بیاورید.",
  "marketplace.plugin.hindsight.prompt.retain": "تصمیمات و سوالات باز از این موضوع را در Hindsight حفظ کنید.",
  "marketplace.plugin.hindsight.prompt.reflect":
    "به خاطرات Hindsight من فکر کنید: در آخرین ماه کار من چه الگوهایی می‌بینید؟",
  "marketplace.plugin.hindsight.hint.apiKey": "یک کلید در صفحه اتصال در Hindsight Cloud ایجاد کنید.",
  "marketplace.plugin.figma.tagline": "طرح‌ها و نمونه‌های اولیه",
  "marketplace.plugin.figma.description":
    "Figma به عامل‌ها اجازه می‌دهد فایل‌های طراحی را بخوانند، مؤلفه‌ها، سبک‌ها و متغیرها را بررسی کنند و مشخصات آمادهٔ تولید را به مهندسان بسپارند. این اتصال از راه سرور MCP در برنامهٔ رومیزی Figma روی همین رایانه انجام می‌شود. سرور فقط می‌تواند طرح‌ها را بخواند؛ پشتیبانی نوشتن در دست توسعه است.",
  "marketplace.plugin.figma.app":
    "زمینهٔ طراحی، فراداده، متغیرها و تصویرهای صفحه از راه سرور MCP در برنامهٔ رومیزی Figma؛ فعلاً فقط‌خواندنی.",
  "marketplace.plugin.figma.prompt.handoff":
    "پروندهٔ پرداخت را برای تحویل آماده کن: صفحه‌ها، مؤلفه‌ها و سبک‌ها را فهرست کن.",
  "marketplace.plugin.figma.prompt.audit": "این فایل را از نظر ناهماهنگی فاصله‌گذاری و کاربرد رنگ‌ها بررسی کن.",
  "marketplace.plugin.figma.prompt.assets": "آیکون‌های بازاریابی را با وضوح 2x برای بستهٔ برنامه استخراج کن.",
  "marketplace.plugin.paper.tagline": "بوم طراحی بر پایهٔ HTML و CSS",
  "marketplace.plugin.paper.description":
    "Paper به عامل‌ها اجازه می‌دهد فایل طراحیِ باز در Paper Desktop را بخوانند و بنویسند: آرت‌بوردها، گزینش‌ها، سبک‌های محاسبه‌شده، JSX و نشانه‌ها را بررسی کنند و قاب‌ها، متن‌ها و سبک‌ها را بسازند یا تغییر دهند. Paper Desktop را نصب و یک‌بار باز کنید، سپس پیش از شروع فایلی بگشایید. OpenBot، CLI نصب‌شده به‌دست Paper Desktop را اجرا می‌کند. Paper به کلید نیاز ندارد. ابزارهای نوشتن فایل باز را تغییر می‌دهند؛ پیش از تأیید، هر تغییر را بررسی کنید.",
  "marketplace.plugin.paper.app":
    "خواندن و نوشتن فایل باز Paper Desktop از راه سرور MCP محلی که CLI مربوط به Paper به آن وصل می‌شود. نیازمند Paper Desktop با یک فایل باز است.",
  "marketplace.plugin.paper.prompt.implement":
    "قاب انتخاب‌شده در Paper را در همین کدبیس، با رعایت قراردادهای کدنویسی ما پیاده‌سازی کن.",
  "marketplace.plugin.paper.prompt.codeToDesign": "با استفاده از سبک‌های این مخزن، صفحهٔ تنظیمات را در Paper طراحی کن.",
  "marketplace.plugin.paper.prompt.tokens": "نشانه‌های طراحی فایل باز Paper را فهرست کن و با تم ما مقایسه کن.",
  "marketplace.plugin.higgsfield.tagline": "تصویر، ویدیو و صدای هوش مصنوعی",
  "marketplace.plugin.higgsfield.description":
    "Higgsfield به عامل‌ها اجازه می‌دهد با مدل‌هایی مانند Seedance، Kling، Veo و MiniMax Hailuo تصویر، ویدیو، شخصیت و صدا بسازند، اعتبار باقی‌مانده را ببینند و کتابخانهٔ دارایی‌ها را مرور کنند. نتیجه‌ها در دارایی‌های Higgsfield کاربر ذخیره می‌شوند. هر کاربر از راه مرورگر به حساب خودش وارد می‌شود. هر بار ساخت، با نرخ معمول از اعتبار همان حساب کم می‌کند؛ حتی در طرح نامحدود.",
  "marketplace.plugin.higgsfield.app":
    "ساخت تصویر، ویدیو و صدا، شخصیت‌ها، اعتبار و دارایی‌ها از راه سرور MCP مربوط به Higgsfield با ورود در مرورگر.",
  "marketplace.plugin.higgsfield.prompt.credits": "چند اعتبار Higgsfield دارم؟",
  "marketplace.plugin.higgsfield.prompt.productShot": "در Higgsfield عکسی از یک ماگ سرامیکی روی میز چوبی بساز.",
  "marketplace.plugin.higgsfield.prompt.clip": "ویدیویی 5 ثانیه‌ای در Higgsfield از موج‌ها هنگام غروب بساز.",
  "marketplace.plugin.sunra.tagline": "تصاویر، ویدیو، صوت و سه‌بعدی هوش مصنوعی",
  "marketplace.plugin.sunra.description":
    "Sunra به عامل‌ها اجازه می‌دهد تصاویر، ویدئوها، صداها و مدل‌های سه‌بعدی را با مدل‌هایی مانند GPT Image، Nano Banana، Seedream، FLUX، Seedance، Kling و Veo بسازند، مانده اعتبار را بررسی کنند و نتایج را بخوانند. نتایج به پروژه ای در حساب Sunra کاربر می‌رود. هر کاربر از طریق مرورگر به حساب Sunra خود وارد می‌شود. Sunra ابتدا هزینه هر نسل را نقل می‌کند و اعتبارات آن حساب را تنها پس از تایید آن خرج می‌کند.",
  "marketplace.plugin.sunra.app":
    "تولید تصویر، ویدئو، صدا و سه بعدی، اعتبارات و نتایج، از طریق سرور MCP Sunra با ورود به سیستم مرورگر.",
  "marketplace.plugin.sunra.prompt.balance": "چند اعتبار سونرا دارم؟",
  "marketplace.plugin.sunra.prompt.poster": "یک پوستر Sunra از بازار شبانه زیر باران، در قالب پرتره بسازید.",
  "marketplace.plugin.sunra.prompt.clip":
    "یک ویدیوی 5 ثانیه ای سونرا از یک قایق کاغذی روی رودخانه بسازید. اول هزینه رو بگید",
  "marketplace.plugin.elevenlabs.tagline": "گفتار، صداها و عامل‌های صوتی",
  "marketplace.plugin.elevenlabs.description":
    "ElevenLabs به عامل‌ها اجازه می‌دهد متن را به گفتار تبدیل کنند، با صداها کار کنند، و عامل صوتی ElevenLabs و مکالمات آنها را ایجاد، آزمایش و بررسی کنند. صدای تولید شده به صورت لینک دانلود کوتاه مدت بازمی گردد. هر کاربر از طریق مرورگر وارد حساب ElevenLabs خود می‌شود و هر نسل از اعتبار آن حساب استفاده می‌کند.",
  "marketplace.plugin.elevenlabs.app":
    "متن به گفتار، صداها، و مدیریت عامل صوتی، از طریق سرور MCP ElevenLabs با ورود به سیستم مرورگر.",
  "marketplace.plugin.elevenlabs.prompt.speech":
    "این پاراگراف را با صدای آرام ElevenLabs بخوانید و صدا را به من بدهید.",
  "marketplace.plugin.elevenlabs.prompt.agents":
    "عامل صوتی ElevenLabs من و صدایی که هر کدام از آنها استفاده می‌کند را فهرست کنید.",
  "marketplace.plugin.elevenlabs.prompt.conversations": "ده مکالمه آخر عامل صدای پشتیبانی من را خلاصه کنید.",
  "marketplace.plugin.appleApps.tagline": "Mail، Calendar و موارد دیگر در Mac شما",
  "marketplace.plugin.appleApps.description":
    "Apple apps به عامل‌ها اجازه می‌دهد در این Mac از Mail، Calendar، Contacts، Reminders، Notes، Messages و Safari استفاده کنند. فقط در macOS کار می‌کند. OpenBot، سرور جامعه‌محور mcp-icloud را اجرا می‌کند که ساختهٔ Apple یا OpenBot نیست. سرور از راه AppleScript برنامه‌ها را در همین رایانه کنترل می‌کند و به حساب یا کلیدی نیاز ندارد. هنگام نصب، OpenBot می‌تواند برای دسترسی به همهٔ این برنامه‌ها یک‌جا از macOS اجازه بخواهد؛ برای هر برنامه یک پیام نمایش داده می‌شود. در غیر این صورت، macOS نخستین بار که عامل از برنامه‌ای استفاده کند اجازه می‌خواهد. برای تغییر این گزینه، System Settings › Privacy & Security › Automation را باز کنید. عامل‌ها می‌توانند ایمیل و iMessage بفرستند و رویدادها، مخاطبان و یادآورها را تغییر دهند یا حذف کنند؛ پس پیش از تأیید هر نوشتنی را بررسی کنید. داده‌هایی که ابزارها می‌خوانند، مانند متن ایمیل، به ارائه‌دهندهٔ مدل عامل فرستاده می‌شوند.",
  "marketplace.plugin.appleApps.app":
    "Mail، Calendar، Contacts، Reminders، Notes، Messages و Safari از راه سرور محلی mcp-icloud. نیازمند macOS و دسترسی Automation است.",
  "marketplace.plugin.appleApps.prompt.unread": "ایمیل‌های خوانده‌نشدهٔ امروز من در Apple Mail را خلاصه کن.",
  "marketplace.plugin.appleApps.prompt.today": "امروز و فردا چه چیزهایی در Apple Calendar من است؟",
  "marketplace.plugin.appleApps.prompt.schedule":
    "تازه‌ترین ایمیل دربارهٔ جلسهٔ پروژه را پیدا کن و جلسه را به تقویم من اضافه کن.",
  "marketplace.plugin.sentry.tagline": "خطاها و بررسی ازکارافتادگی‌ها",
  "marketplace.plugin.sentry.description":
    "Sentry به عامل‌ها اجازه می‌دهد خطاهای تازه را جست‌وجو کنند، پشتهٔ فراخوانی و نسخه‌های درگیر را بررسی کنند و خلاصه کنند که پس از انتشار چه چیزی خراب شد. هر کاربر از راه مرورگر به حساب Sentry خودش وارد می‌شود.",
  "marketplace.plugin.sentry.app":
    "جست‌وجوی خطا، بررسی مسئله و سلامت نسخه از راه سرور MCP مربوط به Sentry با ورود در مرورگر.",
  "marketplace.plugin.sentry.prompt.newErrors": "از زمان استقرار دیروز چه خطاهای تازه‌ای رخ داده‌اند؟",
  "marketplace.plugin.sentry.prompt.topCrash":
    "مهم‌ترین ازکارافتادگی در پروژهٔ موبایل را توضیح بده و علت احتمالی‌اش را بگو.",
  "marketplace.plugin.sentry.prompt.releaseHealth": "سلامت نسخهٔ کنونی در مقایسه با نسخهٔ قبلی چطور است؟",
  "marketplace.plugin.gitlab.tagline": "مسائل، درخواست‌های ادغام و خطوط لوله",
  "marketplace.plugin.gitlab.description":
    "GitLab به عامل‌ها اجازه می‌دهد پروژه‌ها را جستجو کنند، مسائل را بخوانند و ایجاد کنند، درخواست‌های ادغام را بررسی و به‌روزرسانی کنند، فایل‌های مخزن را بخوانند و commit‌ها را بخوانند و خطوط لوله CI و مشاغل را در GitLab.com بررسی کنند. هر کاربر از طریق مرورگر به حساب GitLab خود وارد می‌شود. Agentها همان مجوزهای کاربر را دریافت می‌کنند: آنها می‌توانند commit ها را فشار دهند، مسائل را تغییر دهند و درخواست‌های ادغام کنند و آنها را ادغام کنند. برای یک GitLab خود میزبان، یک سرور MCP با آدرس GitLab خود و به دنبال آن /api/v4/mcp در تنظیمات سرورهای MCP اضافه کنید و در آنجا وارد شوید.",
  "marketplace.plugin.gitlab.app":
    "پروژه‌ها، مسائل، درخواست‌های ادغام، مخازن و خطوط لوله CI، روی سرور MCP GitLab با ورود به سیستم مرورگر.",
  "marketplace.plugin.gitlab.prompt.reviewQueue": "کدام درخواست‌های ادغام منتظر بررسی من هستند؟",
  "marketplace.plugin.gitlab.prompt.failedPipeline": "چرا آخرین خط لوله در شاخه پیش فرض از کار افتاد؟",
  "marketplace.plugin.gitlab.prompt.newIssue":
    "برای ازکارافتادگی در صف همگام‌سازی، همراه با گام‌های بازتولید، یک مسئله ثبت کن.",
  "marketplace.plugin.vercel.tagline": "استقرارها، گزارش ساخت و پروژه‌ها",
  "marketplace.plugin.vercel.description":
    "Vercel به عامل‌ها اجازه می‌دهد پروژه‌ها و استقرارهای تازه را فهرست کنند، گزارش ساخت و زمان اجرا را بخوانند و دلیل شکست ساخت را پیدا کنند. هر کاربر از راه مرورگر به حساب Vercel خودش وارد می‌شود و گروه‌هایی را برمی‌گزیند که عامل‌ها بتوانند استفاده کنند. در این گروه‌ها، عامل‌ها همان دسترسی‌های حساب کاربر را دارند. همچنین می‌توانند متغیرهای محیطی، دامنه‌ها، رکوردهای DNS و استقرارها را تغییر دهند و دامنه بخرند.",
  "marketplace.plugin.vercel.app":
    "پروژه‌ها، استقرارها و گزارش ساخت و زمان اجرا از راه سرور MCP مربوط به Vercel با ورود در مرورگر.",
  "marketplace.plugin.vercel.prompt.failedBuild": "چرا آخرین استقرار محیط عملیاتی ناموفق شد؟",
  "marketplace.plugin.vercel.prompt.recentDeployments": "استقرارهای امروز و وضعیت هرکدام را فهرست کن.",
  "marketplace.plugin.vercel.prompt.runtimeErrors": "در یک ساعت گذشته کدام مسیرها خطای زمان اجرا داشته‌اند؟",
  "marketplace.plugin.cloudflare.tagline": "Workers، DNS، فضای ذخیره‌سازی و گزارش‌ها",
  "marketplace.plugin.cloudflare.description":
    "Cloudflare به عامل‌ها اجازه می‌دهد از راه API مربوط به Cloudflare، Workers، رکوردهای DNS، R2، D1 و KV را فهرست و مدیریت کنند، گزارش‌های Workers را جست‌وجو کنند و اسناد Cloudflare را بیابند. هر کاربر از راه مرورگر به حساب خودش وارد می‌شود. در صفحهٔ اجازهٔ Cloudflare، فقط‌خواندنی را انتخاب کنید: گزینهٔ پیش‌فرض Minimal به عامل‌ها اجازهٔ دیدن Workers، گزارش‌ها یا رکوردهای DNS را نمی‌دهد. با مجوز نوشتن، عامل‌ها می‌توانند Workers را مستقر و حذف کنند، رکوردهای DNS و تنظیمات دیگر حساب را تغییر دهند.",
  "marketplace.plugin.cloudflare.app":
    "Workers، DNS، ذخیره‌سازی و گزارش‌ها از راه سرور MCP مربوط به API کلادفلر با ورود در مرورگر.",
  "marketplace.plugin.cloudflare.prompt.workers": "کدام Workers در حساب Cloudflare من مستقر شده‌اند؟",
  "marketplace.plugin.cloudflare.prompt.errors": "در یک ساعت گذشته کدام Cloudflare Workers خطا ثبت کرده‌اند؟",
  "marketplace.plugin.cloudflare.prompt.dns": "رکوردهای DNS هر zone در حساب Cloudflare من را فهرست کن.",
  "marketplace.plugin.supabase.tagline": "پایگاه‌های داده، گزارش‌ها و توابع لبه‌ای",
  "marketplace.plugin.supabase.description":
    "Supabase به عامل‌ها اجازه می‌دهد پروژه‌ها را فهرست کنند، SQL اجرا کنند، شِمای جدول‌ها و گزارش‌ها را بخوانند، مشاوران امنیت و کارایی را بررسی کنند، توابع لبه‌ای و شاخه‌ها را مدیریت کنند و اسناد Supabase را بجویند. هر کاربر از راه مرورگر به حساب خودش وارد می‌شود و یک سازمان را انتخاب می‌کند. عامل‌ها دسترسی کامل دارند: می‌توانند با SQL داده‌ها را تغییر دهند یا حذف کنند، مهاجرت‌ها را اجرا کنند، توابع لبه‌ای را مستقر و پروژه‌ها را بسازند یا متوقف کنند.",
  "marketplace.plugin.supabase.app":
    "پایگاه‌های داده، گزارش‌ها و توابع لبه‌ای از راه سرور MCP مربوط به Supabase با ورود در مرورگر.",
  "marketplace.plugin.supabase.prompt.projects": "چه پروژه‌هایی در سازمان Supabase من وجود دارند؟",
  "marketplace.plugin.supabase.prompt.tables": "جدول‌ها و ستون‌های پایگاه دادهٔ Supabase من را فهرست کن.",
  "marketplace.plugin.supabase.prompt.errors": "پروژهٔ Supabase من در یک ساعت گذشته چه خطاهایی ثبت کرده است؟",
  "marketplace.plugin.context7.tagline": "مستندات به‌روز کتابخانه‌ها",
  "marketplace.plugin.context7.description":
    "Context7 مستندات و مرجع‌های API به‌روز کتابخانه‌ها و چارچوب‌ها را می‌گیرد تا پاسخ‌ها با نسخه‌ای هماهنگ باشند که پروژه واقعاً اجرا می‌کند. به حساب یا کلید نیاز ندارد.",
  "marketplace.plugin.context7.app": "جست‌وجوی مستندات به‌روز کتابخانه‌ها از راه سرور MCP مربوط به Context7، بدون ورود.",
  "marketplace.plugin.context7.prompt.apiCheck": "API کنونی فهرست‌های مجازی در این framework چیست؟",
  "marketplace.plugin.context7.prompt.migrate": "بین نسخه‌های v2 و v3 این router چه چیزی تغییر کرده است؟",
  "marketplace.plugin.context7.prompt.example": "نمونه‌ای به‌روز برای بارگذاری فایل با احراز هویت نشان بده.",
  "marketplace.plugin.stripe.tagline": "بررسی پرداخت و صورت‌حساب",
  "marketplace.plugin.stripe.description":
    "Stripe به عامل‌ها اجازه می‌دهد پرداخت‌ها، مشتریان و صورت‌حساب‌ها را در حسابی که کاربر واردشده به آن دسترسی دارد پیدا کنند و پیوندهای پرداخت را پیش‌نویس کنند. هر کاربر از راه مرورگر به حساب Stripe خودش وارد می‌شود.",
  "marketplace.plugin.stripe.app":
    "جست‌وجوی پرداخت، مشتری و صورت‌حساب از راه سرور MCP مربوط به Stripe با ورود در مرورگر.",
  "marketplace.plugin.stripe.prompt.payment": "این پرداخت را بررسی کن و توضیح بده چرا ناموفق شد.",
  "marketplace.plugin.stripe.prompt.customer": "صورت‌حساب‌ها و ماندهٔ پرداخت‌نشدهٔ این مشتری را خلاصه کن.",
  "marketplace.plugin.stripe.prompt.link": "برای طرح Pro با قیمت 49 در ماه، یک پیوند پرداخت پیش‌نویس کن.",
  "marketplace.plugin.revenuecat.tagline": "اشتراک‌ها، محصولات و دیوارهای پرداخت",
  "marketplace.plugin.revenuecat.description":
    "RevenueCat به عامل‌ها اجازه می‌دهد تنظیمات اشتراک‌های درون‌برنامه‌ای شما را بخوانند و تغییر دهند: برنامه‌ها، محصولات، حق‌دسترسی‌ها، پیشنهادها، بسته‌ها، دیوارهای پرداخت و آزمایش‌ها. عامل‌ها می‌توانند مشتریان و خریدهایشان را بیابند و نمودارها و سنجه‌ها را بخوانند. کلید مخفی API مربوط به RevenueCat در یک سرآیند Authorization قرار می‌گیرد و فقط به یک پروژه دسترسی دارد. با کلید فقط‌خواندنی، عامل‌ها فقط می‌خوانند. با کلید نوشتن می‌توانند محصول را برای بررسی به App Store بفرستند، به مشتری حق‌دسترسی بدهند و بسته‌ها، قواعد هدف‌گیری و هوک‌های وب را حذف کنند.",
  "marketplace.plugin.revenuecat.app":
    "محصول‌ها، حق‌دسترسی‌ها، پیشنهادها، دیوارهای پرداخت و سنجه‌ها از راه سرور MCP مربوط به RevenueCat با کلید مخفی API.",
  "marketplace.plugin.revenuecat.prompt.offerings": "پروژهٔ RevenueCat من چه پیشنهادها و بسته‌هایی دارد؟",
  "marketplace.plugin.revenuecat.prompt.revenue": "درآمد RevenueCat و اشتراک‌های فعال من در این ماه چه تغییری کرده‌اند؟",
  "marketplace.plugin.revenuecat.prompt.customer": "این مشتری RevenueCat چه دسترسی‌هایی دارد و چه زمانی منقضی می‌شوند؟",
  "marketplace.plugin.revenuecat.hint.apiKey":
    "در پیشخوان RevenueCat، کلیدهای API پروژه را باز کنید و یک کلید مخفی API بسازید. برای دیدن داده‌ها، کلید فقط‌خواندنی کافی است.",
  "marketplace.plugin.posthog.tagline": "تحلیل محصول و پرچم‌ها",
  "marketplace.plugin.posthog.description":
    "PostHog به عامل‌ها اجازه می‌دهد رویدادها و قیف‌ها را جست‌وجو کنند، پرچم‌های قابلیت را بررسی کنند و تغییرهای پس از انتشار را خلاصه کنند. کلید API شخصی از تنظیمات پروژه در یک سرآیند Authorization قرار می‌گیرد.",
  "marketplace.plugin.posthog.app":
    "دسترسی به رویدادها، قیف‌ها و پرچم‌های قابلیت از راه سرور MCP مربوط به PostHog با کلید API شخصی.",
  "marketplace.plugin.posthog.prompt.funnel": "قیف ثبت‌نام در 14 روز گذشته چه وضعی داشته است؟",
  "marketplace.plugin.posthog.prompt.flag": "کدام feature flagها برای این کاربر روشن‌اند؟",
  "marketplace.plugin.posthog.prompt.release": "آیا پس از انتشار هفتهٔ گذشته، فعال‌سازی تغییری کرده است؟",
  "marketplace.plugin.airtable.tagline": "پایگاه‌ها و رکوردها",
  "marketplace.plugin.airtable.description":
    "Airtable به عامل‌ها اجازه می‌دهد پایگاه‌ها را فهرست کنند، رکوردها را بخوانند و به‌روزرسانی کنند و محتوای جدول‌ها را خلاصه کنند. کلید API صفحهٔ حساب به‌عنوان یک متغیر محیطی به سرور محلی داده می‌شود.",
  "marketplace.plugin.airtable.app":
    "فهرست‌کردن پایگاه‌ها و دسترسی به رکوردها از راه سرور MCP محلی با کلید API مربوط به Airtable.",
  "marketplace.plugin.airtable.prompt.bases": "به کدام پایگاه‌های Airtable دسترسی دارم؟",
  "marketplace.plugin.airtable.prompt.records": "جدول رهگیری انتشار را خلاصه کن.",
  "marketplace.plugin.airtable.prompt.update": "قابلیت‌های منتشرشده را در پایگاه نقشهٔ راه به‌صورت انجام‌شده علامت بزن.",
  "marketplace.plugin.firecrawl.tagline": "استخراج وب و جست‌وجو",
  "marketplace.plugin.firecrawl.description":
    "Firecrawl به عامل‌ها اجازه می‌دهد صفحه‌ها را بخزند، داده‌های ساخت‌یافته استخراج کنند و از راه یک API در وب بگردند. کلید API پیشخوان Firecrawl به‌عنوان یک متغیر محیطی به سرور محلی داده می‌شود.",
  "marketplace.plugin.firecrawl.app":
    "خزش صفحه، استخراج داده و جست‌وجوی وب از راه سرور MCP محلی با کلید API مربوط به Firecrawl.",
  "marketplace.plugin.firecrawl.prompt.scrape": "جدول قیمت‌گذاری این صفحه را به‌صورت داده‌های ساختارمند استخراج کن.",
  "marketplace.plugin.firecrawl.prompt.research": "قیمت‌گذاری رقیبان را بررسی کن و صفحهٔ منبع هرکدام را ارجاع بده.",
  "marketplace.plugin.firecrawl.prompt.monitor": "این ماه چه چیزی در صفحهٔ changelog ما تغییر کرده است؟",
  "marketplace.plugin.braveSearch.tagline": "جست‌وجوی خصوصی وب",
  "marketplace.plugin.braveSearch.description":
    "Brave Search به عامل‌ها اجازه می‌دهد وب و نتیجه‌های محلی را بدون ردیابی جست‌وجو کنند. کلید API پیشخوان Brave Search API به‌عنوان یک متغیر محیطی به سرور محلی داده می‌شود.",
  "marketplace.plugin.braveSearch.app": "جست‌وجوی وب و محلی از راه سرور MCP محلی با کلید API مربوط به Brave.",
  "marketplace.plugin.braveSearch.prompt.search": "منتقدان دربارهٔ این نسخهٔ framework چه می‌گویند؟",
  "marketplace.plugin.braveSearch.prompt.news": "اعلامیه‌های امروز در این حوزهٔ محصول را پیدا کن.",
  "marketplace.plugin.braveSearch.prompt.compare": "این دو فروشنده را با ارجاع به منابع مقایسه کن.",
  "marketplace.plugin.obsidian.tagline": "یادداشت‌ها در خزانهٔ شما",
  "marketplace.plugin.obsidian.description":
    "Obsidian به عامل‌ها اجازه می‌دهد یادداشت‌های خزانهٔ شما را بجویند، بخوانند و بنویسند تا خزانه حافظه‌شان باشد. سرور محلی به افزونهٔ Local REST API در برنامهٔ Obsidian همین رایانه وصل می‌شود. کلید API افزونه به‌عنوان یک متغیر محیطی به سرور محلی داده می‌شود. وقتی عامل‌ها از آن استفاده می‌کنند، Obsidian را باز نگه دارید.",
  "marketplace.plugin.obsidian.app":
    "جست‌وجو، خواندن و ویرایش یادداشت از راه سرور MCP محلی با کلید افزونهٔ Local REST API.",
  "marketplace.plugin.obsidian.prompt.recall": "یادداشت‌هایم دربارهٔ تصمیم‌های این پروژه چه می‌گویند؟",
  "marketplace.plugin.obsidian.prompt.save": "این تصمیم را به‌صورت یادداشتی تازه در خزانه‌ام ذخیره کن.",
  "marketplace.plugin.obsidian.prompt.log": "خلاصهٔ کارهای امروز را به یادداشت «گزارش کار» من اضافه کن.",
  "marketplace.plugin.obsidian.hint.apiKey":
    "در Obsidian، تنظیمات > Local REST API را باز کنید و کلید API را کپی کنید.",
  "marketplace.plugin.resend.tagline": "ایمیل تراکنشی",
  "marketplace.plugin.resend.description":
    "Resend به عامل‌ها اجازه می‌دهد از راه یک API ایمیل تراکنشی بفرستند و وضعیت تحویل را بررسی کنند. کلید API پیشخوان Resend به‌عنوان یک متغیر محیطی به سرور محلی داده می‌شود.",
  "marketplace.plugin.resend.app": "ارسال ایمیل و بررسی تحویل از راه سرور MCP محلی با کلید API مربوط به Resend.",
  "marketplace.plugin.resend.prompt.send": "پیش‌نویس اعلام رونمایی را برای فهرست بتا بفرست.",
  "marketplace.plugin.resend.prompt.status": "آیا ایمیل صورت‌حساب به مشتری رسیده است؟",
  "marketplace.plugin.resend.prompt.template": "برای جریان تازه، پیش‌نویس ایمیل بازنشانی گذرواژه را بنویس.",
  "marketplace.plugin.omnisend.tagline": "بازاریابی ایمیل و پیامک",
  "marketplace.plugin.omnisend.description":
    "Omnisend به عامل‌ها اجازه می‌دهد گزارش‌های کمپین و فرم را بخوانند، مخاطبین و بخش‌ها را بیابند و کمپین‌ها، اتوماسیون‌ها، قالب‌های ایمیل، فرم‌ها و محصولات را ایجاد و ویرایش کنند. هر کاربر با یک کلید API از حساب Omnisend خود متصل می‌شود. عامل‌ها می‌توانند کاری را که کلید اجازه می‌دهد انجام دهند، که می‌تواند شامل ارسال کمپین‌ها و حذف داده‌ها باشد.",
  "marketplace.plugin.omnisend.app":
    "کمپین‌ها، اتوماسیون‌ها، مخاطبین، بخش‌ها، فرم‌ها و گزارش‌ها، روی سرور MCP Omnisend با یک کلید API.",
  "marketplace.plugin.omnisend.prompt.lastCampaign": "عملکرد کمپین‌های هفته گذشته در مقایسه با هفته قبل چگونه بود؟",
  "marketplace.plugin.omnisend.prompt.segment": "چند مخاطب در بخش VIP وجود دارد و در این ماه چگونه تغییر کرد؟",
  "marketplace.plugin.omnisend.prompt.draftCampaign": "یک کمپین برای مجموعه جدید تهیه کنید، اما آن را ارسال نکنید.",
  "marketplace.plugin.postiz.tagline": "زمان‌بندی شبکه‌های اجتماعی",
  "marketplace.plugin.omnisend.hint.apiKey":
    "در Omnisend، تنظیمات فروشگاه > کلیدهای API را باز کنید و یک کلید ایجاد کنید.",
  "marketplace.plugin.postiz.description":
    "Postiz به عامل‌ها اجازه می‌دهد کانال‌های رسانه‌های اجتماعی شما را فهرست کنند و پست‌ها را در بیش از 30 شبکه مانند X، LinkedIn، Instagram و TikTok پیش نویس، برنامه ریزی و منتشر کنند. عامل‌ها همچنین می‌توانند رسانه‌ها را آپلود کنند و تصاویر و ویدیوهای هوش مصنوعی بسازند. از طریق مرورگر وارد حساب Postiz خود شوید یا کلید API را از تنظیمات › برنامه‌نویسان در Postiz جای‌گذاری کنید. همه برنامه‌های ابری Postiz شامل دسترسی API هستند. عامل‌ها می‌توانند بلافاصله یک پست را منتشر کنند، بنابراین قبل از تأیید هر پست را بررسی کنید.",
  "marketplace.plugin.postiz.app":
    "کانال‌ها، پیش‌نویس‌ها، پست‌های زمان‌بندی‌شده و رسانه‌ها، روی سرور MCP Postiz با ورود به سیستم مرورگر یا کلید API.",
  "marketplace.plugin.postiz.prompt.channels": "کدام کانال‌های رسانه‌های اجتماعی به Postiz متصل هستند؟",
  "marketplace.plugin.postiz.prompt.week": "کدام پست برای هفته آینده برنامه ریزی شده است؟",
  "marketplace.plugin.postiz.prompt.draft":
    "یک پست لینکدین در مورد نسخه جدید ما تهیه کنید، اما آن را برنامه ریزی نکنید.",
  "marketplace.plugin.trypost.tagline": "زمان‌بندی شبکه‌های اجتماعی",
  "marketplace.plugin.trypost.description":
    "TryPost به عامل‌ها اجازه می‌دهد کانال‌های متصل شما را فهرست کنند و پست‌ها را در X، LinkedIn، Instagram، Facebook، TikTok، YouTube، Threads، Bluesky، Mastodon، Pinterest و موارد دیگر پیش‌نویس، زمان‌بندی، صف‌بندی و انتشار دهند. عامل‌ها همچنین می‌توانند تجزیه و تحلیل‌ها را بخوانند، ایده‌ها و تأییدیه‌ها را مدیریت کنند و زمان ارسال پست را تعیین کنند. از طریق مرورگر وارد حساب TryPost خود شوید و یک فضای کاری انتخاب کنید. عامل‌ها می‌توانند بلافاصله یک پست را منتشر کنند، بنابراین قبل از تأیید هر پست را بررسی کنید.",
  "marketplace.plugin.trypost.app":
    "کانال‌ها، پست‌ها، صف‌ها، ایده‌ها و تحلیل‌ها، روی سرور MCP TryPost با ورود به سیستم مرورگر.",
  "marketplace.plugin.trypost.prompt.week": "کدام پست برای این هفته برنامه ریزی شده است؟",
  "marketplace.plugin.trypost.prompt.draft":
    "یک پست لینکدین در مورد نسخه جدید ما تهیه کنید، اما آن را برنامه ریزی نکنید.",
  "marketplace.plugin.trypost.prompt.analytics": "کدام یک از پست‌های ماه گذشته من بیشترین تعامل را داشت؟",
  "marketplace.plugin.composio.tagline": "Gmail، Slack، GitHub و بیش از 1000 برنامه دیگر",
  "marketplace.plugin.composio.description":
    "Composio عامل شما را از طریق یک سرور MCP به Gmail، Slack، GitHub و بیش از 1000 برنامه دیگر متصل می‌کند. با حساب Composio خود وارد شوید. هنگامی که یک عامل به یک برنامه نیاز دارد، از شما می‌خواهد که آن برنامه را متصل کنید.",
  "marketplace.plugin.composio.app":
    "برنامه هایی که در حساب Composio خود وصل می‌کنید. یک عامل از شما می‌خواهد که برنامه‌ای را در صورت نیاز به آن متصل کنید.",
  "marketplace.plugin.composio.prompt.inbox":
    "ایمیل‌های خوانده‌نشده‌ام را خلاصه کن و برای موارد فوری پیش‌نویس پاسخ آماده کن.",
  "marketplace.plugin.composio.prompt.handoff": "خلاصه‌ای از این درخواست ادغام را در کانال تیممان منتشر کن.",
  "marketplace.plugin.composio.prompt.apps": "از راه Composio به کدام برنامه‌ها و اقدام‌ها دسترسی داری؟",
  "marketplace.plugin.composio.hint.apiKey":
    "از کلید Composio Connect که با ck_ شروع می‌شود استفاده کنید. آن را در حساب Composio خود، در تنظیمات > Sessions & API Key پیدا کنید. کلید پروژه ای که با ak_ شروع می‌شود در اینجا کار نمی‌کند، زیرا به آدرس جلسه خود نیاز دارد.",
  "marketplace.plugin.neon.tagline": "پروژه‌های Postgres، شاخه‌ها و مهاجرت‌ها",
  "marketplace.plugin.neon.description":
    "Neon به عامل‌ها اجازه می‌دهد پروژه‌ها و شاخه‌ها را فهرست کنند، SQL اجرا کنند، شِمای جدول‌ها را بخوانند، تغییرهای شِما را در شاخهٔ موقت بیازمایند، پرس‌وجوهای کند را بیابند و اسناد Neon را جست‌وجو کنند. هر کاربر از راه مرورگر به حساب خودش وارد می‌شود و هنگام اجازه‌دادن می‌تواند دسترسی فقط‌خواندنی برگزیند. با دسترسی کامل، عامل‌ها می‌توانند با SQL داده‌ها را تغییر دهند یا حذف کنند و شاخه‌ها، پایگاه‌های داده و پروژه‌ها را بسازند، بازنشانی یا حذف کنند. Neon سرور MCP خود را برای توسعه و آزمایش پیشنهاد می‌کند، نه پایگاه‌های دادهٔ عملیاتی.",
  "marketplace.plugin.neon.app":
    "پروژه‌های Postgres، شاخه‌ها، SQL و مهاجرت‌ها از راه سرور MCP مربوط به Neon با ورود در مرورگر.",
  "marketplace.plugin.neon.prompt.projects": "در حساب Neon من چه پروژه‌ها و شاخه‌هایی وجود دارند؟",
  "marketplace.plugin.neon.prompt.slowQueries": "کدام پرس‌وجوها در پایگاه Neon من از همه کندترند و چرا؟",
  "marketplace.plugin.neon.prompt.migration":
    "در یک شاخهٔ موقت روی جدول orders نمایه اضافه کن و پیش از اعمال، نتیجه را نشانم بده.",
  "marketplace.plugin.prisma.tagline": "پایگاه‌های دادهٔ Postgres، پشتیبان‌ها و برنامه‌های Compute",
  "marketplace.plugin.prisma.description":
    "Prisma به عامل‌ها اجازه می‌دهد پایگاه‌های دادهٔ Prisma Postgres را فهرست و بسازند، شِماها را بخوانند، SQL اجرا کنند، پشتیبان‌ها را فهرست و در پایگاه تازه بازیابی کنند، مخزن‌های Object Storage را مدیریت کنند، ساخت‌ها و گزارش‌های Compute را بخوانند و اسناد Prisma را جست‌وجو کنند. هر کاربر از راه مرورگر به حساب Prisma خودش وارد می‌شود و فضای کاری برمی‌گزیند. عامل‌ها دسترسی کامل دارند: می‌توانند با SQL داده‌ها را تغییر دهند یا حذف کنند، شِماها را به‌روزرسانی کنند، پایگاه‌های داده و مخزن‌ها را حذف کنند و استقرارهای Compute را متوقف، بازگردانی یا حذف کنند.",
  "marketplace.plugin.prisma.app":
    "پایگاه‌های داده، SQL، پشتیبان‌ها و برنامه‌های Compute از راه سرور MCP مربوط به Prisma با ورود در مرورگر.",
  "marketplace.plugin.prisma.prompt.databases": "در فضای کاری Prisma من چه پایگاه‌های داده‌ای وجود دارند؟",
  "marketplace.plugin.prisma.prompt.backups": "همهٔ نسخه‌های پشتیبان موجود از پایگاه داده‌ام را نشان بده.",
  "marketplace.plugin.prisma.prompt.logs": "گزارش‌های زمان اجرای آخرین استقرار Compute من را نشان بده.",
  "marketplace.plugin.netlify.tagline": "پروژه‌ها، استقرارها و گزارش درخواست‌ها",
  "marketplace.plugin.netlify.description":
    "Netlify به عامل‌ها اجازه می‌دهد پروژه‌ها و استقرارها را فهرست کنند، گزارش درخواست‌های لبه‌ای را بخوانند، پروژه بسازند و کد را در پروژهٔ موجود مستقر کنند. هر کاربر از راه مرورگر به حساب Netlify خودش وارد می‌شود. عامل‌ها همان دسترسی‌های حساب کاربر را دارند: می‌توانند متغیرهای محیطی، فرم‌ها و دسترسی بازدیدکنندگان را تغییر دهند، افزونه نصب یا حذف کنند و داده‌های فرم و متغیرهای محیطی را حذف کنند.",
  "marketplace.plugin.netlify.app":
    "پروژه‌ها، استقرارها، گزارش درخواست و تنظیمات سایت از راه سرور MCP مربوط به Netlify با ورود در مرورگر.",
  "marketplace.plugin.netlify.prompt.latestDeploy": "وضعیت آخرین استقرار هر یک از پروژه‌های Netlify من چیست؟",
  "marketplace.plugin.netlify.prompt.errors": "در یک روز گذشته کدام نشانی‌های سایت من خطای سرور برگردانده‌اند؟",
  "marketplace.plugin.netlify.prompt.deploy": "این پوشه را در پروژهٔ Netlify موجود من مستقر کن.",
  "marketplace.plugin.railway.tagline": "پروژه‌ها، سرویس‌ها و استقرارها",
  "marketplace.plugin.railway.description":
    "Railway به عامل‌ها اجازه می‌دهد پروژه‌ها و سرویس‌ها را فهرست کنند، پروژه بسازند، سرویس‌ها را دوباره مستقر و پرچم‌های قابلیت را مدیریت کنند. همچنین عامل‌ها می‌توانند کارهای چندمرحله‌ای را به عامل Railway بسپارند تا گزارش‌ها را بخواند، دلیل شکست استقرار را پیدا کند، سرویس بسازد و متغیرها را تنظیم کند. هر کاربر از راه مرورگر به حساب خودش وارد می‌شود و فضاهای کاری و پروژه‌های در دسترس عامل‌ها را انتخاب می‌کند. عامل‌ها در این پروژه‌ها دسترسی کامل دارند: می‌توانند تغییرهای آماده را مستقر کنند، پرچم‌های قابلیت را حذف کنند و سرویس‌ها، متغیرها، پایگاه‌های داده و شبکه را از راه عامل Railway تغییر دهند.",
  "marketplace.plugin.railway.app": "پروژه‌ها، سرویس‌ها و استقرارها از راه سرور MCP مربوط به Railway با ورود در مرورگر.",
  "marketplace.plugin.railway.prompt.projects": "در فضای کاری Railway من چه پروژه‌ها و سرویس‌هایی وجود دارند؟",
  "marketplace.plugin.railway.prompt.crash": "چرا سرویس بک‌اند من در Railway هنگام استقرار از کار می‌افتد؟",
  "marketplace.plugin.railway.prompt.redeploy": "سرویس API را در پروژهٔ Railway من دوباره مستقر کن.",
  "marketplace.plugin.render.tagline": "سرویس‌ها، استقرارها و گزارش‌ها",
  "marketplace.plugin.render.description":
    "Render به عامل‌ها اجازه می‌دهد فضاهای کاری و سرویس‌ها را فهرست کنند، گزارش‌ها، رویدادها و سنجه‌ها را بخوانند، تاریخچهٔ استقرار را ببینند، استقرار را آغاز کنند و SQL فقط‌خواندنی روی Render Postgres اجرا کنند. کلید API مربوط به Render در یک سرآیند Authorization قرار می‌گیرد و به همهٔ فضاهای کاری حساب دسترسی دارد. عامل‌ها می‌توانند سرویس وب، سایت ایستا، کار روتین، پایگاه دادهٔ Postgres و نمونهٔ Key Value بسازند که ممکن است هزینه داشته باشد؛ همچنین می‌توانند متغیرهای محیطی سرویس را جایگزین کنند. سرور نمی‌تواند منبعی را حذف کند.",
  "marketplace.plugin.render.app": "سرویس‌ها، استقرارها، گزارش‌ها و سنجه‌ها از راه سرور MCP مربوط به Render با کلید API.",
  "marketplace.plugin.render.prompt.services": "در فضای کاری Render من چه سرویس‌هایی وجود دارند؟",
  "marketplace.plugin.render.prompt.logs": "سرویس وب Render من در یک ساعت گذشته چه خطاهایی ثبت کرده است؟",
  "marketplace.plugin.render.prompt.deploy": "چرا آخرین استقرار سرویس Render من ناموفق شد؟",
  "marketplace.plugin.atlassian.tagline": "آیتم‌های کاری Jira و صفحه‌های Confluence",
  "marketplace.plugin.atlassian.description":
    "Atlassian به عامل‌ها اجازه می‌دهد آیتم‌های کاری Jira، صفحه‌های Confluence و درخواست‌های ادغام Bitbucket را جست‌وجو و بخوانند و آیتم‌های کاری، صفحه‌ها و نظرها را بسازند یا به‌روزرسانی کنند. هر کاربر از راه مرورگر به حساب خودش وارد و دسترسی را در صفحهٔ موافقت تأیید می‌کند. عامل‌ها همان مجوزهای کاربر را دارند: می‌توانند آیتم‌ها و صفحه‌ها را تغییر دهند، مجوز صفحه را عوض کنند و درخواست ادغام را ادغام کنند. ابزارهای حذف دادهٔ Jira تا وقتی مدیر سازمان آن‌ها را روشن نکند غیرفعال‌اند. هر فراخوانی ابزار از اعتبار Rovo استفاده می‌کند.",
  "marketplace.plugin.atlassian.app":
    "Jira، Confluence و Bitbucket از راه سرور MCP مربوط به Atlassian با ورود در مرورگر.",
  "marketplace.plugin.atlassian.prompt.assigned": "کدام آیتم‌های کاری باز Jira به من واگذار شده‌اند؟",
  "marketplace.plugin.atlassian.prompt.releasePage": "صفحهٔ Confluence دربارهٔ فرایند انتشارمان را پیدا و خلاصه کن.",
  "marketplace.plugin.atlassian.prompt.newItem": "برای اشکال ورود به Jira یک آیتم کاری همراه با گام‌های بازتولید بساز.",
  "marketplace.plugin.todoist.tagline": "کارها، پروژه‌ها و یادآورها",
  "marketplace.plugin.todoist.description":
    "Todoist به عامل‌ها اجازه می‌دهد کارها را بر پایهٔ تاریخ، متن، برچسب یا پالایه پیدا کنند، کار بیفزایند یا زمان‌بندی دوباره کنند و پروژه‌ها، بخش‌ها، برچسب‌ها، نظرها و یادآورها را مدیریت کنند. هر کاربر از راه مرورگر به حساب Todoist خودش وارد می‌شود. عامل‌ها دسترسی خواندن و نوشتن دارند: می‌توانند کارها، پروژه‌ها و موارد دیگر را تغییر دهند، کامل کنند و حذف کنند.",
  "marketplace.plugin.todoist.app": "کارها، پروژه‌ها و یادآورها از راه سرور MCP مربوط به Todoist با ورود در مرورگر.",
  "marketplace.plugin.todoist.prompt.today": "کدام کارهای Todoist باید امروز انجام شوند؟",
  "marketplace.plugin.todoist.prompt.capture": "این موارد اقدام را به صندوق ورودی Todoist من اضافه کن.",
  "marketplace.plugin.todoist.prompt.overdue": "کارهای عقب‌افتادهٔ Todoist من را به فردا منتقل کن.",
  "marketplace.plugin.ticktick.tagline": "کارها، فهرست‌ها، عادت‌ها و تمرکز",
  "marketplace.plugin.ticktick.description":
    "TickTick به عامل‌ها اجازه می‌دهد کارها را جست‌وجو و پالایه کنند، کار بیفزایند و به‌روزرسانی کنند و فهرست‌ها، بخش‌ها، پوشه‌ها، برچسب‌ها و نظرها را مدیریت کنند. عامل‌ها همچنین می‌توانند عادت‌ها و سابقهٔ تمرکز را بخوانند و تغییر دهند و رویدادهای تقویم‌های وصل‌شده به TickTick را بخوانند. هر کاربر از راه مرورگر به حساب خودش وارد می‌شود. عامل‌ها دسترسی خواندن و نوشتن دارند: می‌توانند کارها را کامل، جابه‌جا و حذف کنند و برچسب‌ها و سابقهٔ تمرکز را حذف کنند.",
  "marketplace.plugin.ticktick.app":
    "کارها، فهرست‌ها، عادت‌ها و سابقهٔ تمرکز از راه سرور MCP مربوط به TickTick با ورود در مرورگر.",
  "marketplace.plugin.ticktick.prompt.today": "کدام کارهای TickTick باید امروز انجام شوند؟",
  "marketplace.plugin.ticktick.prompt.capture": "این موارد اقدام را به صندوق ورودی TickTick من اضافه کن.",
  "marketplace.plugin.ticktick.prompt.week": "کدام کارهای TickTick را هفتهٔ گذشته کامل کردم؟",
  "marketplace.plugin.trello.tagline": "تابلوها، فهرست‌ها و کارت‌ها",
  "marketplace.plugin.trello.description":
    "Trello به عامل‌ها اجازه می‌دهد تابلوها، فهرست‌ها، کارت‌ها، چک‌فهرست‌ها و نظرها را جست‌وجو و بخوانند؛ تابلو و کارت بسازند؛ فهرست و کارت جابه‌جا کنند؛ کارت را انجام‌شده علامت بزنند و چک‌فهرست، نظر و برچسب بیفزایند. عامل‌ها همچنین می‌توانند کارت‌های صندوق ورودی Trello کاربر را بخوانند و اضافه کنند و رویدادهای Planner را بخوانند که ممکن است از تقویم متصل Google یا Outlook آمده باشند. هر کاربر از راه مرورگر وارد حساب خودش می‌شود و فضاهای کاری را در صفحهٔ موافقت برمی‌گزیند. عامل‌ها در این فضاها همان مجوزهای کاربر را دارند. آن‌ها می‌توانند کارت‌ها و فهرست‌ها را بایگانی کنند، اما سرور چیزی را برای همیشه حذف نمی‌کند.",
  "marketplace.plugin.trello.app": "تابلوها، فهرست‌ها و کارت‌ها از راه سرور MCP مربوط به Trello با ورود در مرورگر.",
  "marketplace.plugin.trello.prompt.myCards": "کدام کارت‌های Trello به من واگذار شده‌اند؟",
  "marketplace.plugin.trello.prompt.board": "کارهای در جریان در برد Trello من را خلاصه کن.",
  "marketplace.plugin.trello.prompt.newCards": "این موارد اقدام را به‌شکل کارت در برد Trello من اضافه کن.",
  "marketplace.plugin.gmail.tagline": "جست‌وجوی ایمیل، پیش‌نویس‌ها و برچسب‌ها",
  "marketplace.plugin.gmail.description":
    "Gmail به عامل‌ها اجازه می‌دهد رشته‌ها و پیام‌های ایمیل را جستجو و بخوانند، پیش‌نویس بنویسند، برچسب‌ها را اضافه و حذف کنند، برچسب‌ها ایجاد کنند، ایمیل‌ها را به سطل زباله و به عقب منتقل کنند و ایمیل را به‌عنوان هرزنامه علامت‌گذاری کنند. یک عامل فقط با تایید ایمیل می‌فرستد: یک پیش نویس می‌نویسد، OpenBot گیرندگان، موضوع و متن را نشان می‌دهد، و ایمیل فقط زمانی ارسال می‌شود که صاحب سرور یا یک مدیر Send را فشار دهد. عامل‌ها نمی‌توانند ایمیل را برای همیشه حذف کنند. این سرور رسمی Gmail MCP Google است که در پیش‌نمایش برنامه‌نویس قرار دارد. هر کاربر از طریق مرورگر وارد حساب Google خود می‌شود و دسترسی به صفحه رضایت Google را تأیید می‌کند. OpenBot برنامه ورود به سیستم گوگل خود را دارد، بنابراین کاربر Google Cloud را راه اندازی نمی‌کند. ایمیلی از شخص دیگری می‌تواند حاوی دستورالعمل‌هایی برای عامل باشد، بنابراین بررسی کنید که عامل پس از خواندن ایمیل‌های غیرقابل اعتماد چه می‌کند.",
  "marketplace.plugin.gmail.app":
    "جستجوی ایمیل، پیش‌نویس‌ها، برچسب‌ها و سطل زباله، از طریق سرور Gmail MCP Google با ورود به سیستم مرورگر.",
  "marketplace.plugin.gmail.prompt.unread": "ایمیل خوانده نشده امروز من را خلاصه کنید.",
  "marketplace.plugin.gmail.prompt.thread":
    "خبرنامه‌های خوانده نشده این هفته را به عنوان خبرنامه برچسب بزنید و آنها را به سطل زباله منتقل کنید.",
  "marketplace.plugin.gmail.prompt.draft": "یک پیش نویس پاسخ به آخرین ایمیل مدیر من بنویسید.",
  "marketplace.plugin.googleDrive.tagline": "جست‌وجو، خواندن و افزودن فایل",
  "marketplace.plugin.googleDrive.description":
    "Google Drive به عامل‌ها اجازه می‌دهد فایل‌ها را جستجو کنند، فایل‌های اخیر را فهرست کنند، محتوای فایل و جزئیات را بخوانند، ببینند چه کسی به یک فایل دسترسی دارد، و فایل‌ها را ایجاد و کپی کند. عامل‌ها می‌توانند تمام فایل هایی را که کاربر می‌تواند باز کند بخواند. آنها می‌توانند فایل ایجاد کنند و هر فایلی را که می‌توانند بخوانند کپی کنند. سرور Google Drive هیچ ابزاری برای تغییر، جابجایی یا حذف فایل ندارد. این سرور رسمی Drive MCP Google است که در پیش‌نمایش برنامه‌نویس قرار دارد. هر کاربر از طریق مرورگر وارد حساب Google خود می‌شود و دسترسی به صفحه رضایت Google را تأیید می‌کند. OpenBot برنامه ورود به سیستم گوگل خود را دارد، بنابراین کاربر Google Cloud را راه اندازی نمی‌کند. فایلی از شخص دیگری می‌تواند حاوی دستورالعمل‌هایی برای عامل باشد، بنابراین بررسی کنید که عامل پس از خواندن یک فایل نامعتبر چه کاری انجام می‌دهد.",
  "marketplace.plugin.googleDrive.app":
    "جستجو، خواندن و ایجاد فایل، از طریق سرور MCP Google Drive با ورود به سیستم مرورگر.",
  "marketplace.plugin.googleDrive.prompt.find": "طرح بازاریابی را در Google Drive من پیدا کنید و آن را خلاصه کنید.",
  "marketplace.plugin.googleDrive.prompt.recent": "فایل هایی را که اخیراً در Google Drive استفاده کرده ام فهرست کنید.",
  "marketplace.plugin.googleDrive.prompt.access": "یک کپی از فایل بودجه در Google Drive من برای سال آینده تهیه کنید.",
  "marketplace.plugin.googleDocs.tagline": "خواندن و ویرایش اسناد",
  "marketplace.plugin.googleDocs.description":
    "Google Docs به عامل‌ها اجازه می‌دهد اسناد را بخوانند و محتوای آنها را تغییر دهند. عامل‌ها می‌توانند تمام اسنادی را که کاربر می‌تواند باز کند بخوانند و اسنادی را که کاربر می‌تواند ویرایش کند را ویرایش کنند. این سرور رسمی Google Docs MCP است که در پیش‌نمایش برنامه‌نویس قرار دارد. هر کاربر از طریق مرورگر وارد حساب Google خود می‌شود و دسترسی به صفحه رضایت Google را تأیید می‌کند. OpenBot برنامه ورود به سیستم گوگل خود را دارد، بنابراین کاربر Google Cloud را راه اندازی نمی‌کند. سندی از شخص دیگری می‌تواند حاوی دستورالعمل‌هایی برای عامل باشد، بنابراین بررسی کنید که عامل پس از خواندن یک سند غیرقابل اعتماد چه می‌کند.",
  "marketplace.plugin.googleDocs.app": "خواندن و ویرایش سند، از طریق سرور MCP Docs Google با ورود به سیستم مرورگر.",
  "marketplace.plugin.googleDocs.prompt.summarize": "سوالات باز را در سند طرح راه اندازی من خلاصه کنید.",
  "marketplace.plugin.googleDocs.prompt.edit": "یک خلاصه کوتاه در بالای سند یادداشت‌های جلسه من اضافه کنید.",
  "marketplace.plugin.googleDocs.prompt.review": "جملات نامشخص را در سند پیشنهاد پروژه من پیدا کنید.",
  "marketplace.plugin.googleSheets.tagline": "خواندن و به‌روزرسانی صفحه‌های گسترده",
  "marketplace.plugin.googleSheets.description":
    "Google Sheets به عامل‌ها اجازه می‌دهد صفحات گسترده و مقادیر سلول را بخوانند، مقادیر و فرمول‌ها را بنویسند، سطرها و ستون‌ها را اضافه کنند و صفحات گسترده را تغییر دهند. عامل‌ها می‌توانند همه صفحات گسترده ای را که کاربر می‌تواند باز کند بخوانند و صفحات گسترده ای را که کاربر می‌تواند ویرایش کند تغییر دهند. این سرور رسمی Google Sheets MCP است که در پیش‌نمایش برنامه‌نویس قرار دارد. هر کاربر از طریق مرورگر وارد حساب Google خود می‌شود و دسترسی به صفحه رضایت Google را تأیید می‌کند. OpenBot برنامه ورود به سیستم گوگل خود را دارد، بنابراین کاربر Google Cloud را راه اندازی نمی‌کند. صفحه‌گسترده شخص دیگری می‌تواند حاوی دستورالعمل‌هایی برای عامل باشد، بنابراین بررسی کنید که عامل پس از خواندن صفحه‌گسترده غیرقابل اعتماد چه می‌کند.",
  "marketplace.plugin.googleSheets.app":
    "مقادیر، فرمول‌ها و به‌روزرسانی‌های صفحه‌گسترده، روی سرور MCP Sheets Google با ورود به سیستم مرورگر.",
  "marketplace.plugin.googleSheets.prompt.summarize": "مجموع را در صفحه گسترده بودجه من خلاصه کنید.",
  "marketplace.plugin.googleSheets.prompt.addRows":
    "این هزینه‌ها را به عنوان ردیف‌های جدید به صفحه گسترده هزینه‌های من اضافه کنید.",
  "marketplace.plugin.googleSheets.prompt.formula": "یک ستون با مجموع هر ردیف به صفحه گسترده فروش من اضافه کنید.",
  "marketplace.plugin.googleSlides.tagline": "خواندن و ویرایش ارائه‌ها",
  "marketplace.plugin.googleSlides.description":
    "Google Slides به عامل‌ها اجازه می‌دهد ارائه‌ها، اسلایدها و تصاویر کوچک اسلایدها را بخوانند و محتوای ارائه را تغییر دهند: اسلایدها، متن، اشکال و تصاویر را اضافه، تغییر و حذف کنید. عامل‌ها می‌توانند تمام ارائه هایی را که کاربر می‌تواند باز کند، بخوانند و ارائه هایی را که کاربر می‌تواند ویرایش کند، ویرایش کنند. سرور اسلایدهای Google هیچ ابزاری برای ایجاد یا حذف ارائه ندارد. این سرور رسمی Google Slides MCP است که در پیش‌نمایش برنامه‌نویس قرار دارد. هر کاربر از طریق مرورگر وارد حساب Google خود می‌شود و دسترسی به صفحه رضایت Google را تأیید می‌کند. OpenBot برنامه ورود به سیستم گوگل خود را دارد، بنابراین کاربر Google Cloud را راه اندازی نمی‌کند. ارائه‌ای از شخص دیگری می‌تواند حاوی دستورالعمل‌هایی برای عامل باشد، بنابراین بررسی کنید که عامل پس از خواندن یک ارائه غیرقابل اعتماد چه می‌کند.",
  "marketplace.plugin.googleSlides.app":
    "خواندن و ویرایش ارائه، از طریق سرور MCP Slides Google با ورود به سیستم مرورگر.",
  "marketplace.plugin.googleSlides.prompt.summary": "اسلاید به اسلاید ارائه مرور سه ماهه من را خلاصه کنید.",
  "marketplace.plugin.googleSlides.prompt.agenda":
    "یک اسلاید دستور کار بعد از اسلاید عنوان ارائه جلسه تیم من اضافه کنید.",
  "marketplace.plugin.googleSlides.prompt.typos": "اشتباهات املایی را در ارائه معرفی محصول من پیدا کرده و برطرف کنید.",
  "marketplace.plugin.googleCalendar.tagline": "رویدادها، تقویم‌ها و وقت‌های آزاد",
  "marketplace.plugin.googleCalendar.description":
    "Google Calendar به عامل‌ها اجازه می‌دهد تقویم‌ها را فهرست کنند، رویدادها را بخوانند و جستجو کنند، زمان‌هایی را که افراد آزاد هستند را بیابند، رویدادها را ایجاد، تغییر و حذف کنند و به دعوت‌ها پاسخ دهند. این سرور رسمی تقویم Google MCP است که در پیش‌نمایش برنامه‌نویس قرار دارد. هر کاربر از طریق مرورگر وارد حساب Google خود می‌شود و دسترسی به صفحه رضایت Google را تأیید می‌کند. OpenBot برنامه ورود به سیستم گوگل خود را دارد، بنابراین کاربر Google Cloud را راه اندازی نمی‌کند. رویدادی از شخص دیگری می‌تواند حاوی دستورالعمل‌هایی برای عامل باشد، بنابراین بررسی کنید که عامل پس از خواندن یک رویداد غیرقابل اعتماد چه می‌کند.",
  "marketplace.plugin.googleCalendar.app":
    "تقویم‌ها، رویدادها و اوقات فراغت، از طریق سرور MCP تقویم Google با ورود به سیستم مرورگر.",
  "marketplace.plugin.googleCalendar.prompt.today": "امروز در تقویم Google من چیست؟",
  "marketplace.plugin.googleCalendar.prompt.week": "جلسات این هفته ام را خلاصه کنید.",
  "marketplace.plugin.googleCalendar.prompt.freeTime":
    "هفته آینده یک ساعت رایگان پیدا کنید و یک جلسه با الکس را به تقویم من اضافه کنید.",
  "marketplace.plugin.clickup.tagline": "کارها، اسناد و به‌روزرسانی‌های گروه",
  "marketplace.plugin.clickup.description":
    "ClickUp به عامل‌ها اجازه می‌دهد کارها، اسناد، نظرها و گفتگوها را جست‌وجو کنند؛ کار، فهرست و سند بسازند و به‌روزرسانی کنند؛ نظر بگذارند؛ پیام گفتگو بفرستند و زمان را ثبت کنند. هر کاربر از راه مرورگر به حساب ClickUp خودش وارد می‌شود. عامل‌ها همان مجوزهای کاربر را دارند. می‌توانند کارها را به زباله‌دان منتقل و نظرها را حذف کنند.",
  "marketplace.plugin.clickup.app":
    "کارها، اسناد، نظرها، گفتگوها و ثبت زمان از راه سرور MCP مربوط به ClickUp با ورود در مرورگر.",
  "marketplace.plugin.clickup.prompt.findTasks": "کارهای باز ClickUp من را که سررسیدشان این هفته است پیدا کن.",
  "marketplace.plugin.clickup.prompt.createTask":
    "برای این موارد اقدام یک کار در ClickUp بساز و آن را به من واگذار کن.",
  "marketplace.plugin.clickup.prompt.summarizeDoc":
    "تازه‌ترین به‌روزرسانی پروژه در ClickUp را پیدا کن و پرسش‌های بی‌پاسخ را خلاصه کن.",
  "marketplace.plugin.coinbase.tagline": "قیمت رمزارز، سبد دارایی و معامله",
  "marketplace.plugin.coinbase.description":
    "Coinbase به عامل‌ها اجازه می‌دهد قیمت‌ها، موجودی‌ها، سبدها، سفارش‌ها و کارمزدها را در Coinbase Advanced Trade بخوانند، سفارش را پیش‌نمایش و ثبت کنند، دارایی‌ها را به هم تبدیل و وجه را میان سبدها جابه‌جا کنند. هر کاربر از راه مرورگر به حساب Coinbase خودش وارد می‌شود. عامل‌ها همان مجوزهای حساب کاربر را دارند. سفارش‌ها و تبدیل‌ها از وجه واقعی استفاده می‌کنند و عامل‌ها می‌توانند هزینهٔ درخواست‌های x402 را از موجودی USDC بپردازند.",
  "marketplace.plugin.coinbase.app":
    "قیمت‌ها، موجودی‌ها، سبدها، سفارش‌ها و تبدیل‌ها از راه سرور MCP مربوط به Coinbase با ورود در مرورگر.",
  "marketplace.plugin.coinbase.prompt.balances": "ماندهٔ Coinbase من در هر سبد چقدر است؟",
  "marketplace.plugin.coinbase.prompt.price":
    "قیمت BTC-USD در Coinbase را نشان بده و بگو این هفته چطور تغییر کرده است.",
  "marketplace.plugin.coinbase.prompt.previewOrder":
    "خرید بازار ETH به مبلغ 50 USD در Coinbase را پیش‌نمایش کن. سفارش را ثبت نکن.",
  "marketplace.plugin.robinhood.tagline": "حساب‌های کارگزاری و معاملهٔ عامل‌محور",
  "marketplace.plugin.robinhood.description":
    "Robinhood به عامل‌ها اجازه می‌دهد حساب‌ها، موقعیت‌ها، موجودی‌ها، سابقهٔ تراکنش و فهرست پیگیری مشتری Robinhood را بخوانند، داده‌های بازار را ببینند و سفارش سهام، اختیار معامله و رمزارز ثبت کنند. هر کاربر از راه مرورگر به حساب خودش وارد می‌شود. هنگام نخستین ورود، Robinhood از کاربر می‌خواهد حساب جداگانهٔ Agentic بسازد. عامل‌ها فقط در آن حساب معامله می‌کنند و به‌طور پیش‌فرض سفارش را بدون درخواست تأیید کاربر ثبت می‌کنند.",
  "marketplace.plugin.robinhood.app":
    "حساب‌ها، موقعیت‌ها، داده‌های بازار و معامله‌ها از راه سرور MCP مربوط به Robinhood با ورود در مرورگر.",
  "marketplace.plugin.robinhood.prompt.positions": "موقعیت‌های Robinhood من و تغییرشان در امروز را خلاصه کن.",
  "marketplace.plugin.robinhood.prompt.watchlist": "هر سهم در فهرست پیگیری Robinhood من این هفته چه تغییری کرده است؟",
  "marketplace.plugin.robinhood.prompt.agenticCash": "در حساب Robinhood Agentic من چقدر پول نقد وجود دارد؟",
  "marketplace.plugin.huggingface.tagline": "مدل‌ها، مجموعه‌داده‌ها و مقاله‌ها در Hub",
  "marketplace.plugin.huggingface.description":
    "Hugging Face به عامل‌ها اجازه می‌دهد مدل‌ها، مجموعه‌داده‌ها، Spaceها، مجموعه‌ها و مقاله‌های Hugging Face Hub را جست‌وجو کنند، کارت مدل و فایل‌های مخزن را بخوانند، مجموعه‌داده‌ها را پیش‌نمایش کنند و مستندات Hugging Face را جست‌وجو کنند. از داده‌های عمومی Hub استفاده می‌کند و به حساب یا کلید نیاز ندارد. ابزارها فقط می‌خوانند؛ عامل‌ها نمی‌توانند مخزن بسازند یا کار اجرا کنند.",
  "marketplace.plugin.huggingface.app":
    "جست‌وجوی مدل، مجموعه‌داده، Space، مقاله و مستندات از راه سرور MCP مربوط به Hugging Face، بدون ورود.",
  "marketplace.plugin.huggingface.prompt.models": "مدل‌های متن‌باز کم‌حجم برای تشخیص گفتار در Hugging Face پیدا کن.",
  "marketplace.plugin.huggingface.prompt.papers": "امروز کدام مقاله‌ها در Hugging Face پرطرفدارند؟",
  "marketplace.plugin.huggingface.prompt.dataset":
    "مجموعه‌داده‌ای از سری‌های زمانی آب‌وهوا پیدا کن و ستون‌هایش را نشان بده.",
  "marketplace.auth.apiKey": "کلید API",
  "marketplace.auth.personalApiKey": "کلید API شخصی",
  "marketplace.auth.createKey": "ساخت کلید",
  "marketplace.skill.doc": "SKILL.md",
  "marketplace.try.in": "امتحان در {name}",
  "marketplace.skills.yours": "مهارت‌های شما",
  "marketplace.skills.seeAll": "نمایش همه",
  "marketplace.skills.seeAllName": "نمایش همه: {name}",
  "marketplace.skills.none": "هنوز هیچ عاملی مهارتی ندارد.",
  "marketplace.skills.noneHint":
    "یک مهارت، انجام یک کار را به عامل یاد می‌دهد. از پایین مهارتی بیفزایید یا خودتان بسازید.",
  "marketplace.skills.sourceLabel": "منبع",
  "marketplace.skills.source.all": "همه",
  "marketplace.skills.source.verified": "تأییدشده",
  "marketplace.skills.source.public": "عمومی",
  "marketplace.skills.source.verifiedLong": "تأییدشده از سوی OpenBot",
  "marketplace.skills.source.publicLong": "بررسی‌شده از سوی OpenBot",
  "marketplace.skills.sortLabel": "مرتب‌سازی",
  "marketplace.skills.sortName": "مرتب‌سازی: {name}",
  "marketplace.skills.sort.installs": "پرکاربردترین",
  "marketplace.skills.sort.updated": "به‌تازگی به‌روزرسانی‌شده",
  "marketplace.skills.sort.name": "نام",
  "marketplace.skills.featured": "برگزیده",
  "marketplace.skills.all": "همهٔ مهارت‌ها",
  "marketplace.skills.count": { one: "{count} مهارت", other: "{count} مهارت" },
  "marketplace.skills.searchIn": "جست‌وجوی {name}",
  "marketplace.skills.missing": "این مهارت در بازارچه نیست.",
  "marketplace.skills.state.off": "خاموش",
  "marketplace.skills.state.repair": "نیازمند تعمیر",
  "marketplace.skills.state.update": "به‌روزرسانی موجود است",
  "marketplace.skills.state.modified": "تغییریافته از سوی شما",
  "marketplace.skills.stateOn": "{state} برای {agents} روشن است",
  "marketplace.skills.version": "نسخهٔ {version}",
  "marketplace.skills.origin.local": "ساخته‌شده در این رایانه",
  "marketplace.skills.origin.workspace": "در پوشهٔ این عامل",
  "marketplace.skills.origin.marketplace": "از بازارچه · نسخهٔ {version}",
  "marketplace.skills.origin.github": "از GitHub · {repository}",
  "marketplace.skills.github.search": "جست‌وجو یا الصاق پیوند GitHub",
  "marketplace.skills.github.reading": "به دنبال مهارت در مخزن هستید",
  "marketplace.skills.github.trust":
    "OpenBot مهارت‌های GitHub را بررسی نکرد. قبل از اینکه یک مهارت را اضافه کنید بخوانید.",
  "marketplace.skills.github.source": "GitHub · {repository} در {commit}",
  "marketplace.skills.github.open": "GitHub",
  "marketplace.skills.github.openName": "باز کردن {repository} در GitHub",
  "marketplace.skills.status.notAdded": "افزوده نشده",
  "marketplace.skills.status.on": "روشن برای {agents}",
  "marketplace.skills.agentCount": { one: "{count} عامل", other: "{count} عامل" },
  "marketplace.skills.allAgents": "همهٔ عامل‌ها",
  "marketplace.skills.agentsTitle": "عامل‌ها · {total}",
  "marketplace.skills.agents.search": "جست‌وجوی عامل‌ها",
  "marketplace.skills.agents.searchName": "جست‌وجوی عامل‌های دارای {name}",
  "marketplace.skills.agents.noMatch": "هیچ عاملی با «{query}» جور نیست.",
  "marketplace.skills.agents.removeAll": "برداشتن از همه",
  "marketplace.skills.agents.removeAllName": {
    one: "برداشتن {name} از {count} عامل",
    other: "برداشتن {name} از همهٔ {count} عامل",
  },
  "marketplace.skills.agent.toggle": "{name} برای {agent}",
  "marketplace.skills.agent.remove": "برداشتن",
  "marketplace.skills.agent.removeName": "برداشتن {name} از {agent}",
  "marketplace.skills.add": "افزودن",
  "marketplace.skills.addName": "افزودن {name} به عامل‌ها",
  "marketplace.skills.addToAgents": "افزودن به عامل‌ها",
  "marketplace.skills.onOf": "روشن برای {have} از {total}",
  "marketplace.skills.chooseAgents": "{name} برای {agents} روشن است. انتخاب عامل‌ها",
  "marketplace.skills.dialog.list": "عامل‌های دارای {name}",
  "marketplace.skills.dialog.search": { one: "جست‌وجوی {count} عامل", other: "جست‌وجوی {count} عامل" },
  "marketplace.skills.dialog.all": { one: "همهٔ {count} عامل", other: "همهٔ {count} عامل" },
  "marketplace.skills.dialog.allMatches": { one: "هر {count} مورد منطبق", other: "همهٔ {count} مورد منطبق" },
  "marketplace.skills.dialog.checked": "{checked} از {total}",
  "marketplace.skills.dialog.save": "ذخیره",
  "marketplace.skills.dialog.saveBoth": "ذخیره: افزودن {added}، برداشتن {removed}",
  "marketplace.skills.dialog.addTo": "افزودن به {agents}",
  "marketplace.skills.dialog.removeFrom": "برداشتن از {agents}",
  "marketplace.skills.dialog.full": "به سقف تعداد مهارت‌ها رسیده‌اید",
  "marketplace.skills.dialog.unread": "مهارت‌ها خوانده نشدند",
  "marketplace.skills.local.gone": "اکنون هیچ عاملی این مهارت را ندارد.",
  "marketplace.skills.library.deleteTitle": "حذف از کتابخانه",
  "marketplace.skills.library.deleteDescription":
    "این مهارت را از کتابخانه مهارت حذف می‌کند. عاملی که آن را دارند نیز آن را از دست می‌دهند.",
  "marketplace.skills.library.confirmTitle": "«{name}» حذف شود؟",
  "marketplace.skills.library.confirmDescription":
    "این مهارت را از کتابخانه مهارت حذف می‌کند. شما نمی‌توانید این را لغو کنید.",
  "marketplace.skills.library.confirm": "حذف مهارت",
  "marketplace.skills.library.removedFrom": { one: "از {count} عامل برداشته شد", other: "از {count} عامل برداشته شد" },
  "marketplace.skills.library.unused": "روی هیچ عاملی نیست",
  "marketplace.skills.library.selectAll": "انتخاب همه",
  "marketplace.skills.library.deleteCount": { one: "حذف {count}", other: "حذف {count}" },
  "marketplace.skills.library.select": "انتخاب {name}",
  "marketplace.skills.library.toDelete": "مهارت‌های حذف‌شوندنی",
  "marketplace.skills.library.confirmManyTitle": { one: "{count} مهارت حذف شود؟", other: "{count} مهارت حذف شود؟" },
  "marketplace.skills.library.confirmManyDescription":
    "هیچ عاملی این مهارت‌ها را ندارد. این آنها را از کتابخانه مهارت حذف می‌کند. شما نمی‌توانید این را لغو کنید.",
  "marketplace.skills.library.confirmMany": { one: "حذف {count} مهارت", other: "حذف {count} مهارت" },
  "marketplace.notice.agentAdded": "{name} افزوده شد.",
  "marketplace.notice.agentUpdated": "{name} به‌روزرسانی شد.",
  "marketplace.notice.appConnected": "{name} متصل شد.",
  "marketplace.notice.appDisconnected": "{name} قطع شد.",
  "marketplace.notice.serverRemoved": "{name} برداشته شد.",
  "marketplace.notice.skillInstalled": {
    one: "{name} برای {count} عامل نصب شد.",
    other: "{name} برای {count} عامل نصب شد.",
  },
  "marketplace.notice.skillRemoved": {
    one: "{name} از {count} عامل برداشته شد.",
    other: "{name} از {count} عامل برداشته شد.",
  },
  "marketplace.error.skillPartial": "{name} برای این عامل‌ها تغییر نکرد: {agents}. {reason}",
  "marketplace.error.openLink": "بازکردن پیوند ممکن نشد.",
  "marketplace.error.copyLink": "کپی پیوند ممکن نشد.",
  "marketplace.error.connectNoServer": "برای اتصال این برنامه، یک سرور محلی انتخاب کنید.",
  "marketplace.error.installNoServer": "برای نصب افزونه، یک سرور محلی انتخاب کنید.",
  "marketplace.error.installNoAgent": "برای نصب مهارت‌های این افزونه، عاملی انتخاب کنید.",
  "marketplace.error.installLocalOnHost":
    "{name} را در رایانه‌ای نصب کنید که این عامل‌ها را اجرا می‌کند: برنامهٔ آن، سرورش را در همان رایانه اجرا می‌کند.",
  "marketplace.error.installOnHost":
    "{name} را در رایانه‌ای نصب کنید که این عامل‌ها را اجرا می‌کند: برنامهٔ آن به ورود در مرورگر نیاز دارد.",
  "marketplace.error.appInvalid": "نمی‌توان {name} را افزود: {reason}",
  "marketplace.error.appNotConnected": "اتصال برقرار نشد {name}: {reason}",
  "marketplace.error.uninstallNoServer": "برای حذف افزونه، یک سرور محلی انتخاب کنید.",
  "marketplace.error.uninstallPartial": "برداشتن بخشی از {name} ممکن نشد. {failures}",
  "marketplace.error.actionFailed": "انجام این کار در بازارچه ممکن نشد. دوباره تلاش کنید.",
  "marketplace.thisAgent": "این عامل",
  "marketplace.plugin.outlookMail.tagline": "جست‌وجوی ایمیل، پیش‌نویس‌ها و پوشه‌ها",
  "marketplace.plugin.outlookMail.description":
    "Outlook Mail به عامل امکان جستجو و خواندن پیام‌ها و مکالمات ایمیل، نوشتن و ویرایش پیش‌نویس‌ها، سازماندهی پوشه‌ها و علامت‌گذاری پیام‌های خوانده شده یا پرچم‌گذاری شده را می‌دهد. یک عامل فقط با تایید ایمیل می‌فرستد: یک پیش نویس می‌نویسد، OpenBot گیرندگان، موضوع و متن را نشان می‌دهد، و ایمیل فقط زمانی ارسال می‌شود که صاحب سرور یا یک مدیر Send را فشار دهد. عامل‌ها نمی‌توانند ایمیل‌های معمولی را برای همیشه حذف کنند. با حساب‌های شخصی Outlook.com و حساب‌های Microsoft 365 محل کار یا تحصیل از طریق Microsoft Graph مستقیماً از این سرور کار می‌کند. ایمیلی از شخص دیگری می‌تواند حاوی دستورالعمل‌هایی برای عامل باشد، بنابراین بررسی کنید که عامل پس از خواندن ایمیل‌های غیرقابل اعتماد چه می‌کند.",
  "marketplace.plugin.outlookMail.app":
    "جستجوی ایمیل، خواندن، پیش‌نویس‌ها و سازماندهی پوشه‌ها برای حساب‌های شخصی Outlook.com و Microsoft 365.",
  "marketplace.plugin.outlookMail.prompt.unread": "ایمیل‌های خوانده نشده Outlook امروز من را خلاصه کنید.",
  "marketplace.plugin.outlookMail.prompt.search":
    "جدیدترین ایمیل‌های مربوط به بررسی فصلی را بیابید و موارد اقدام باز را فهرست کنید.",
  "marketplace.plugin.outlookMail.prompt.draft": "یک پیش نویس پاسخ به آخرین ایمیل مدیر من بنویسید.",
  "marketplace.plugin.outlookCalendar.tagline": "زمان‌بندی، رویدادها و دعوت‌نامه‌ها",
  "marketplace.plugin.outlookCalendar.description":
    "Outlook Calendar به عامل‌ها اجازه می‌دهد تقویم‌ها را فهرست کنند، رویدادهای آینده را بخوانند، برنامه‌ها را بررسی کنند، رویدادها را ایجاد و به‌روزرسانی کنند، رویدادها را لغو کنند، و دعوت‌ها را بپذیرند یا رد کنند. با حساب‌های شخصی Outlook.com و حساب‌های Microsoft 365 محل کار یا تحصیل از طریق Microsoft Graph مستقیماً از این سرور کار می‌کند. دعوت‌های رویداد از افراد دیگر می‌تواند حاوی دستورالعمل‌هایی برای عامل باشد، بنابراین تغییرات رویدادهای مشترک را بررسی کنید.",
  "marketplace.plugin.outlookCalendar.app":
    "رویدادهای تقویم، زمان‌بندی و پاسخ‌های دعوت‌نامه برای حساب‌های شخصی Outlook.com و Microsoft 365.",
  "marketplace.plugin.outlookCalendar.prompt.today": "امروز و فردا در تقویم Outlook من چیست؟",
  "marketplace.plugin.outlookCalendar.prompt.schedule":
    "برای فردا بعدازظهر یک همگام سازی پروژه 30 دقیقه ای را در تقویم Outlook من برنامه ریزی کنید.",
  "marketplace.plugin.outlookCalendar.prompt.invites": "دعوت‌نامه‌های تقویمی را که هنوز به آنها پاسخ نداده‌ام نشان دهید.",
} as const satisfies PartialTranslation<typeof source>;
