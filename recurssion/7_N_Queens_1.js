
function isSafe1(row, col, board, n) {
    let dupRow = row;
    let dupCol = col;


    // check upper diagonal
    while (row >= 0 && col >= 0) {
        if(board[row][col] === 'Q') {
            return false;
        }
        row--;
        col--;
    }

    row = dupRow;
    col = dupCol;

    // check left side
    while (col >= 0) {
        if(board[row][col] === 'Q') {
            return false;
        }
        col--;
    }

    row = dupRow;
    col = dupCol;

    // check lower diagonal
    while (row < n && col >= 0) {
        if(board[row][col] === 'Q') {
            return false;
        }
        row++;
        col--;
    }
    return true;

}


function solve(col, board, ans, n) {
    if (col === n) {
        ans.push([...board]);
        return;
    }

    for (let row = 0; row < n; row++) {
        if (isSafe1(row, col, board, n)) {
            board[row] = board[row].substring(0, col) + 'Q' + board[row].substring(col + 1);
            solve(col + 1, board, ans, n);
            board[row] = board[row].substring(0, col) + '.' + board[row].substring(col + 1);
        }
    }
}

var solveNQueens = function(n) {
    const ans = [];
    const board = Array(n).fill('.'.repeat(n));
    solve(0, board, ans, n);
    return ans;

};

console.log(solveNQueens(4))