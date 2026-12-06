// public/data/words.json → public/audio/{lang}/{id}.mp3 через Azure AI Speech (раздел 7 PROJECT.md).
//
// Статус на итерацию 1: КАРКАС. Ключа Azure Speech ещё нет (см. ITERATIONS.md, бэклог №6), поэтому
// реальный вызов TTS-SDK не написан — проверить такой код без ключа невозможно. Когда ключ появится:
// 1. npm install microsoft-cognitiveservices-speech-sdk
// 2. положить AZURE_SPEECH_KEY и AZURE_SPEECH_REGION в .env (не коммитить, см. .gitignore)
// 3. дописать synthesize() ниже: SpeechConfig.fromSubscription(key, region),
//    SpeechSynthesizer, SSML с <phoneme alphabet="ipa"> из транскрипции (de.transcription),
//    голоса — из scripts/voices.json
// 4. пропускать уже готовые файлы (проверка fs.existsSync) — повторный запуск не должен
//    перегенерировать весь словарь заново (критерий готовности MVP, раздел 11 PROJECT.md)

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import * as dotenv from "dotenv";

import type { WordsData } from "../src/types.ts";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_PATH = path.join(ROOT, "public", "data", "words.json");
const AUDIO_DIR = path.join(ROOT, "public", "audio");

function main() {
  const key = process.env.AZURE_SPEECH_KEY;
  const region = process.env.AZURE_SPEECH_REGION;

  if (!key || !region) {
    console.log("Озвучка не настроена: нет AZURE_SPEECH_KEY / AZURE_SPEECH_REGION в .env.");
    console.log("Создайте ресурс Azure AI Speech (тариф F0, раздел 7.3 PROJECT.md) и добавьте ключ.");
    console.log("Пока этот шаг пропущен — приложение использует голос браузера (src/lib/audio.ts).");
    return;
  }

  if (!fs.existsSync(DATA_PATH)) {
    console.error(`Нет ${path.relative(ROOT, DATA_PATH)}. Сначала запустите npm run build:data.`);
    process.exit(1);
  }

  const data: WordsData = JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));
  fs.mkdirSync(path.join(AUDIO_DIR, "de"), { recursive: true });
  fs.mkdirSync(path.join(AUDIO_DIR, "ru"), { recursive: true });
  fs.mkdirSync(path.join(AUDIO_DIR, "am"), { recursive: true });

  console.log(`Ключ есть (регион ${region}), но synthesize() ещё не реализован — см. комментарий`);
  console.log(`в начале файла. Слов в данных: ${data.entries.length}.`);
}

main();
