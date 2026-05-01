//
async function getuserdata(){
    try {
        const waitersaab = await fetch("https://jsonplaceholder.typicode.com/usrs/1");
        const dahiji = await waitersaab.json();  
        console.log(dahiji);
        // console.log(waitersaab)
        console.log(dahiji.name + "\n" + dahiji.email + "\n" + dahiji.address.city);
    }catch(error){
    console.log("An error occurred: " + error.message);

}
}
getuserdata();

