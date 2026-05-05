
try {

    console.log(name);

} catch (error) {
    if(error instanceof Error)
    {
        console.log(error.message);
    }
    else{
        console.error("Error: no name defined");
    }
}


