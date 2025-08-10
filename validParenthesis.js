// valid parenthesis

function isValid(s){
    let stack = []
    const pairs = {"(" : ")" , "{" : "}" , "[" : "]"}
    
    for(let char of s){
        if(pairs[char]) stack.push(char)
        else if(stack.length && pairs[stack.pop()] != char) return false
    }
    return stack.length === 0 
}

console.log(isValid("([)]"))