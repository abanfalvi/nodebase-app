import {parseAsInteger, parseAsString} from "nuqs/server";
import { PAGINATION } from "@/config/constants";

export const credentialsParams = {
    page: parseAsInteger
        .withDefault(PAGINATION.DEFAULT_PAGE)
        .withOptions({clearOnDefault: true}), // if it hits the default page, it removes the param (?page=1)
    pageSize: parseAsInteger
        .withDefault(PAGINATION.DEFAULT_PAGE_SIZE)
        .withOptions({clearOnDefault: true}),
    search: parseAsString
        .withDefault("")
        .withOptions({clearOnDefault: true}),
};