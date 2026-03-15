const API = "http://localhost:3000/books";

let selectedBook = null;


/* Load books */

async function loadBooks(){

  const res = await fetch(API);
  const books = await res.json();

  const dropdown = document.getElementById("bookDropdown");

  dropdown.innerHTML = "";

  books.forEach(book => {

    const option = document.createElement("option");

    option.value = book._id;
    option.text = book.title;

    dropdown.appendChild(option);

  });

  displayBook();

}


/* Display book information */

async function displayBook(){

  const id = document.getElementById("bookDropdown").value;

  const res = await fetch(API + "/" + id);

  const book = await res.json();

  selectedBook = book;


  

  document.getElementById("bookInfo").innerHTML =

`
<h5>${book.title}</h5>

<hr>

<p><b>Authors:</b> ${book.authors}</p>
<p><b>Publisher:</b> ${book.publisher}</p>
<p><b>Pages:</b> ${book.num_pages}</p>
<p><b>Publication Date:</b> ${book.publication_date}</p>

<p>
<b>Average Rating:</b>
<span class="badge bg-warning text-dark">
⭐ ${book.average_rating.toFixed(2)}
</span>
</p>
`;

  `
  <p><b>Title:</b> ${book.title}</p>
  <p><b>Authors:</b> ${book.authors}</p>
  <p><b>Publisher:</b> ${book.publisher}</p>
  <p><b>Pages:</b> ${book.num_pages}</p>
  <p><b>Publication Date:</b> ${book.publication_date}</p>
  <p><b>Average Rating:</b> ${book.average_rating}</p>
  `;

}



/* Rate book */

async function rateBook(){

  const rating = prompt("Enter rating (0-5)");

  await fetch(API + "/" + selectedBook._id + "/rate",{

    method:"POST",

    headers:{
      "Content-Type":"application/json"
    },

    body:JSON.stringify({rating:Number(rating)})

  });

  loadBooks();

}


/* Delete book */

async function deleteBook(){

  await fetch(API + "/" + selectedBook._id,{

    method:"DELETE"

  });

  loadBooks();

}


/* Add book */

async function addBook(){

  const title = prompt("Title");

  const authors = prompt("Authors");

  const publisher = prompt("Publisher");

  const pages = prompt("Number of pages");

  const book = {

    bookID: Date.now(),

    title: title,

    authors: authors,

    publisher: publisher,

    num_pages: Number(pages)

  };

  await fetch(API,{

    method:"POST",

    headers:{
      "Content-Type":"application/json"
    },

    body:JSON.stringify(book)

  });

  loadBooks();

}


loadBooks();