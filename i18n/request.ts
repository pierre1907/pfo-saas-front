import { getRequestConfig } from "next-intl/server";

import fr from "../messages/fr.json";
import en from "../messages/en.json";
import wo from "../messages/wo.json";

const messagesMap: Record<string, any> = {
    fr,
    en,
    wo
};

export default getRequestConfig(async ({ locale }) => {
    const selectedLocale = locale ?? "fr";

    return {
        locale: selectedLocale,
        messages: messagesMap[selectedLocale] ?? fr
    };
});