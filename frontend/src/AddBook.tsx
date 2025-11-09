import React, { useState } from 'react';
import { useMutation, gql } from '@apollo/client';
import { GET_BOOKS } from './BookList';
import {GENRES} from "./consts";

const ADD_BOOK = gql`
  mutation AddBook($title: String!, $author: String!, $year: Int!, $genre: String!) {
    addBook(title: $title, author: $author, year: $year, genre: $genre) {
      id
      title
      author
      year
      genre
    }
  }
`;

function AddBook() {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [year, setYear] = useState('');
    const [genre, setGenre] = useState("Select genre");

    const [addBook] = useMutation(ADD_BOOK, {
        refetchQueries: [{ query: GET_BOOKS }],
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !author || !year || genre === "Select genre") return;

        addBook({ variables: { title, author, year: parseInt(year), genre } });

        // Reset form
        setTitle('');
        setAuthor('');
        setYear('');
        setGenre('');
        setGenre("Select genre");
    };

    const isDisabled = !title || !author || !year || genre === "Select genre";

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                display: 'flex',
                gap: '10px',
                flexWrap: 'wrap',
                alignItems: 'center',
            }}
        >
            <input
                placeholder="Title"
                value={title}
                onChange={e => setTitle(e.target.value)}
                style={{ flex: '2 1 200px', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
            />
            <input
                placeholder="Author"
                value={author}
                onChange={e => setAuthor(e.target.value)}
                style={{ flex: '2 1 200px', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
            />
            <input
                type="number"
                placeholder="Year"
                value={year}
                onChange={e => setYear(e.target.value)}
                style={{ flex: '1 1 100px', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
            />
            <select
                value={genre}
                onChange={e => setGenre(e.target.value)}
                style={{ flex: '2 1 150px', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
            >
                <option value="Select genre">Select genre</option>
                {GENRES.map(g => (
                    <option key={g} value={g}>{g}</option>
                ))}
            </select>
            <button
                type="submit"
                disabled={isDisabled}
                style={{
                    flex: '0 1 80px',
                    padding: '8px',
                    borderRadius: '6px',
                    backgroundColor: isDisabled ? '#ccc' : '#4CAF50',
                    color: '#fff',
                    border: 'none',
                    cursor: isDisabled ? 'not-allowed' : 'pointer',
                }}
            >
                Add
            </button>
        </form>
    );
}

export default AddBook;
