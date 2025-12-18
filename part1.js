import fs from "fs";
import zlib from "zlib";

//===============Q1==========================================
function readInChunks(file) {
  const readStream = fs.createReadStream(file);
  readStream.on("data", (chunk) => {
    console.log(chunk);
  });
}
// readInChunks("./test.txt");
//===============Q2==========================================

function WriteInChunks(fileIN, fileOut) {
  const readStream = fs.createReadStream(fileIN);
  const WriteStream = fs.createWriteStream(fileOut);
  WriteStream.pipe(readStream);
}
// WriteInChunks("./input.txt", "./ouput.txt");

//===============Q3==========================================
function ReadWriteCompress(fileIN, fileOut) {
  const readableStream = fs.createReadStream("./bigfile.txt");
  const writableStream = fs.createWriteStream("./FileOUt.txt.gz");

  const gzip = zlib.createGzip();

  readableStream.pipe(gzip).pipe(writableStream);

  console.log("File compressed!");
}
// ReadWriteCompress("input.txt", "FileOUt.txt.gz");
