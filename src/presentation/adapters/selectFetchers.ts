import { getRoutesUseCase, getTripsUseCase } from "../../di/container";
import type { LoadOptions } from "react-select-async-paginate";
import type { SelectOption } from "../../shared/types/SelectOption";
import type { GroupBase } from "react-select";



type Additional = {
    page: number;
};

export const loadRouteOptions: LoadOptions<
    SelectOption,
    any,
    Additional
> = async (search, _loadedOptions, additional) => {
    const page = additional?.page ?? 0;
    const res = await getRoutesUseCase.execute(search, page);

    return {
        options: res.data.map((r) => ({
            label: r.name,
            value: r.id,
        })),
        hasMore: res.hasNext,
        additional: { page: page + 1 },
    };
};


export const loadTripOptions: LoadOptions<
    SelectOption,
    any,
    Additional
> = async (search, _loadedOptions, additional) => {
    const page = additional?.page ?? 0;
    const res = await getTripsUseCase.execute(search, page);

    return {
        options: res.data.map((t) => ({
            label: t.headsign,
            value: t.id,
        })),
        hasMore: res.hasNext,
        additional: { page: page + 1 },
    };
};

function extractValues(
    options: readonly (SelectOption | GroupBase<SelectOption>)[]
) {
    const values: string[] = [];

    options.forEach((opt) => {
        if ("value" in opt) {
            values.push(opt.value);
        } else {
            opt.options.forEach((o) => values.push(o.value));
        }
    });

    return values;
}

export const createTripLoader = (
    routeIds: string[]
): LoadOptions<SelectOption, GroupBase<SelectOption>, Additional> => {
    return async (search, loadedOptions, additional) => {
        const page = additional?.page ?? 0;

        const res = await getTripsUseCase.execute(search, page, routeIds);


        const existingIds = new Set(extractValues(loadedOptions));

        const options = res.data
            .filter((t) => !existingIds.has(t.id))
            .map((t) => ({
                label: `${t.headsign} (${t.id})`,
                value: t.id,
            }));

        return {
            options,
            hasMore: res.hasNext,
            additional: { page: page + 1 },
        };
    };
};