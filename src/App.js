//PREPOP SRC APP.JS FROM SANDBOX
/*
export default function Square() {                //The first line defines a function called Square. The export JavaScript keyword makes this function accessible outside of this file. The default keyword tells other files using your code that it’s the main function in your file.
  return <button className="square">X</button>;   //The second line returns a button. The return JavaScript keyword means whatever comes after is returned as a value to the caller of the function. <button> is a JSX element. A JSX element is a combination of JavaScript code and HTML tags that describes what you’d like to display. className="square" is a button property or prop that tells CSS how to style the button. X is the text displayed inside of the button and </button> closes the JSX element to indicate that any following content shouldn’t be placed inside the button.
}
  
function Square ( {value} ) {                         //To fix this, you will use props to pass the value each square should have from the parent component (Board) to its child (Square). Update the Square component to read the value prop that you’ll pass from the Board
  return <button className="square">{value}</button>; //<button className="square">1</button> changed to <Square /> with function Square defined, <Square /> updated to now <Square value="1"/> after {value} substituted
}*/

//IMPORT
import { useState } from 'react';                     //clicked adds a running counter, make Square component remember "clicked"  and fill with X, useState and returns value

//SQUARE
function Square( {value, onSquareClick} ) {                          //setState and useState, value stores the value and setValue is a function that can be used to change the value. The null passed to useState is used as the initial value for this state variable, so value here starts off equal to null. Since the Square component no longer accepts props anymore, you’ll remove the value prop from all nine of the Square components created by the Board component: &then replaced with squares setSquares
    return <button className="square" onClick={onSquareClick}>{value}</button>;
}                                     

//BOARD
function Board( {xIsNext, squares, onPlay}) {                //remove export default, add keywords to function Game(), Game is now top-level comonent instead of board, add 3 props
//const [xIsNext, setXIsNext] = useState(true);                //removed f/Game, default to X for first move, boolean flipped to determine which next and game state saved
//const [squares, setSquares] = useState(Array(9).fill(null)); //removed f/Game, Array(9).fill(null) creates an array with nine elements and sets each of them to null. The useState() call around it declares a squares state variable that’s initially set to that array. Each entry in the array corresponds to the value of a square.

//HANDLECLICK
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) {             //When you mark a square with an X or an O you aren’t first checking to see if the square already has an X or O value. You can fix this by returning early. You’ll check to see if the square already has an X or an O. If the square is already filled, you will return in the handleClick function early—before it tries to update the board state.
      return;                                                 //You will call calculateWinner(squares) in the Board component’s handleClick function to check if a player has won. You can perform this check at the same time you check if a user has clicked a square that already has an X or an O. We’d like to return early in both cases:
  }

    const nextSquares = squares.slice();                      //Lastly, you will define the handleClick function inside the Board component to update the squares array holding your board’s state: slice() creates new copy of squares array after every move and immutable
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
     nextSquares[i] = "O"
    } 
    onPlay(nextSquares);
  }//end handleClick
  //nextSquares[i] = xIsNext ? "X" : "O";                   //REDUNDANT, The handleClick function creates a copy of the squares array (nextSquares) with the JavaScript slice() Array method. Then, handleClick updates the nextSquares array to add X to the first ([0] index) square. Now you can add X’s to the board…  but only to the upper left square. Your handleClick function is hardcoded to update the index for the upper left square (0). Let’s update handleClick to be able to update any square. Add an argument i to the handleClick function that takes the index of the square to update:
  //setSquares(nextSquares);                                  //Calling the setSquares function lets React know the state of the component has changed. This will trigger a re-render of the components that use the squares state (Board) as well as its child components (the Square components that make up the board).
  //setXIsNext(!xIsNext);

//WINNER
  const winner = calculateWinner(squares);                  //move winner status logic, outside of handleClick to run renders for UI
  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

