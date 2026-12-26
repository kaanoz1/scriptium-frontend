import {TChapterComplete} from "@/dto/Islam/Quran/Chapter/Complete";
import {ChapterPlain} from "./Plain";
import {MeaningPlain} from "@/classes/Shared/Meaning/Plain";
import {TransliterationPlain} from "@/classes/Shared/Transliteration/Plain";

export class ChapterComplete extends ChapterPlain {
    private readonly _meanings: ReadonlyArray<MeaningPlain>;
    private readonly _transliterations: ReadonlyArray<TransliterationPlain>;

    constructor(data: TChapterComplete) {
        super(data);
        this._meanings = Object.freeze([...data.meanings].map(MeaningPlain.fromJson));
        this._transliterations = Object.freeze((data.transliterations ?? []).map(TransliterationPlain.fromJson));
    }

    static fromJson(data: TChapterComplete): ChapterComplete {
        return new ChapterComplete(data);
    }

    get meanings() {
        return this._meanings;
    }

    get transliterations() {
        return this._transliterations;
    }
}