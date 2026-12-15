import fs from 'fs'

// Readable Streams 
const readstream = fs.createReadStream(" input.txt")
 
readstream.on("data", (chunk)=>{
    console.log("Data Received")
    console.log("data Received");
})
readstream.on("error:", (error)=>{

    const writeStream=fs.creativeWriteStream("output.txt")
    writeStream.(  
        - 6
    )
}
