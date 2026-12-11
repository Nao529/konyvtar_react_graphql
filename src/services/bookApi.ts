import type { BookType, BookInput, UpdateBookInput } from "../types/bookType";

const GRAPHQL_URL = "/graphql";

async function graphqlRequest<T>(
    query: string,
    variables?: Record<string, unknown>
): Promise<T> {
    const response = await fetch(GRAPHQL_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify({
            query,
            variables
        })
    });
    if (!response.ok) {
        throw new Error("Hiba történt a szerverrel való kommunikáció során.");
    }
    const result = await response.json();
    if (result.errors) {
        throw new Error(result.errors[0].message);
    }
    return result.data;
}

export async function getBooks(): Promise<BookType[]> {
    const query = `
        query {
            books {
                id
                title
                author
                category
                published_year
                available
            }
        }`;
    const data = await graphqlRequest<{ books: BookType[] }>(query);
    return data.books;
}

export async function getBook(id: string): Promise<BookType> {
    const query = `
        query GetBook($id: ID!) {
            book(id: $id) {
                id
                title
                author
                category
                published_year
                available
            }
        }`;
    const data = await graphqlRequest<{ book: BookType }>(
        query,
        { id }
    );
    return data.book;
}

export async function createBook(input: BookInput): Promise<BookType> {
    const query = `
        mutation CreateBook($input: CreateBookInput!) {
            createBook(input: $input) {
                id
                title
                author
                category
                published_year
                available
            }
        }`;
    const data = await graphqlRequest<{ createBook: BookType }>(
        query,
        { input }
    );
    return data.createBook;
}

export async function updateBook(id: string, input: UpdateBookInput): Promise<BookType> {
    const query = `
        mutation UpdateBook($id: ID!, $input: UpdateBookInput!) {
            updateBook(id: $id, input: $input) {
                id
                title
                author
                category
                published_year
                available
            }
        }`;
    const data = await graphqlRequest<{ updateBook: BookType }>(
        query,
        { id, input }
    );
    return data.updateBook;
}

export async function deleteBook(id: string): Promise<BookType | null> {
    const query = `
        mutation DeleteBook($id: ID!) {
            deleteBook(id: $id) {
                id
                title
            }
        }`;
    const data = await graphqlRequest<{ deleteBook: BookType | null }>(
        query,
        { id }
    );
    return data.deleteBook;
}
