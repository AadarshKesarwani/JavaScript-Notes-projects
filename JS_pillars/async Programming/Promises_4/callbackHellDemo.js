/**
 * implement a set of dummy function which can mimic the behavior of following functions
 *
 * 1. download-> this function should simulate a file download
 * 2. upload-> this function should simulate a file upload
 * 3. process-> this function should simulate a file processing
 *
 * after this,try to use them in scenario where we first download a file, write it to a disc and upload it on server
 */
function downloadFile(url, callback) {
    console.log("Starting file download from:", url);
    setTimeout(() => {
        console.log("File downloaded from:", url);
        let downloadedData = "sample data";
        callback?.(downloadedData);
    }, 2000);
}

function writeFile(data, fileName,callback) {
    console.log("Starting to write data to file:", fileName);
    setTimeout(() => {
        console.log("Data written to file:", fileName);
        let writtenData = "write successful";
        callback?.(writtenData);
    }, 2000);
}

function uploadFile(fileName, url, callback) {
    console.log("Starting file upload to:", url);
    setTimeout(() => {
        console.log("File uploaded to:", url);
        let uploadedData = "upload successful";
        callback?.(uploadedData);
    }, 2000);
}

function process(){
    downloadFile("www.example.com/file", (downloadedData) => {
        console.log("Downloaded Data:", downloadedData);
        writeFile(downloadedData, "path/to/file", (writtenData) => {
            console.log("Written Data:", writtenData);
            uploadFile("path/to/file", "www.example.com/upload", (uploadedData) => {
                console.log("Uploaded Data:", uploadedData);
            });
        });
    });
}

process();