import { ApolloServer, gql } from 'apollo-server';

interface Book {
    id: string;
    title: string;
    author: string;
    year: number;
    genre: string;
}

let books: Book[] = [
    { id: '1', title: '1984', author: 'George Orwell', year: 1949, genre: 'Dystopian' },
    { id: '2', title: 'The Hobbit', author: 'J.R.R. Tolkien', year: 1937, genre: 'Fantasy' }
];

const typeDefs = gql`
  type Book {
    id: ID!
    title: String!
    author: String!
    year: Int!
    genre: String!
  }

  type Query {
    books: [Book]
    book(id: ID!): Book
  }

  type Mutation {
    addBook(title: String!, author: String!, year: Int!, genre: String!): Book
    updateBook(id: ID!, title: String, author: String, year: Int, genre: String): Book
    deleteBook(id: ID!): Book
  }
`;

const resolvers = {
    Query: {
        books: () => books,
        book: (_: any, { id }: { id: string }) => books.find(b => b.id === id)
    },
    Mutation: {
        addBook: (_: any, { title, author, year, genre }: { title: string, author: string, year: number, genre: string }) => {
            const newBook: Book = { id: String(books.length + 1), title, author, year, genre };
            books.push(newBook);
            return newBook;
        },
        updateBook: (_: any, { id, title, author, year, genre }: { id: string, title?: string, author?: string, year?: number, genre?: string }) => {
            const book = books.find(b => b.id === id);
            if (!book) return null;
            if (title) book.title = title;
            if (author) book.author = author;
            if (year) book.year = year;
            if (genre) book.genre = genre;
            return book;
        },
        deleteBook: (_: any, args: {id: string}) => {
            const id = args.id;
            const deletedBook = books.find(b => b.id === id);
            if (!deletedBook) return null;

            books = books.filter(b => b.id !== id);

            return deletedBook;
        }
    }
};

const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
    console.log(`Server ready at ${url}`);
});
