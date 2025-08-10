
/*
  1
 1 1
1 2 1
1 3 3 1
1 4 6 4 1
1 5 10 10 5 1


* Type of question
1. get the particular numbe r = 6 , c 3
2. print a row
3. print whole triangle


*/

// for particular row and column we will use nCr formula


function getNcr(n, r) {
    let res = 1;
    for (let i = 1; i <= r; i++) {
        res = res * (n - i + 1) / i;
    }
    return res;
}

// console.log(getNcr(row -1 , col -1))

// to print a row

function printRow(row) {
    let res = [];
    for (let col = 1; col <= row; col++) {
        res.push(getNcr(row - 1, col - 1));
    }
    console.log(res);
}

// optimal approach

function printRow2(row) {
    let res = [1];
    let ans = 1
    for(let col = 1; col < row; col++) {
        ans = ans * (row - col) / col

        res.push(ans)
    }

   return res
}
printRow(6);
printRow2(6);

function printTriangle(n) {
    let ans = []
    for (let row = 1; row <= n; row++) {
        ans.push(printRow2(row))
    }
    console.log(ans)
}

printTriangle(6)



