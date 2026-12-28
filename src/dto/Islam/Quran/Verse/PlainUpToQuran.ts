import {TVersePlain} from "@/dto/Islam/Quran/Verse/Plain";
import {TChapterUpToQuran} from "@/dto/Islam/Quran/Chapter/UpToQuran";

export type TVersePlainUpToQuran = {
    chapter: TChapterUpToQuran
} & TVersePlain;