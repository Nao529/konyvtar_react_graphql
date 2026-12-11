import { useBooks } from "../contexts/BookContext";
import Book from "./Book";

function Books() {
    const { books, loading, error } = useBooks();
    if (loading) {
        return <p>Könyvek betöltése...</p>;
    }
    if (error) {
        return <p className="error">{error}</p>;
    }
    return (
        <div className="books">
            {books.length === 0 ? (
                <p>Nincsenek könyvek.</p>
            ) : (
                books.map((book) => (
                    <Book key={book.id} book={book} />
                ))
            )}
        </div>
    );
}
export default Books;
