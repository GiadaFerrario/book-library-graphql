import React, {JSX} from 'react';
import { useMutation, gql } from '@apollo/client';
import { GET_BOOKS } from './BookList';
import { IconBaseProps } from 'react-icons/lib';

interface DeleteBookProps {
    bookId: string;
    children?: (props: IconBaseProps) => JSX.Element;
}

const DELETE_BOOK = gql`
  mutation DeleteBook($id: ID!) {
    deleteBook(id: $id) {
      id
      title
    }
  }
`;

function DeleteBook({ bookId, children }: DeleteBookProps) {
    const [deleteBook] = useMutation(DELETE_BOOK, {
        variables: { id: bookId },
        refetchQueries: [{ query: GET_BOOKS }],
    });

    return (
        <button
            onClick={() => {
                if (window.confirm('Are you sure you want to delete this book?')) {
                    deleteBook();
                }
            }}
            style={{ border: 'none', background: 'none', cursor: 'pointer' }}
            title="Delete Book"
        >
            {children ? children({}) : <span style={{ color: '#f44336' }}>🗑️</span>}
        </button>
    );
}

export default DeleteBook;
