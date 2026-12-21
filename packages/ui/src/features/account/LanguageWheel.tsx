import { AppLogo } from "@openbot/brand";
import type { AppVariant } from "@openbot/contracts/ipc";
import { resolveLocale, TRANSLATED_LOCALES, type TranslatedLocale } from "@openbot/i18n";
import { APP_LANGUAGE_OPTIONS, type AppLanguageOption } from "@openbot/i18n/languages";
import { ArrowRight, Button, ChevronDown, ChevronUp, IconButton, RadioGroup } from "@openbot/ui";
import { createSignal, createStore, For, onSettled } from "solid-js";
import { useText } from "../../text";

interface LanguageWheelProps {
  variant: AppVariant;
  systemLocale: string;
  language: TranslatedLocale;
  onChange: (language: TranslatedLocale) => void;
  onContinue: () => void;
}

interface WheelEntry {
  id: TranslatedLocale;
  option: AppLanguageOption;
}

const PRODUCT_NAME = "OpenBot";
const TITLE_ID = "language-wheel-title";

const WHEEL: readonly WheelEntry[] = APP_LANGUAGE_OPTIONS.flatMap((option) => {
  const id = TRANSLATED_LOCALES.find((locale) => locale === option.id);
  return id ? [{ id, option }] : [];
});

type FlagLocale = Exclude<TranslatedLocale, "fa">;

const FLAG_REGION: Record<FlagLocale, string> = {
  en: "US",
  ar: "SA",
  de: "DE",
  es: "ES",
  fr: "FR",
  he: "IL",
  it: "IT",
  ja: "JP",
  ko: "KR",
  nl: "NL",
  pl: "PL",
  pt: "BR",
  ru: "RU",
  th: "TH",
  tr: "TR",
  zh: "CN",
  "zh-Hant": "HK",
};

function speaksSystemLanguage(id: TranslatedLocale, locale: Intl.Locale, systemLocale: string): boolean {
  if (id === "en" && locale.language !== "en") return false;
  return resolveLocale("system", systemLocale) === id;
}

function flagFor(id: FlagLocale, systemLocale: string): string {
  let region = FLAG_REGION[id];
  try {
    const locale = new Intl.Locale(systemLocale);
    if (id !== "pt" && speaksSystemLanguage(id, locale, systemLocale) && locale.region) region = locale.region;
  } catch {}
  return String.fromCodePoint(...[...region.toUpperCase()].map((letter) => 0x1f1e6 + letter.charCodeAt(0) - 65));
}

const WHEEL_STEP_DELTA = 24;
const WHEEL_STEP_COOLDOWN_MS = 140;
const DRAG_THRESHOLD_PX = 6;

const WHEEL_KEY_STEP: Record<string, number> = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 };

function wheelIndex(index: number): number {
  return ((index % WHEEL.length) + WHEEL.length) % WHEEL.length;
}

function wheelOffset(row: number, position: number): number {
  return wheelIndex(row - position + WHEEL.length / 2) - WHEEL.length / 2;
}

function isTextEntry(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable || target instanceof HTMLTextAreaElement) return true;
  return target instanceof HTMLInputElement && target.type !== "radio";
}

