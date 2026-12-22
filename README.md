# Tic Tac Toe

An interactive browser-based Tic Tac Toe game built as part of **The Odin Project** JavaScript curriculum. The project focuses on clean software architecture by encapsulating game state and separating core logic from DOM manipulation.

## Features

- **Turn-Based Gameplay:** Alternating turns between Player 1 (`X`) and Player 2 (`O`) with real-time status updates.
- **Move Validation:** Prevents overwriting occupied cells and locks the board once a round ends.
- **Win & Draw Detection:** Automatically evaluates all 8 winning combinations (rows, columns, diagonals) as well as full-board ties.
- **Instant Reset:** Clear the board and reset game state at any time with a single click.

## Built With

- **HTML5:** Semantic structure using `data-index` attributes to map DOM buttons to board positions.
- **CSS3:** Responsive centering with Flexbox and a 3x3 board layout built with CSS Grid.
- **JavaScript (ES6+):** Factory Functions, Module Pattern (IIFEs), Closures, and DOM manipulation.

## Key Concepts Practiced

- **Factory Functions (`createPlayer`):** Instantiating independent player objects without `new` or `this`.
- **Module Pattern & IIFEs (`gameBoard`, `gameController`, `displayController`):** Wrapping single-instance modules in Immediately Invoked Function Expressions to keep internal state private and expose only a minimal public API.
- **State Protection with Closures:** Returning shallow copies of the board array (`[...board]`) so external modules cannot mutate private game state directly.
- **Separation of Concerns:** Decoupling game rules and console testing from UI rendering and event listeners.
