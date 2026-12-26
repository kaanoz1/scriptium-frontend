import {TChapterPlain} from "@/dto/Islam/Quran/Chapter/Plain";
import {TMeaningPlain} from "@/dto/Shared/Meaning/Plain";
import {TTransliterationPlain} from "@/dto/Shared/Transliteration/Plain";

export type TChapterComplete = {
    meanings: Array<TMeaningPlain>
    transliterations?: Array<TTransliterationPlain>
} & TChapterPlain;