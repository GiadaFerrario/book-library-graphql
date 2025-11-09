import React from 'react';
import BookList from './BookList';
import AddBook from './AddBook';

function App() {
    return (
        <div style={{ padding: '20px' }}>
            <h1 style={{ textAlign: 'center', color: '#333' }}>📚 Book Library</h1>
            <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>


            <div style={{ marginBottom: '30px', padding: '15px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
                <AddBook />
            </div>
            <BookList />
            </div>
        </div>
    );
}

export default App;
