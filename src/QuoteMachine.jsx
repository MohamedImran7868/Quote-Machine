import { useState } from "react";
import CategoryPicker from "./CategoryPicker.jsx";
import QuoteList from "./QuoteList.jsx";

function QuoteMachine() {
    const [category, setCategory] = useState("");
    const [refreshCount, setRefreshCount] = useState(0);

    return (
        <main className="quote-machine">
            <header className="page-header">
                <h1>Quote Machine</h1>
                <div className="controls">
                    <CategoryPicker value={category} onChange={setCategory} />
                    <button className="btn" onClick={() => setRefreshCount(count => count + 1)}>
                        New quotes
                    </button>
                </div>
            </header>
            {/* A new key starts a fresh list whenever the category changes or the user refreshes. */}
            <QuoteList key={`${category}-${refreshCount}`} category={category} />
        </main>
    );
}

export default QuoteMachine;
