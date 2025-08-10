
function solve(col, board, ans, leftRow, upperDiagonal, lowerDiagonal, n) {
    if (col === n) {
        ans.push([...board]);
        return;
    }

    for (let row = 0; row < n; row++) {
        if (leftRow[row] === 0 && lowerDiagonal[row + col] === 0 && upperDiagonal[n - 1 + col - row] === 0) {
            board[row] = board[row].substring(0, col) + 'Q' + board[row].substring(col + 1);
            leftRow[row] = 1;
            lowerDiagonal[row + col] = 1;
            upperDiagonal[n - 1 + col - row] = 1;
            solve(col + 1, board, ans, leftRow, upperDiagonal, lowerDiagonal, n);
            board[row] = board[row].substring(0, col) + '.' + board[row].substring(col + 1);
            leftRow[row] = 0;
            lowerDiagonal[row + col] = 0;
            upperDiagonal[n - 1 + col - row] = 0;
        }
    }
}

var solveNQueens = function(n) {
    const ans = [];
    const board = Array(n).fill('.'.repeat(n));
    const leftRow = Array(n).fill(0);
    const upperDiagonal = Array(2 * n - 1).fill(0);
    const lowerDiagonal = Array(2 * n - 1).fill(0);
    solve(0, board, ans, leftRow, upperDiagonal, lowerDiagonal, n);
    return ans;

};

console.log(solveNQueens(4))