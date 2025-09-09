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




function *excec(){

    console.log("Execution started");
    const downloadedData = yield downloadFile("http://example.com/file");
    console.log("Downloaded Data:", downloadedData);

    const writeResponse = yield writeFile(downloadedData, "localfile.txt");
    console.log("Write Status:", writeResponse);

    const uploadResponse = yield uploadFile("localfile.txt", "http://example.com/upload");
    console.log("Upload Response:", uploadResponse);

    return uploadResponse;
}


const it=excec();
const ft=it.next();
ft.value.then(function doAfterReceivingData(value){
    console.log("Calling do after receiving is finished"+value);

    const future=it.next(value);
    if(future.done) return;
    future.value.then(doAfterReceivingData);
});