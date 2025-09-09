const np=downloadFile("http://example.com/file").then(function handleDownload(data) {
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