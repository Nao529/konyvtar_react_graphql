import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { BookType } from "../types/bookType";
import { getBooks } from "../services/bookApi";

type BookContextType = {
    books: BookType[];
    loading: boolean;
    error: string | null;
};

const BookContext = createContext<BookContextType | undefined>(undefined);
type BookProviderProps = {
    children: ReactNode;
};

export function BookProvider({ children }: BookProviderProps) {
    const [books, setBooks] = useState<BookType[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        async function loadBooks() {
            try {
                const data = await getBooks();
                setBooks(data);
            } catch (err) {
                setError(
                    err instanceof Error ? err.message : "Hiba tortent a konyvek betoltesekor."
                );
            } finally {
                setLoading(false);
            }
        }
        loadBooks();
    }, []);
    return (
        <BookContext.Provider value={{ books, loading, error }}>
            {children}
        </BookContext.Provider>
    );
}

export function useBooks() {
    const context = useContext(BookContext);
    if (!context) {
        throw new Error("A useBooks csak BookProvideren belul hasznalhato.");
    }
    return context;
}