return (          //Now you’ll connect the onSquareClick prop to a function in the Board component that you’ll name handleClick. To connect onSquareClick to handleClick you’ll pass a function to the onSquareClick prop of the first Square component:
    <> 
      <div className="status">{status}</div>
      <div className="board-row"> 
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />                            
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} /> 
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />                               
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />                              
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>   //REQS, update "i" for this:  <Square value={squares[8]} onSquareClick={handleClick}/> requires prop of square
  );      //NO, cannot do it this way:  <Square value={squares[0]} onSquareClick={handleClick(0)} /> note, this method causes rerender infinite loop
}         //YES, avoid infinite loop:   <Square value={squares[0]} onSquareClick={() => handleClick(0)} />

//GAME
export default function Game() {                      //Game, now export default, top-level component
//  const [xIsNext, setXIsNext] = useState(true);       //Redundant, same as board, default to X for first move, boolean flipped to determine which next and game state saved
  const [history, setHistory] = useState([Array(9).fill(null)]); //Array(9).fill(null) creates an array with nine elements and sets each of them to null. The useState() call around it declares a history state variable that’s initially set to that array. Each entry in the array corresponds to the value of a history.
  const [currentMove, setCurrentMove] = useState(0);  //Before you can implement jumpTo, you need the Game component to keep track of which step the user is currently viewing. To do this, define a new state variable called currentMove, defaulting to 0:
  const xIsNext = currentMove % 2 ===0;               //If you look at the code very closely, you may notice that xIsNext === true when currentMove is even and xIsNext === false when currentMove is odd. In other words, if you know the value of currentMove, then you can always figure out what xIsNext should be. There’s no reason for you to store both of these in state. In fact, always try to avoid redundant state. Simplifying what you store in state reduces bugs and makes your code easier to understand. Change Game so that it doesn’t store xIsNext as a separate state variable and instead figures it out based on the currentMove:
  const currentSquares = history[currentMove];        //changed, To render the squares for the current move, you’ll want to read the last squares array from the history. You don’t need useState for this—you already have enough information to calculate it during rendering:
//HANDLEPLAY
  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
    //setXIsNext(!xIsNext);
  }
//JUMPTO
  function jumpTo(nextMove){
    setCurrentMove(nextMove);                         //Next, update the jumpTo function inside Game to update that currentMove
  //  setXIsNext(nextMove % 2 === 0);                 //Redundant, You’ll also set xIsNext to true if the number that you’re changing currentMove to is even
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = "Go to move #" + move;
    } else {
      description = "Go to game start";
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    )
  });

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}

//CALCULATEWINNER
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares [b] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

//END
/*NOTES

WRONG, do not copy/paste for nine squares
export default function Square() {
  return <button className="square">X</button><button className="square">X</button><button className="square">X</button><button className="square">X</button><button className="square">X</button><button className="square">X</button><button className="square">X</button><button className="square">X</button><button className="square">X</button>;
}

ERROR, /src/App.js: Adjacent JSX elements must be wrapped in an enclosing tag. Did you want a JSX Fragment <>...</>?

CORRECT, React components need to return a single JSX element and not multiple adjacent JSX elements like two buttons. To fix this you can use Fragments (<> and </>) to wrap multiple adjacent JSX elements like this:
export default function Square() {
  return (
    <>
      <button className="square">X</button>
      <button className="square">X</button>
    </>
  );
}

FRAGMENTS, use fragments aka <> xxx </> to wrap multiple adjacent JSX elements


//CANX, requires React to get started, cannot render in app.js
import React from "react"
import "./styles.css"

//define Square, creates a component akas reusable code that represents a poart of the UI
function Square () { 
  return <button className="square">X</button>;
}

//export App component that uses Square
export default function App() {
  return (
    <div className="game"><Square /></div>
  );
}


You’re opening your app via VS Code Live Server, which serves public/index.html directly — completely bypassing your React build and server setup.
  http://127.0.0.1:5500/public/index.html
  http://localhost:3000 DO NOT USE LIVE SERVER

  https://react.dev/learn/tutorial-tic-tac-toe#setup-for-the-tutorial
*/