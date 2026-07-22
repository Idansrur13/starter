
const { useEffect ,useState} = React

import {bookService, getBooks} from '../services/bookService.js'
import BookList from './BookList.jsx'
export function BookIndex() {
    const [books, setBooks] = useState(null)
useEffect(()=> {
 bookService.query().then(setBooks)
 
},[])
    if (!books) return <div>Loading...</div>

    return( 
        <div className=''>
            <BookList books={books} />
            
        </div>
    )
}