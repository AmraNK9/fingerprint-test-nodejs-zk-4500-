const edge = require('edge-js');
const fs = require("fs");

const assemblyFile = 'ZKFingerWrapper.dll';
const typeName = 'ZKFingerWrapper.ZKWrapper';

//This code is only work when zk device connected and zk driver install

const Init = edge.func({
    assemblyFile: assemblyFile,
    typeName: typeName,
    methodName: 'Init'
});


const DBInit = edge.func({
    assemblyFile: assemblyFile,
    typeName: typeName,
    methodName: 'DBInit'
});

const DBMatch = edge.func({
    assemblyFile: assemblyFile,
    typeName: typeName,
    methodName: 'Match'
});

// Correct function: returns Buffer
const datToBuffer = (filePath) => {
    const data = fs.readFileSync(filePath); // sync read
    console.log("Buffer:", data);
    return data; // keep as Buffer
};

    
// Load both templates as Buffers
const txt = datToBuffer("finger.jpg");
const tem = datToBuffer("thanwanafinger.dat");
const tem1 = datToBuffer("final_template.dat");


console.log("Template 1 Buffer:", tem1);
const tem2 = datToBuffer("fingerprint_tem2.dat");
console.log("Template 2 Buffer:", tem2);
const matchParams = {
    template1:tem,
    template2: tem1// try 2 different files
};


// DBMatch(matchParams, (err, matchResult) => {
//     if (err) throw err;
//     console.log("DBMatch Result:", matchResult);
// });

Init(null, (err, result) => {
    if (err) throw err;
    console.log("Init Result:", result);
    DBInit(null, (err, result) => {
        if (err) throw err;
        console.log("DBInit Result:", result);
    
        // Load both templates as Buffers
        const tem1 = datToBuffer("thanwanafinger.dat");
        console.log("Template 1 Buffer:", tem1);
        const tem2 = datToBuffer("final_template.dat");
        console.log("Template 2 Buffer:", tem2);
        const matchParams = {
            template1:tem1,
            template2: tem2// try 2 different files
        };
    
        DBMatch(matchParams, (err, matchResult) => {
            if (err) throw err;
            console.log("DBMatch Result:", matchResult);
        });
    });
    
});

