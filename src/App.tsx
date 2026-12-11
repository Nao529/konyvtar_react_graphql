import Books from "./components/Books";
import "./App.css";

function App() {
    return (
        <div className="container">
            <header>
                <h1>Könyvtár</h1>
            </header>
            <main>
                <h2>Könyvek listája</h2>
                <Books />
            </main>
            <footer>
                <p>Könyvtár alkalmazás - GraphQL API</p>
            </footer>
        </div>
    );
}
export default App;
