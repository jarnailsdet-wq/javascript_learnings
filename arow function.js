//Arrow function


const bank_ac={
    owner:"jeri",
    blance: 5000,
    depost(amount  )
    {
        console.log("processing....")
        setTimeout(() => {
            this.blance += amount;
            console.log("The balance is " + this.blance);
        }, 2000);
    },

}
bank_ac.depost(5000)


