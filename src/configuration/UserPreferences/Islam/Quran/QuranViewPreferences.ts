import {autorun, makeAutoObservable} from "mobx";
import {QuranTranslationPreferences} from "@/configuration/UserPreferences/Islam/Quran/QuranTranslationPreferences";

/**
 * How Qur'an pages are shown (persisted in localStorage).
 * The Arabic font is shared with hadiths: see ArabicFontPreferences.
 */
export class QuranViewPreferences {
    private static _instance: QuranViewPreferences | null = null;

    private _shouldTranslationShown: boolean = true;
    private _shouldTransliterationShown: boolean = true;
    private _shouldVerseTextShown: boolean = true;

    private _fontSize: number = 32;
    public static MAX_FONT_SIZE: number = 108;
    public static MIN_FONT_SIZE: number = 8;

    private _hydrated: boolean = false;

    public readonly TranslationPreferences: QuranTranslationPreferences = QuranTranslationPreferences.getInstance();

    public static getInstance(): QuranViewPreferences {
        if (this._instance === null)
            this._instance = new QuranViewPreferences();

        return this._instance;
    }

    private constructor() {
        makeAutoObservable(this);
    }

    public hydrate() {
        // A second call would register a second autorun.
        if (this._hydrated) return;
        if (typeof window !== "undefined") {
            this._hydrated = true;
            const savedData = localStorage.getItem("quran_view_prefs");
            if (savedData) {
                try {
                    const parsed = JSON.parse(savedData);
                    this._fontSize = parsed._fontSize ?? 32;
                    this._shouldTranslationShown = parsed._shouldTranslationShown ?? true;
                    this._shouldTransliterationShown = parsed._shouldTransliterationShown ?? true;
                    this._shouldVerseTextShown = parsed._shouldVerseTextShown ?? true;
                } catch (error) {
                    console.error("Hydration failed", error);
                }
            }

            autorun(() => {
                localStorage.setItem("quran_view_prefs", JSON.stringify({
                    _fontSize: this._fontSize,
                    _shouldTranslationShown: this._shouldTranslationShown,
                    _shouldTransliterationShown: this._shouldTransliterationShown,
                    _shouldVerseTextShown: this._shouldVerseTextShown,
                }));
            });
        }
    }

    public get shouldTranslationShown(): boolean {
        return this._shouldTranslationShown;
    }

    public set shouldTranslationShown(value: boolean) {
        this._shouldTranslationShown = value;
    }

    public toggleTranslationShown(): void {
        this.shouldTranslationShown = !this.shouldTranslationShown;
    }

    public get shouldTransliterationShown(): boolean {
        return this._shouldTransliterationShown;
    }

    public set shouldTransliterationShown(value: boolean) {
        this._shouldTransliterationShown = value;
    }

    public toggleTransliterationShown(): void {
        this.shouldTransliterationShown = !this.shouldTransliterationShown;
    }

    public get shouldVerseTextShown(): boolean {
        return this._shouldVerseTextShown;
    }

    public set shouldVerseTextShown(value: boolean) {
        this._shouldVerseTextShown = value;
    }

    public toggleVerseTextShown(): void {
        this.shouldVerseTextShown = !this.shouldVerseTextShown;
    }

    public get fontSize(): number {
        return this._fontSize;
    }

    public set fontSize(value: number) {
        if (value < QuranViewPreferences.MIN_FONT_SIZE)
            this._fontSize = QuranViewPreferences.MIN_FONT_SIZE;
        else if (value > QuranViewPreferences.MAX_FONT_SIZE)
            this._fontSize = QuranViewPreferences.MAX_FONT_SIZE;
        else
            this._fontSize = value;
    }


}