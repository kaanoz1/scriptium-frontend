import {noCredentialsApiClient} from "@/lib/NoCredentialApiClient";
import {TTranslationComplete} from "@/dto/Islam/Quran/Translation/Complete";
import {EnvGuard} from "@/util/EnvGuard";
import {logger} from "@/lib/Logger";
import {SerializedResponseConverter, TSerializedResponse} from "@/util/types/SerializedResponse";
import {failureStatus} from "@/tool/Fetchers/failureStatus";
import {Response} from "@/util/types/Response";
import {TranslationComplete} from "@/classes/Islam/Quran/Translation/Complete";

export class TranslationController {
    private static _instance: TranslationController | null = null;

    private constructor() {
    }

    public static getInstance(): TranslationController {
        if (!TranslationController._instance) {
            TranslationController._instance = new TranslationController();
        }
        return TranslationController._instance;
    }

    public async list(): Promise<TSerializedResponse<TTranslationComplete[]>> {
        try {
            const res = await noCredentialsApiClient.get<Response<TTranslationComplete[]>>(`/api/islam/quranic/translation/list`);

            if (EnvGuard.isDevelopment)
                logger.info("Requested to : " + res.config.url)


            return SerializedResponseConverter.toSerializedResponse(res);
        } catch (e) {

            const fallbackData = undefined as unknown as object as TTranslationComplete[];


            return SerializedResponseConverter.createErrorResponse<TTranslationComplete[]>(
                failureStatus(e, "TranslationController.list"),
                fallbackData
            );
        }

    }

}