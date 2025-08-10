// rotate image



var rotate = function(matrix) {
    const n = matrix.length;
    // Create a proper 2D array
    let ans = Array.from({ length: n }, () => new Array(n));

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            ans[j][n - 1 - i] = matrix[i][j];
        }
    }

    return ans;
};


var rotateOptiml = function(matrix) {
   
    const n = matrix.length;
       // transpose
   
       for (let i = 0; i < n; i++) {
           for (let j = i+1; j < n; j++) {
          [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
           }
       }
       
       for(let i = 0 ; i < n ; i++){
           matrix[i].reverse()
       }
   };

console.log(rotate([[1,2,3],[4,5,6],[7,8,9]]))


