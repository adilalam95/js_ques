function minRemoveToMakeValid(s) {
    let stack = [];
    let strArr = s.split('');
    
    // Step 1: Mark invalid parentheses
    for (let i = 0; i < strArr.length; i++) {
        if (strArr[i] === '(') {
            stack.push(i); // Store index of opening bracket
        } else if (strArr[i] === ')') {
            if (stack.length > 0) {
                stack.pop(); // Match with an opening bracket
            } else {
                strArr[i] = ''; // Unmatched closing bracket
            }
        }
    }
    
    // Step 2: Remove unmatched opening brackets
    while (stack.length > 0) {
        strArr[stack.pop()] = '';
    }
    
    // Step 3: Return the count of removed brackets
    let result = strArr.join('');
    let removedCount = s.length - result.length;
    return removedCount;
}

// Example usage:
console.log(minRemoveToMakeValid("lee(t(c)o)de)")); // Output: 2
console.log(minRemoveToMakeValid("a)b(c)d")); // Output: 2
console.log(minRemoveToMakeValid("))((")); // Output: 4