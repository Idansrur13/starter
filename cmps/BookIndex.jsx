
const { useEffect ,useState} = React

import {bookService} from '../services/bookService.js'
import BookList from './BookList.jsx'
import BookFilter from './BookFilter.jsx'
import BookDetails from './BookDetails.jsx'


export function BookIndex() {
    const [books, setBooks] = useState(null)
        const [filter, setFilter] = useState({})
        const [showMoreBook, setShowMoreBook] = useState(null)


useEffect(()=> {
 bookService.query(filter).then(setBooks)
 console.log(showMoreBook)
},[filter])


    if (!books) return <div>Loading...</div>

    return( 
        <div className='book-index'>
            <BookFilter initFilter={filter} changeFilter={setFilter}/>
            <BookList books={books} showMore={b=> setShowMoreBook(b)}/>
               <h3>
                Book details
                </h3> 
        <BookDetails Book={showMoreBook}/>
        </div>
    )
}