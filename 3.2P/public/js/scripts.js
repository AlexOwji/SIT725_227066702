
/*
 * SIT725 Task 3.2P - BookShelf
 * Load books from the Express REST API
 * and display them using Materialize cards.
 */

// Create a Materialize card for one book
const addBookCard = (book) => {
  const column = $('<div>').addClass('col s12 m6 l4');
  const card = $('<div>').addClass('card medium book-card');

  // Book cover
  const imageSection = $('<div>')
    .addClass('card-image waves-effect waves-block waves-light');

  const image = $('<img>')
    .addClass('activator')
    .attr('src', book.image)
    .attr('alt', `Cover illustration for ${book.title}`);

  imageSection.append(image);

  // Book title and author
  const content = $('<div>').addClass('card-content');

  const title = $('<span>')
    .addClass('card-title activator grey-text text-darken-4')
    .text(book.title);

  title.append(
    $('<i>').addClass('material-icons right').text('more_vert')
  );

  const author = $('<p>').text(`By ${book.author}`);

  content.append(title, author);

  // Materialize card reveal
  const reveal = $('<div>').addClass('card-reveal');

  const revealTitle = $('<span>')
    .addClass('card-title grey-text text-darken-4')
    .text(book.title);

  revealTitle.append(
    $('<i>').addClass('material-icons right').text('close')
  );

  const description = $('<p>')
    .addClass('card-text')
    .text(book.description);

  reveal.append(revealTitle, description);

  // Add card to the page
  card.append(imageSection, content, reveal);
  column.append(card);

  $('#card-section').append(column);
};

// Retrieve books from the Express API
const loadBooks = () => {
  $('#status-message').text('Loading books...');

  $.get('/api/books')
    .done((books) => {
      $('#card-section').empty();

      if (!Array.isArray(books) || books.length === 0) {
        $('#status-message').text('No books available.');
        return;
      }

      books.forEach((book) => {
        addBookCard(book);
      });

      $('#status-message').text(
        `${books.length} books loaded from the Express API.`
      );
    })
    .fail((error) => {
      console.error('Failed to load books:', error);

      $('#status-message').text(
        'Unable to load books. Please try again.'
      );
    });
};

// Run when the webpage is ready
$(document).ready(function () {
  loadBooks();
});
