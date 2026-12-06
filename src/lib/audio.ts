// Проигрывание произношения (раздел 7 PROJECT.md).
// Пока нет ключа Azure Speech (TTS), поля audio* в данных всегда пустые —
// см. ITERATIONS.md, бэклог. Единственный рабочий вариант сейчас — голос
// браузера (Web Speech API), который по плану должен быть только запасным.

import type { Lang, WordEntry } from "@/types";

const LOCALE: Record<Lang, string> = {
  de: "de-DE",
  ru: "ru-RU",
  am: "hy-AM",
};

let currentAudio: HTMLAudioElement | undefined;
let speaking = false;

function stopAll() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = undefined;
  }
  if (speaking && typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    speaking = false;
  }
}

function speakFallback(text: string, lang: Lang, onEnd: () => void) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onEnd();
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = LOCALE[lang];
  utterance.onend = () => {
    speaking = false;
    onEnd();
  };
  utterance.onerror = () => {
    speaking = false;
    onEnd();
  };
  speaking = true;
  window.speechSynthesis.speak(utterance);
}

/** Слово, которое нужно произнести: для немецких существительных — с артиклем. */
function spokenText(entry: WordEntry, lang: Lang): string {
  if (lang === "de") {
    return entry.de.article ? `${entry.de.article} ${entry.de.word}` : entry.de.word;
  }
  if (lang === "ru") return entry.ru.word;
  return entry.am.word;
}

function audioPath(entry: WordEntry, lang: Lang): string | undefined {
  if (lang === "de") return entry.de.audio;
  if (lang === "ru") return entry.ru.audio;
  return entry.am.audio;
}

/** Играет произношение слова. Одновременно звучит только один файл/голос. */
export function playWord(entry: WordEntry, lang: Lang, onEnd: () => void = () => {}): void {
  stopAll();

  const path = audioPath(entry, lang);
  if (path) {
    const audio = new Audio(path);
    currentAudio = audio;
    audio.onended = () => {
      currentAudio = undefined;
      onEnd();
    };
    audio.onerror = () => {
      currentAudio = undefined;
      speakFallback(spokenText(entry, lang), lang, onEnd);
    };
    void audio.play();
    return;
  }

  speakFallback(spokenText(entry, lang), lang, onEnd);
}

export function stopPlayback(): void {
  stopAll();
}
