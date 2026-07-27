export default function BookDetails({Book}) {

    if (!Book) return     console.log( Book,'bvvbsdgaasdgdf')

    console.log(Book, 'bvvbv')
    return (
                 <div className='book-details' >
                                <img src={Book.thumbnail}/>

                        <p>{Book.title}ff</p>
                        <p>{Book.subtitle}</p>
                        <p>{Book.pageCount}</p>
                    </div>
    )
}