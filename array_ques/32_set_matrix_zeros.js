// Helper function to deep-copy a matrix
function deepCopyMatrix(matrix) {
    return matrix.map(row => row.slice());
}

// Helper function to print matrix
function printMatrix(label, matrix) {
    console.log(label);
    matrix.forEach(row => console.log(row));
    console.log();
}

// Brute Force Approach
function setZeroesBrute(matrix) {
    let n = matrix.length;
    let m = matrix[0].length;

    function markRow(row, matrix) {
        for (let col = 0; col < m; col++) {
            if (matrix[row][col] !== 0) {
                matrix[row][col] = null;
            }
        }
    }

    function markCol(col, matrix) {
        for (let row = 0; row < n; row++) {
            if (matrix[row][col] !== 0) {
                matrix[row][col] = null;
            }
        }
    }

    for (let row = 0; row < n; row++) {
        for (let col = 0; col < m; col++) {
            if (matrix[row][col] === 0) {
                markRow(row, matrix);
                markCol(col, matrix);
            }
        }
    }

    for (let row = 0; row < n; row++) {
        for (let col = 0; col < m; col++) {
            if (matrix[row][col] === null) {
                matrix[row][col] = 0;
            }
        }
    }

    return matrix;
}

// Better Approach
function setZeroesBetter(matrix) {
    let n = matrix.length;
    let m = matrix[0].length;
    let rowMark = new Array(n).fill(0);
    let colMark = new Array(m).fill(0);

    for (let row = 0; row < n; row++) {
        for (let col = 0; col < m; col++) {
            if (matrix[row][col] === 0) {
                rowMark[row] = 1;
                colMark[col] = 1;
            }
        }
    }

    for (let row = 0; row < n; row++) {
        for (let col = 0; col < m; col++) {
            if (rowMark[row] === 1 || colMark[col] === 1) {
                matrix[row][col] = 0;
            }
        }
    }

    return matrix;
}

// Optimal Approach
function setZeroesOptimal(matrix) {
    let col1 = 1;
    for (let row = 0; row < matrix.length; row++) {
        for (let col = 0; col < matrix[row].length; col++) {
            if (matrix[row][col] === 0) {
                matrix[row][0] = 0;
                if (col !== 0) {
                    matrix[0][col] = 0;
                } else {
                    col1 = 0;
                }
            }
        }
    }

    for (let row = 1; row < matrix.length; row++) {
        for (let col = 1; col < matrix[row].length; col++) {
            if (matrix[0][col] === 0 || matrix[row][0] === 0) {
                matrix[row][col] = 0;
            }
        }
    }

    if (matrix[0][0] === 0) {
        for (let col = 0; col < matrix[0].length; col++) {
            matrix[0][col] = 0;
        }
    }

    if (col1 === 0) {
        for (let row = 0; row < matrix.length; row++) {
            matrix[row][0] = 0;
        }
    }

    return matrix;
}

// Test cases
const testCases = [
    [
        [1, 1, 1],
        [1, 0, 1],
        [1, 1, 1]
    ],
    [
        [0, 1, 2, 0],
        [3, 4, 5, 2],
        [1, 3, 1, 5]
    ]
];

// Run all approaches
testCases.forEach((testMatrix, index) => {
    console.log(`Test Case ${index + 1}:`);
    printMatrix("Original Matrix:", testMatrix);

    // Brute Force
    let matrixBrute = deepCopyMatrix(testMatrix);
    setZeroesBrute(matrixBrute);
    printMatrix("Brute Force Result:", matrixBrute);

    // Better
    let matrixBetter = deepCopyMatrix(testMatrix);
    setZeroesBetter(matrixBetter);
    printMatrix("Better Approach Result:", matrixBetter);

    // Optimal
    let matrixOptimal = deepCopyMatrix(testMatrix);
    setZeroesOptimal(matrixOptimal);
    printMatrix("Optimal Approach Result:", matrixOptimal);

    console.log("-----------------------------------");
});