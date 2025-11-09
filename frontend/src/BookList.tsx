import React, { useState } from 'react';
import { useQuery, gql } from '@apollo/client';
import UpdateBook from './UpdateBook';
import { Book } from './types';
import BookItem from "./BookItem";
import {GENRES} from "./consts";

export const GET_BOOKS = gql`
  query {
    books {
      id
      title
      author
      year
      genre
    }
  }
`;

function BookList() {
    const { loading, error, data } = useQuery<{ books: Book[] }>(GET_BOOKS);
    const [search, setSearch] = useState('');
    const [editingBookId, setEditingBookId] = useState<string | null>(null);
    const [searchGenre, setSearchGenre] = useState("All");

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error :(</p>;

    const filteredBooks = data!.books.filter(book =>
        (
            book.title.toLowerCase().includes(search.toLowerCase()) ||
            book.author.toLowerCase().includes(search.toLowerCase()) ||
            book.genre.toLowerCase().includes(search.toLowerCase()) ||
            book.year.toString().includes(search.toLowerCase())
        ) &&
        (searchGenre === "All" || book.genre === searchGenre)
    );

    return (
        <div >
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
                <input
                    type="text"
                    placeholder="Search by title, author, year or genre..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    style={{ flex: '3 1 300px', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
                />
                <select
                    value={searchGenre}
                    onChange={e => setSearchGenre(e.target.value)}
                    style={{ flex: '1 1 150px', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
                >
                    {["All", ...GENRES].map(g => (
                        <option key={g} value={g}>{g}</option>
                    ))}
                </select>
            </div>

            <ul style={{ listStyleType: 'none', padding: 0 }}>
                {filteredBooks.map(book => (
                    <BookItem
                        key={book.id}
                        book={book}
                        onEdit={(id) => setEditingBookId(editingBookId === id ? null : id)}
                    />
                ))}
            </ul>

            {editingBookId && (
                <UpdateBook
                    book={data!.books.find(b => b.id === editingBookId)!}
                    onClose={() => setEditingBookId(null)}
                />
            )}
        </div>
    );
}

export default BookList;
