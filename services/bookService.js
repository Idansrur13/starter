import { storageService } from './async-storage.service.js'
import { utilService } from './util.service.js'
import { bookStarter } from './books.js'

const BOOK_KEY = 'bookDB'
_createBooks()

export const bookService = {
  query,
  get,
  remove,
  save,
}

function query() {
  return storageService.query(BOOK_KEY)
}

function get(bookId) {
  return storageService.get(BOOK_KEY, bookId)
}

function remove(bookId) {
  return storageService.remove(BOOK_KEY, bookId)
}

function save(book) {
  if (book.id) return storageService.put(BOOK_KEY, book)
  else return storageService.post(BOOK_KEY, book)
}

function _createBooks() {
  let booksInStorage = utilService.loadFromStorage(BOOK_KEY)
  if (!booksInStorage || !booksInStorage.length) {
    utilService.saveToStorage(BOOK_KEY, bookStarter)
  }
}
