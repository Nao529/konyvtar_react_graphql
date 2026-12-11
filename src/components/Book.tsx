import type { BookType } from "../types/bookType";

type BookProps = {
    book: BookType;
};

function Book({ book }: BookProps) {
    return (
        <div className="book">
            <h3>{book.title}</h3>
            <p><strong>Szerző:</strong> {book.author}</p>
            <p><strong>Kategória:</strong> {book.category}</p>
            <p><strong>Kiadás éve:</strong> {book.published_year ?? "Ismeretlen"}</p>
            <p>
                <strong>Elérhetőség:</strong>{" "}
                {book.available ? "Elérhető" : "Kikölcsönözve"}
            </p>
        </div>
    );
}
export default Book;
