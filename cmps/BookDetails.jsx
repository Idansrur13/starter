export default function BookDetails(book) {
    return (
                 <div className='book-card' >
                        <p>{book.title}</p>
                        <p>{book.subtitle}</p>
                        <p>{book.pageCount}</p>
                    </div>
    )
}