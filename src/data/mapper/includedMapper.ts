export const mapIncluded = (included: any[] = []) => {
    const routes: Record<string, any> = {};
    const trips: Record<string, any> = {};

    included.forEach((item) => {
        if (item.type === "route") {
            routes[item.id] = item;
        }

        if (item.type === "trip") {
            trips[item.id] = item;
        }
    });

    return { routes, trips };
};