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


// const np=downloadFile("http://example.com/file").then(function handleDownload(data) {
//     console.log('Download successful:', data);
//     return writeFile(data, "output.txt");
// });

// const np2=np.then(function handleWrite(status) {
//     console.log('Write status:', status);
//     return uploadFile("output.txt", "http://example.com/upload");
// });

// const np3=np2.then(function handleUpload(response) {
//     console.log('Upload response:', response);
// }).catch(function handleError(error) {
//     console.error('Error occurred:', error);
// });

// console.log("End of script");

// Chained version

downloadFile("http://example.com/file")
    .then(function handleDownload(data) {
        console.log('Download successful:', data);
        return writeFile(data, "output.txt");
    })
    .then(function handleWrite(status) {
        console.log('Write status:', status);
        return uploadFile("output.txt", "http://example.com/upload");
    })
    .then(function handleUpload(response) {
        console.log('Upload response:', response);
    })
    .catch(function handleError(error) {
        console.log('Error occurred: ' + error);
    });





