import {noCredentialsApiClient} from "@/lib/NoCredentialApiClient";
import {logger} from "@/lib/Logger";
import {SerializedResponseConverter} from "@/util/types/SerializedResponse";
import {failureStatus} from "@/tool/Fetchers/failureStatus";
import {Response} from "@/util/types/Response";
import {TChapterWithVerseCount} from "@/dto/Islam/Quran/Chapter/WithVerseCount";
import {TChapterWithVerses} from "@/dto/Islam/Quran/Chapter/WithVerses";
import {EnvGuard} from "@/util/EnvGuard"


export class ChapterController {
    private static _instance: ChapterController | null = null;

    private constructor() {
    }

    public static getInstance(): ChapterController {
        if (!this._instance) this._instance = new ChapterController();
        return this._instance;
    }

    public async list() {
        try {
            const res = await noCredentialsApiClient.get<Response<Array<TChapterWithVerseCount>>>("/api/islam/quranic/chapter/list");

            if (EnvGuard.isDevelopment)
                logger.info("Requested to : " + res.config.url)

            return SerializedResponseConverter.toSerializedResponse(res);
        } catch (e) {
            return SerializedResponseConverter.createErrorResponse<TChapterWithVerseCount[]>(
                failureStatus(e, "ChapterController.list"),
                []
            );
        }
    }

    public async get(chapterNumber: number) {
        try {
            const res = await noCredentialsApiClient.get<Response<TChapterWithVerses>>(`/api/islam/quranic/chapter/${chapterNumber}`);

            logger.info("Requested to : " + res.config.url)

            return SerializedResponseConverter.toSerializedResponse(res);
        } catch (e) {

            const fallbackData = {
                sequence: 0,
                verses: [],
                meanings: [],
                name: "Unknown",
            }

            return SerializedResponseConverter.createErrorResponse<TChapterWithVerses>(
                failureStatus(e, "ChapterController.get"),
                fallbackData
            );
        }
    }
}