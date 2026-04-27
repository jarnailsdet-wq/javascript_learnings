// //
// function verifyidentity(name, callback){
//     console.log(`verifying id for ${name}...`);
//     setTimeout(() => {
//        console.log("ID verified");
//        callback();
//     }, 1000);
// }
// verifyidentity("john", () => {
//     console.log("You can now access the account");
// });



function checkErrors(...allErrors){
    console.log("Checking ${allErrors.length} errors...");
}
checkErrors("Error 1", "Error 2", "Error 3");