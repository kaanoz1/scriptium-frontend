import {noCredentialsApiClient} from "@/lib/NoCredentialApiClient";
import {Response} from "@/util/types/Response";
import {EnvGuard} from "@/util/EnvGuard";
import {logger} from "@/lib/Logger";
import {SerializedResponseConverter} from "@/util/types/SerializedResponse";
import {failureStatus} from "@/tool/Fetchers/failureStatus";
import {TRootUpToQuran} from "@/dto/Islam/Quran/Root/UpToQuran";
import {TRootPlain} from "@/dto/Islam/Quran/Root/Plain";
import {TRootWithWordCount} from "@/dto/Islam/Quran/Root/WithWordCount";

export class RootController {
    private static _instance: RootController | null = null;

    private constructor() {
    }

    public static getInstance(): RootController {
        if (!RootController._instance) {
            RootController._instance = new RootController();
        }
        return RootController._instance;
    }

    public async get(latin: string){
        try {
            const res = await noCredentialsApiClient.get<Response<TRootUpToQuran>>(`/api/islam/quranic/root/${latin}`);

            if (EnvGuard.isDevelopment)
                logger.info("Requested to : " + res.config.url)


            return SerializedResponseConverter.toSerializedResponse(res);
        } catch (e) {

            // So that if we use that variable even though ResponseCode is not OK, it should fail.
            const fallbackData = undefined as unknown as object as TRootUpToQuran;


            return SerializedResponseConverter.createErrorResponse<TRootUpToQuran>(
                failureStatus(e, "RootController.get"),
                fallbackData
            );
        }

    }


    public async list(){
        try {
            const res = await noCredentialsApiClient.get<Response<Array<TRootPlain>>>(`/api/islam/quranic/root/list`);

            if (EnvGuard.isDevelopment)
                logger.info("Requested to : " + res.config.url)


            return SerializedResponseConverter.toSerializedResponse(res);
        } catch (e) {

            // So that if we use that variable even though ResponseCode is not OK, it should fail.
            const fallbackData = undefined as unknown as object as TRootPlain[];


            return SerializedResponseConverter.createErrorResponse<TRootPlain[]>(
                failureStatus(e, "RootController.list"),
                fallbackData
            );
        }

    }

    public async listAdvanced(){
        try {
            const res = await noCredentialsApiClient.get<Response<Array<TRootWithWordCount>>>(`/api/islam/quranic/root/list/advanced`);

            if (EnvGuard.isDevelopment)
                logger.info("Requested to : " + res.config.url)


            return SerializedResponseConverter.toSerializedResponse(res);
        } catch (e) {

            // So that if we use that variable even though ResponseCode is not OK, it should fail.
            const fallbackData = undefined as unknown as object as TRootWithWordCount[];


            return SerializedResponseConverter.createErrorResponse<TRootWithWordCount[]>(
                failureStatus(e, "RootController.listAdvanced"),
                fallbackData
            );
        }

    }
}