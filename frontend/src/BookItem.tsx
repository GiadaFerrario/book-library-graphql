import React, { useState } from 'react';
import { Book } from './types';
import { FaEdit, FaTrash } from 'react-icons/fa';
import { IconBaseProps } from 'react-icons/lib';
import DeleteBook from "./DeleteBook";

// @ts-ignore
const FaEditIcon = (props: IconBaseProps) => <FaEdit {...props} />;
// @ts-ignore
const FaTrashIcon = (props: IconBaseProps) => <FaTrash {...props} />;

interface BookItemProps {
    book: Book;
    onEdit: (id: string) => void;
}

function BookItem({ book, onEdit }: BookItemProps) {
    const [hover, setHover] = useState(false);

    return (
        <li
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px',
                marginBottom: '10px',
                borderRadius: '6px',
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                backgroundColor: hover ? '#e0e0e0' : '#fff', // cambia colore al hover
                transition: 'background-color 0.2s ease', // transizione morbida
            }}
        >
            <div style={{ flex: 1 }}>
                <strong>{book.title}</strong> by {book.author} ({book.year}) - {book.genre}
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
                <button
                    onClick={() => onEdit(book.id)}
                    style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#4CAF50' }}
                    title="Edit Book"
                >
                    <FaEditIcon size={18} />
                </button>

                <DeleteBook bookId={book.id}>
                    {(props: IconBaseProps) => <FaTrashIcon {...props} size={18} color="#f44336" />}
                </DeleteBook>
            </div>
        </li>
    );
}

export default BookItem;
