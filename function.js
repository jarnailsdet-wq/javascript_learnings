// functon topic

function great(name){
    console.log("Hello " + name)
}
great("john")


const bank_ac={
    owner:"jeri",
    blance: 5000,
    show_balance()
    {
        console.log("The blance is " +this.blance)

    },
    depost_amount(deposit){
        this.blance=deposit+this.blance
        console.log("The blance is " +this.blance)

    },

}
bank_ac.show_balance()
bank_ac.depost_amount(5000)


