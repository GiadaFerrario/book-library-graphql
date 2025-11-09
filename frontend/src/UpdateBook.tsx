import React, { useState, useEffect } from 'react';
import { useMutation, gql } from '@apollo/client';
import { GET_BOOKS } from './BookList';
import { Book } from './types';
import {GENRES} from "./consts";

const UPDATE_BOOK = gql`
  mutation UpdateBook($id: ID!, $title: String, $author: String, $year: Int, $genre: String) {
    updateBook(id: $id, title: $title, author: $author, year: $year, genre: $genre) {
      id
      title
      author
      year
      genre
    }
  }
`;

interface UpdateBookProps {
    book: Book;
    onClose: () => void;
}

function UpdateBook({ book, onClose }: UpdateBookProps) {
    const [title, setTitle] = useState(book.title);
    const [author, setAuthor] = useState(book.author);
    const [year, setYear] = useState(book.year.toString());
    const [genre, setGenre] = useState(book.genre);

    const [updateBook] = useMutation<
        { updateBook: Book },
        { id: string; title?: string; author?: string; year?: number; genre?: string }
    >(UPDATE_BOOK, { refetchQueries: [GET_BOOKS] });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateBook({
            variables: {
                id: book.id,
                title,
                author,
                year: parseInt(year),
                genre
            }
        });
        onClose();
    };

    return (
        <form onSubmit={handleSubmit} style={{ margin: '20px 0', display: 'flex', flexDirection: 'column', gap: '10px', padding: '15px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#f0f8ff' }}>
            <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
            <input value={author} onChange={e => setAuthor(e.target.value)} placeholder="Author" style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
            <input value={year} onChange={e => setYear(e.target.value)} placeholder="Year" style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
            <select
                value={genre}
                onChange={e => setGenre(e.target.value)}
                style={{ flex: '2 1 150px', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
            >
                {GENRES.map(g => (
                    <option key={g} value={g}>{g}</option>
                ))}
            </select>
            <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" style={{ padding: '8px', borderRadius: '4px', border: 'none', backgroundColor: '#4CAF50', color: '#fff', cursor: 'pointer' }}>Update Book</button>
                <button type="button" onClick={onClose} style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', background: '#fff', cursor: 'pointer' }}>Cancel</button>
            </div>
        </form>
    );
}

export default UpdateBook;
