const gameBoard = (() => {
    const board = Array(3).fill().map(() => Array(3).fill(""));

    const getBoard = () => board.map(row => [...row]);

    const isCellEmpty = (row, col) => board[row][col] === "";
    const isCellValid = (row, col) => 
        row >= 0 && 
        row < board.length && 
        col >= 0 &&
        col < board[row].length;

    const placeMark = (row, column, mark) => {
        if(!isCellValid(row, column) || !isCellEmpty(row, column)) {
            return false;
        }

        board[row][column] = mark;
        return true;
    }

    const resetBoard = () => {
        board.forEach(row => row.fill(""));
    }

    return { getBoard, placeMark, resetBoard };
})();

function createPlayer(name, mark) {
    let score = 0;
    const getName = () => name;
    const getMark = () => mark;
    const getScore = () => score;
    const addScore = () => { score++; };

    return { getName, getMark, getScore, addScore };
}
