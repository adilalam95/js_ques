for( var i = 0; i < 5; i++){
    setTimeout(()=> console.log(i), 0)
}

// this will print 5 5 5 5 5
// but when we use let it will print 0 1 2 3 4