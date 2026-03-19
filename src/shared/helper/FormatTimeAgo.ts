export function timeAgo(dateString: string) {
    const now = new Date();
    const past = new Date(dateString);

    const diffMs = now.getTime() - past.getTime();
    const diffMin = Math.floor(diffMs / 60000);

    if (diffMin < 1) return "just now";
    if (diffMin < 60) return `${diffMin} min ago`;

    const diffHour = Math.floor(diffMin / 60);
    if (diffHour < 24) return `${diffHour} hr ago`;

    const diffDay = Math.floor(diffHour / 24);
    return `${diffDay} day ago`;
}