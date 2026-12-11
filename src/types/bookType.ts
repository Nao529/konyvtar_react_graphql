export type BookType = {
    id: string;
    title: string;
    author: string;
    category: string;
    published_year: number | null;
    available: boolean;
};

export type BookInput = {
    title: string;
    author: string;
    category: string;
    published_year?: number | null;
    available?: boolean;
};

export type UpdateBookInput = {
    title?: string;
    author?: string;
    category?: string;
    published_year?: number | null;
    available?: boolean;
};