function LanguageWheelPicker(props: {
  systemLocale: string;
  language: TranslatedLocale;
  onChange: (language: TranslatedLocale) => void;
  onConfirm: () => void;
}) {
  const { t } = useText();
  const [viewport, setViewport] = createSignal<HTMLElement>();
  const [drag, setDrag] = createStore({ active: false, anchor: 0, offset: 0, row: 1 });
  const index = () =>
    Math.max(
      0,
      WHEEL.findIndex((entry) => entry.id === props.language),
    );
  const move = (to: number) => {
    const next = WHEEL[wheelIndex(to)];
    if (next && next.id !== props.language) props.onChange(next.id);
  };
  const position = () => (drag.active ? drag.anchor + drag.offset / drag.row : index());

  onSettled(() => {
    const found = viewport();
    if (!found) return;
    const element: HTMLElement = found;
    const rowHeight = () => element.querySelector<HTMLElement>(".language-wheel-item")?.offsetHeight ?? 1;

    let wheelDelta = 0;
    let wheelLockedUntil = 0;
    function onWheel(event: WheelEvent): void {
      event.preventDefault();
      if (event.timeStamp < wheelLockedUntil) return;
      wheelDelta += event.deltaY;
      if (Math.abs(wheelDelta) < WHEEL_STEP_DELTA) return;
      move(index() + Math.sign(wheelDelta));
      wheelDelta = 0;
      wheelLockedUntil = event.timeStamp + WHEEL_STEP_COOLDOWN_MS;
    }

    let pointerId: number | null = null;
    let startY = 0;
    let dragged = false;
    function onPointerDown(event: PointerEvent): void {
      if (event.button !== 0) return;
      pointerId = event.pointerId;
      startY = event.clientY;
      dragged = false;
      setDrag((state) => {
        state.anchor = index();
        state.offset = 0;
        state.row = rowHeight();
      });
    }
    function onPointerMove(event: PointerEvent): void {
      if (event.pointerId !== pointerId) return;
      if (event.buttons === 0) {
        onPointerEnd(event);
        return;
      }
      const travel = startY - event.clientY;
      if (!dragged && Math.abs(travel) < DRAG_THRESHOLD_PX) return;
      if (!dragged) {
        dragged = true;
        element.setPointerCapture(event.pointerId);
      }
      setDrag((state) => {
        state.active = true;
        state.offset = travel;
      });
      move(drag.anchor + Math.round(travel / drag.row));
    }
    function onPointerEnd(event: PointerEvent): void {
      if (event.pointerId !== pointerId) return;
      pointerId = null;
      setDrag((state) => {
        state.active = false;
        state.offset = 0;
      });
    }
    function onClickCapture(event: MouseEvent): void {
      if (!dragged) return;
      dragged = false;
      event.preventDefault();
      event.stopPropagation();
    }

    function onKeyDown(event: KeyboardEvent): void {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (isTextEntry(event.target)) return;
      if (event.key === "Enter") {
        if (event.target instanceof HTMLButtonElement || event.target instanceof HTMLAnchorElement) return;
        event.preventDefault();
        props.onConfirm();
        return;
      }
      const step = WHEEL_KEY_STEP[event.key];
      let to: number;
      if (event.key === "Home") to = 0;
      else if (event.key === "End") to = WHEEL.length - 1;
      else if (step !== undefined) to = wheelIndex(index() + step);
      else return;
      event.preventDefault();
      move(to);
      if (event.target instanceof HTMLInputElement && element.contains(event.target)) {
        element.querySelectorAll("input")[to]?.focus();
      }
    }
    const view = element.ownerDocument.defaultView;

    view?.addEventListener("keydown", onKeyDown);
    element.addEventListener("wheel", onWheel, { passive: false });
    element.addEventListener("pointerdown", onPointerDown);
    element.addEventListener("pointermove", onPointerMove);
    element.addEventListener("pointerup", onPointerEnd);
    element.addEventListener("pointercancel", onPointerEnd);
    element.addEventListener("click", onClickCapture, true);
    return () => {
      view?.removeEventListener("keydown", onKeyDown);
      element.removeEventListener("wheel", onWheel);
      element.removeEventListener("pointerdown", onPointerDown);
      element.removeEventListener("pointermove", onPointerMove);
      element.removeEventListener("pointerup", onPointerEnd);
      element.removeEventListener("pointercancel", onPointerEnd);
      element.removeEventListener("click", onClickCapture, true);
    };
  });

  return (
    <div class="language-wheel-frame">
      <div class="language-wheel" ref={setViewport} data-dragging={drag.active ? "" : undefined}>
        <RadioGroup.Root
          class="language-wheel-track"
          name="language-wheel"
          aria-labelledby={TITLE_ID}
          value={props.language}
          onChange={(value) => {
            const entry = WHEEL.find((candidate) => candidate.id === value);
            if (entry) props.onChange(entry.id);
          }}
        >
          <For each={WHEEL}>
            {(entry, row) => (
              <RadioGroup.Item
                class="language-wheel-item"
                value={entry.id}
                lang={entry.option.lang}
                style={{
                  "--offset": wheelOffset(row(), position()),
                  "--distance": Math.min(3, Math.abs(wheelOffset(row(), position()))),
                }}
              >
                <RadioGroup.ItemInput />
                <RadioGroup.ItemLabel class="language-wheel-label">
                  <span class="language-wheel-name">
                    <span class="language-wheel-flag" aria-hidden="true">
                      {entry.id === "fa" ? (
                        <svg class="language-wheel-flag-art" viewBox="0 0 90 60" aria-hidden="true">
                          <rect x="0" y="0" width="90" height="20" fill="#1C9A49" />
                          <rect x="0" y="20" width="90" height="20" fill="#FFFFFF" />
                          <rect x="0" y="40" width="90" height="20" fill="#DE1B25" />
                          <path
                            d="M50.00 14.50L50.00 8.70 M52.25 14.82L53.89 9.26 M54.33 15.77L57.46 10.89 M56.05 17.26L60.43 13.46 M57.28 19.18L62.55 16.77 M57.92 21.36L63.66 20.54 M57.92 23.64L63.66 24.46 M57.28 25.82L62.55 28.23 M56.05 27.74L60.43 31.54 M54.33 29.23L57.46 34.11 M52.25 30.18L53.89 35.74 M50.00 30.50L50.00 36.30 M47.75 30.18L46.11 35.74 M45.67 29.23L42.54 34.11 M43.95 27.74L39.57 31.54 M42.72 25.82L37.45 28.23 M42.08 23.64L36.34 24.46 M42.08 21.36L36.34 20.54 M42.72 19.18L37.45 16.77 M43.95 17.26L39.57 13.46 M45.67 15.77L42.54 10.89 M47.75 14.82L46.11 9.26"
                            stroke="#E8AC1B"
                            stroke-width="1.5"
                            stroke-linecap="round"
                          />
                          <circle cx="50" cy="22.5" r="7.8" fill="#F6C93B" stroke="#B57E12" stroke-width="0.8" />
                          <path
                            d="M53.5 33 C60 33, 64 28, 63.5 22.5 C63.3 20, 61.6 19.5, 61.2 21.4 C61 22.5, 62 24, 61.4 26.8 C60.8 30, 57.5 30.5, 53 29.8 Z"
                            fill="#DDA628"
                            stroke="#6E4B10"
                            stroke-width="0.85"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M60 20.2 C59 17.5, 61.6 16.4, 63.2 17.6 C64.6 18.8, 64.3 21.4, 62.6 22.1 Z"
                            fill="#DDA628"
                            stroke="#6E4B10"
                            stroke-width="0.75"
                          />
                          <path
                            d="M50 33 C52 35.5, 55 38, 58 39.2 L58.5 41.3 L52.6 41.3 C50.8 40, 48.8 37.5, 47 35.5 Z"
                            fill="#C9931E"
                            stroke="#6E4B10"
                            stroke-width="0.85"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M35 25.5 C40 24.2, 47.5 25, 53 28 C55.8 30, 55 34.5, 52 36 C47 37.3, 39 36, 34.5 33.8 Z"
                            fill="#DDA628"
                            stroke="#6E4B10"
                            stroke-width="0.9"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M47 33.5 C47.5 36.5, 48 39.3, 49.5 41.3 L44.5 41.3 C43.2 40, 42.5 36.8, 42.5 33.5 Z"
                            fill="#DDA628"
                            stroke="#6E4B10"
                            stroke-width="0.85"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M34.5 31 C33.5 35, 33 38.5, 34 41.3 L38.3 41.3 C37 38.5, 37.5 34.8, 39 32.5 Z"
                            fill="#DDA628"
                            stroke="#6E4B10"
                            stroke-width="0.9"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M23.6 23.2 C20.8 19.2, 18.3 14.5, 17.2 9.2 C19.6 12.8, 22.6 18.2, 25.4 22.1 Z"
                            fill="#EDF1F5"
                            stroke="#52606D"
                            stroke-width="0.65"
                            stroke-linejoin="round"
                          />
                          <path d="M21.4 21.9 L26.4 23.9" stroke="#B57E12" stroke-width="1.6" stroke-linecap="round" />
                          <path d="M24 23 L22.6 25.8" stroke="#6E4B10" stroke-width="2" stroke-linecap="round" />
                          <path
                            d="M35.8 29.5 C32.5 28.5, 27.5 27.5, 24.2 26.8 L22.4 23.8 C25.5 24.8, 31 25, 36.5 26.2 Z"
                            fill="#DDA628"
                            stroke="#6E4B10"
                            stroke-width="0.9"
                            stroke-linejoin="round"
                          />
                          <circle cx="23.6" cy="25.1" r="1.9" fill="#E9BF4A" stroke="#6E4B10" stroke-width="0.8" />
                          <path
                            d="M34.2 18.2 C36.2 16.8, 38.8 17.2, 39.8 19.1 C42 19.8, 43 22.2, 42.1 24.3 C42.7 26.8, 40.8 29.6, 38.3 30 C36.5 31.4, 33.8 31, 32.6 29 C31.2 27.5, 31 25.5, 31.4 23.5 C31.2 21.2, 32.5 19, 34.2 18.2 Z"
                            fill="#C98E1B"
                            stroke="#6E4B10"
                            stroke-width="0.9"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M35.6 19.8 C32.8 19.3, 30.2 20.4, 28.6 21.8 L26.2 23.1 C25.4 23.5, 25.5 24.6, 26.5 24.9 L27.6 25.3 C28.4 26.6, 30.6 27, 32.5 26.4 C34.4 25.6, 35.8 22.6, 35.6 19.8 Z"
                            fill="#F0C859"
                            stroke="#6E4B10"
                            stroke-width="0.85"
                            stroke-linejoin="round"
                          />
                          <path d="M26.4 24.6 L29.4 24.4" stroke="#6E4B10" stroke-width="0.55" stroke-linecap="round" />
                          <path
                            d="M33.5 20.2 C34.2 18.4, 36.6 18.6, 36.5 20.5 Z"
                            fill="#F0C859"
                            stroke="#6E4B10"
                            stroke-width="0.75"
                          />
                          <circle cx="29.2" cy="22.5" r="0.68" fill="#3A2608" />
                          <circle cx="25.9" cy="23.5" r="0.55" fill="#3A2608" />
                          <path
                            d="M31.8 16.8 L31.1 12.5 L33.6 14.2 L35 10.8 L36.4 14.2 L38.9 12.5 L38.2 16.8 Z"
                            fill="#F1C232"
                            stroke="#6E4B10"
                            stroke-width="0.8"
                            stroke-linejoin="round"
                          />
                          <rect
                            x="31.8"
                            y="16.5"
                            width="6.4"
                            height="1.6"
                            rx="0.4"
                            fill="#F1C232"
                            stroke="#6E4B10"
                            stroke-width="0.7"
                          />
                          <circle cx="35" cy="15.2" r="0.75" fill="#C81922" />
                        </svg>
                      ) : (
                        flagFor(entry.id, props.systemLocale)
                      )}
                    </span>
                    {entry.option.label}
                  </span>
                </RadioGroup.ItemLabel>
              </RadioGroup.Item>
            )}
          </For>
        </RadioGroup.Root>
      </div>
      <div class="language-wheel-arrows">
        <IconButton label={t("account.language.previous")} variant="ghost" onClick={() => move(index() - 1)}>
          <ChevronUp aria-hidden="true" />
        </IconButton>
        <IconButton label={t("account.language.next")} variant="ghost" onClick={() => move(index() + 1)}>
          <ChevronDown aria-hidden="true" />
        </IconButton>
      </div>
    </div>
  );
}

export function LanguageWheel(props: LanguageWheelProps) {
  const { t } = useText();
  return (
    <main class="account-login-screen" lang={props.language}>
      <div class="language-wheel-shell">
        <header class="account-login-brand-lockup">
          <AppLogo variant={props.variant} animation="blink" interactive class="account-login-logo" />
          <span class="account-login-wordmark">{PRODUCT_NAME}</span>
        </header>
        <h1 id={TITLE_ID} class="language-wheel-title">
          {t("account.language.title")}
        </h1>
        <LanguageWheelPicker
          systemLocale={props.systemLocale}
          language={props.language}
          onChange={props.onChange}
          onConfirm={props.onContinue}
        />
        <Button type="button" class="language-wheel-continue" onClick={() => props.onContinue()}>
          {t("account.language.continue")}
          <ArrowRight aria-hidden="true" />
        </Button>
      </div>
    </main>
  );
}
