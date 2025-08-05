import React from "react";
import Book from "./Book";



function BookList(){
const books = ['48 Laws of Power','Atomic Habits','Harry Potter','The river and the Source','Chozi la Heri','Kigogo'];

return (
    <div>
        <ol>
            {books.map((book, index)=>{
                <li key={index}>
                  <Book title={book.title}/>
                </li>
            })}
        </ol>
        
        <p>
            <Book />
        </p>
    </div>

);
console.log(BookList)


};
export default BookList;
