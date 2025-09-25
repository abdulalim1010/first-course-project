"use client";
import { useEffect, useState } from "react";

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/books")
      .then((res) => res.json())
      .then((data) => {
        // If the response is an array, use it. Otherwise, empty array.
        if (Array.isArray(data)) {
          setBooks(data);
        } else {
          console.error("Expected array but got:", data);
          setBooks([]);
        }
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setBooks([]);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center py-8">Loading books...</p>;
  if (!books.length) return <p className="text-center py-8">No books found.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {books.map((book) => (
        <div key={book._id} className="p-4 border rounded shadow">
          <h2 className="font-bold text-lg">{book.title}</h2>
          <p>{book.author}</p>
          <p>${book.price}</p>
        </div>
      ))}
    </div>
  );
}
