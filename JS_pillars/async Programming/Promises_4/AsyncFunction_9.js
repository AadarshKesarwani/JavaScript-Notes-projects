//what is async function





//async function ek aisi function hai jo async keyword ke sath declare ki jati hai

//async function hamesha ek promise return karti hai

//agar non-promise value return ki jati hai to,ek brand new prominse return hota hai jo us value ke sath resolve hota hai aur state fulfilled hota hai

//agar function ek value return karta hai, to promise us value ke sath resolve hoga

//agar function ek exception throw karta hai, to promise us exception ke sath reject hoga

//async function me await expression ho sakta hai jo async function ki execution ko pause karta hai aur passed promise ke resolve ya reject hone ka intezar karta hai


//agar normal promise return hota hai to wo promise hi return hota hai


//we only await on promises object.whenever that promise is fulfilled or rejected then if the main thread is empty then we return to that async function and continue the execution from where it was paused with the resolved value or rejected value

//await sirf async function ke andar hi use kiya ja sakta hai

//await code ko intezar karne ke liye banata hai jab tak promise resolve nahi hota aur resolved value ko return karta hai

//agar promise reject hota hai, to await expression rejected value ko throw karta hai


//async function internally uses generator iterator and promise to handle asynchronous operations in a more synchronous manner

//u do not need to manually handle the iterator and promise chaining as shown in the previous example with generator functions

//async await makes the code more readable and easier to understand









//async function is a function that is declared with the async keyword

//async function always returns a promise

//if the function returns a value, the promise will be resolved with that value

//if the function throws an exception, the promise will be rejected with that exception 

//async function can contain await expression that pauses the execution of the async function and waits for the passed promise to resolve or reject

//await can only be used inside an async function

//await makes the code wait until the promise is resolved and returns the resolved value

//if the promise is rejected, the await expression throws the rejected value








function downloadFile(url) {
    return new Promise((resolve, reject) => {
        console.log(`Starting download from ${url}...`);
        setTimeout(() => {
            let data="some data from " + url;
            resolve(data);      
        }, 2000);
        });
    }


function writeFile(data, filename) {
    return new Promise((resolve, reject) => {
        console.log(`Starting to write data to ${filename}...`);
        setTimeout(() => {
            console.log(`Writing completed to ${filename}`);
            let status = "success";
            resolve(status);
        }, 2000);
    });
}


function uploadFile(filename, url) {
    return new Promise((resolve, reject) => {
        console.log(`Starting upload of ${filename} to ${url}...`);
        setTimeout(() => {
            console.log(`Upload completed of ${filename} to ${url}`);
            let response = "File uploaded to " + url;
            resolve(response);
        }, 2000);
    });
}




async function excec(){

   try{
    console.log("Execution started");
    const downloadedData = await downloadFile("http://example.com/file");
    console.log("Downloaded Data:", downloadedData);

    const writeResponse = await writeFile(downloadedData, "localfile.txt");
    console.log("Write Status:", writeResponse);

    const uploadResponse = await uploadFile("localfile.txt", "http://example.com/upload");
    console.log("Upload Response:", uploadResponse);

    return uploadResponse;
   }catch(error){
       console.error("Error occurred:", error);
   }
}


excec().then((v)=>{
    console.log("All operations completed successfully:",v);
});







//async function ek aisi function hai jo async keyword ke sath declare ki jati hai

//async function hamesha ek promise return karti hai

//agar non-promise value return ki jati hai to,ek brand new prominse return hota hai jo us value ke sath resolve hota hai aur state fulfilled hota hai

//agar function ek value return karta hai, to promise us value ke sath resolve hoga

//agar function ek exception throw karta hai, to promise us exception ke sath reject hoga

//async function me await expression ho sakta hai jo async function ki execution ko pause karta hai aur passed promise ke resolve ya reject hone ka intezar karta hai


//agar normal promise return hota hai to wo promise hi return hota hai


//we only await on promises object.whenever that promise is fulfilled or rejected then if the main thread is empty then we return to that async function and continue the execution from where it was paused with the resolved value or rejected value

//await sirf async function ke andar hi use kiya ja sakta hai

//await code ko intezar karne ke liye banata hai jab tak promise resolve nahi hota aur resolved value ko return karta hai

//agar promise reject hota hai, to await expression rejected value ko throw karta hai


//async function internally uses generator iterator and promise to handle asynchronous operations in a more synchronous manner

//u do not need to manually handle the iterator and promise chaining as shown in the previous example with generator functions

//async await makes the code more readable and easier to understand









//async function is a function that is declared with the async keyword

//async function always returns a promise

//if the function returns a value, the promise will be resolved with that value

//if the function throws an exception, the promise will be rejected with that exception 

//async function can contain await expression that pauses the execution of the async function and waits for the passed promise to resolve or reject

//await can only be used inside an async function

//await makes the code wait until the promise is resolved and returns the resolved value

//if the promise is rejected, the await expression throws the rejected value








function downloadFile(url) {
    return new Promise((resolve, reject) => {
        console.log(`Starting download from ${url}...`);
        setTimeout(() => {
            let data="some data from " + url;
            resolve(data);      
        }, 2000);
        });
    }


function writeFile(data, filename) {
    return new Promise((resolve, reject) => {
        console.log(`Starting to write data to ${filename}...`);
        setTimeout(() => {
            console.log(`Writing completed to ${filename}`);
            let status = "success";
            resolve(status);
        }, 2000);
    });
}


function uploadFile(filename, url) {
    return new Promise((resolve, reject) => {
        console.log(`Starting upload of ${filename} to ${url}...`);
        setTimeout(() => {
            console.log(`Upload completed of ${filename} to ${url}`);
            let response = "File uploaded to " + url;
            resolve(response);
        }, 2000);
    });
}




async function excec(){

   try{
    console.log("Execution started");
    const downloadedData = await downloadFile("http://example.com/file");
    console.log("Downloaded Data:", downloadedData);

    const writeResponse = await writeFile(downloadedData, "localfile.txt");
    console.log("Write Status:", writeResponse);

    const uploadResponse = await uploadFile("localfile.txt", "http://example.com/upload");
    console.log("Upload Response:", uploadResponse);

    return uploadResponse;
   }catch(error){
       console.error("Error occurred:", error);
   }
}


excec().then((v)=>{
    console.log("All operations completed successfully:",v);
});


