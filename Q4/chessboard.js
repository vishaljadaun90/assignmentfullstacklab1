<<<<<<< HEAD
let board = document.getElementById("chessboard");

// Chess pieces
let pieces = [
    "♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜",
    "♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟",
    "", "", "", "", "", "", "", "",
    "", "", "", "", "", "", "", "",
    "", "", "", "", "", "", "", "",
    "", "", "", "", "", "", "", "",
    "♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙",
    "♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"
];

// Create 64 squares
for (let i = 0; i < 64; i++) {
    let square = document.createElement("div");
    let row = Math.floor(i / 8);
    let column = i % 8;

    square.className = `square ${(row + column) % 2 === 0 ? "light" : "dark"}`;
    square.setAttribute("role", "gridcell");
    square.textContent = pieces[i];

    if (pieces[i] !== "") {
        square.classList.add(i < 16 ? "black-piece" : "white-piece");
    }

    board.appendChild(square);
}

=======
let board = document.getElementById("chessboard");

// Chess pieces
let pieces = [
    "♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜",
    "♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟",
    "", "", "", "", "", "", "", "",
    "", "", "", "", "", "", "", "",
    "", "", "", "", "", "", "", "",
    "", "", "", "", "", "", "", "",
    "♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙",
    "♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"
];

// Create 64 squares
for (let i = 0; i < 64; i++) {
    let square = document.createElement("div");
    let row = Math.floor(i / 8);
    let column = i % 8;

    square.className = `square ${(row + column) % 2 === 0 ? "light" : "dark"}`;
    square.setAttribute("role", "gridcell");
    square.textContent = pieces[i];

    if (pieces[i] !== "") {
        square.classList.add(i < 16 ? "black-piece" : "white-piece");
    }

    board.appendChild(square);
}

>>>>>>> 785b2104f4349d3f1ff0fb7d6d8f2ecc080268b2
