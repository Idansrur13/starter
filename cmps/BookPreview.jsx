export default function BookPreview({book ,showMore}) {
    return (
         <div className='book-card' onClick={()=> showMore(book)} >
            <img src={book.thumbnail}/>
                        <p className="title">{book.title}</p>
                        <p>{book.subtitle}</p>
                        <div className="book-pirce-pages">
                            <div>

        עמודים

                        <p>{book.pageCount}</p>
                            </div>
                            <div>

                        מחיר
                        <p>{book.listPrice.amount}</p>
                            </div>
                        </div>
                    </div>
    )
}