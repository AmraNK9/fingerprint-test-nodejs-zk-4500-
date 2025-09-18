const edge = require('edge-js');
const fs = require("fs");
// this not work because sourceAfiWrapper sdk use new version of .net framework >= 5.0
//edage use lower version of .net framework <= 4.8
const datToBuffer = (filePath) => {
    const data = fs.readFileSync(filePath); // sync read
    console.log("Buffer:", data);
    return data; // keep as Buffer
};

const match = edge.func({
    assemblyFile: 'SourceAfiWrapper.dll',
    typeName: 'SourceAFISWrapper.SourceAFIS',
    methodName: 'Match' // you can change which method to call dynamically
    })

    match({
        template1: datToBuffer("finger.jpg"),
        template2: datToBuffer("finger.jpg")
    }, (error, result) => {
        if (error) throw error;
        console.log("Match Result:", result);
    });

    