var fullName = "John Doe"

var obj = {
    fullName: "Colin Ihrig",
    prop: {
        fullName: "Aurelio De Rosa",
        getFullName: function () {
            return this.fullName
        }
    },

    getFullName: function () {
        return this.fullName
    },

    getFullNameArrow: () => {
        // arrow function scope is always window
        return this.fullName
    },

    getFullNameIIFE: (function () {
        // its not a function , the value it computed it asigned it to a variable
        return this.fullName
    })()
}