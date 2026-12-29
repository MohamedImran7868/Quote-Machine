import { useEffect, useState } from "react";
import { fetchCategories } from "./quoteApi.js";

function formatCategory(category) {
    return category.charAt(0).toUpperCase() + category.slice(1);
}

function CategoryPicker({ value, onChange }) {
    const [categories, setCategories] = useState([]);
    const [hasFailed, setHasFailed] = useState(false);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        setHasFailed(false);
        fetchCategories(controller.signal)
            .then(tags => {
                if (!controller.signal.aborted) {
                    setCategories([...tags].sort());
                }
            })
            .catch(error => {
                if (!controller.signal.aborted) {
                    console.error("Error fetching categories:", error);
                    setHasFailed(true);
                }
            });

        return () => controller.abort();
    }, [attempt]);

    return (
        <div className="category-picker">
            <label htmlFor="category">Category</label>
            <select id="category" value={value} onChange={event => onChange(event.target.value)}>
                <option value="">All categories</option>
                {categories.map(category => (
                    <option key={category} value={category}>{formatCategory(category)}</option>
                ))}
            </select>
            {hasFailed && (
                <button className="link-btn" onClick={() => setAttempt(number => number + 1)}>
                    Couldn&apos;t load categories. Try again
                </button>
            )}
        </div>
    );
}

export default CategoryPicker;
