const library = [{title:"Eragon",author:"Christopher Paolini", pages: 528, id: 1}];

function Book(title, author, pages) {
    let book = {title: title, author: author, pages: pages, id: crypto.randomUUID()};
    return book;
}

function addBook(event) {
    event.preventDefault();

    let title = event.target.title.value;
    let author = event.target.author.value;
    let pages = event.target.pages.value;

    library.push(Book(title, author, pages));

    document.getElementById("library-table").remove();
    displayBooks();
}

function displayBooks() {
    if (library.length < 1) {
        return;
    }

    const table = document.createElement("table");
    table.id="library-table";

    const thead = document.createElement("thead");

    const theadRow = document.createElement("tr");

    for (let prop in library[0]) {
        if (prop !== "id") {
            const headerCell = document.createElement("th");
            const headerText = document.createTextNode(prop);
            headerCell.appendChild(headerText);
            theadRow.appendChild(headerCell);
        }
    }

    thead.appendChild(theadRow);
    table.appendChild(thead);

    const tableBody = document.createElement("tbody");

    for (let book of library) {
        const bookRow = document.createElement("tr");
        for (let prop in book) {
            if (prop !== "id") {
                const bookCell = document.createElement("td");
                const bookPropText = document.createTextNode(book[prop]);
                bookCell.appendChild(bookPropText);
                bookRow.appendChild(bookCell);
            }
        }
        tableBody.appendChild(bookRow);
    }
    table.appendChild(tableBody);

    document.body.appendChild(table);
    table.setAttribute("border", "2");
}