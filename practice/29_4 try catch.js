//try catch
try
{
    const a = 10/3;
    console.log(a);

}
catch(error)
{
    console.log("An error occurred: " + error.message);
}
finally
{
    console.log("This will always execute");
}

