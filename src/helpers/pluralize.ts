/** "1 review", "3 reviews". Only for nouns whose plural just adds an "s". */
export const pluralize = (count: number, noun: string): string =>
    `${count} ${count === 1 ? noun : `${noun}s`}`;
