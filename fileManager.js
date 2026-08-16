const fs = require("fs");

const fileName = "sample.txt";

//CREATE
fs.write.File(fileName, "Hello from Node.js!", (err) => {
    if (err) {
        console.log("Error creating file:", err);
        return;
    }

    console.log("File created successfully.");

    //READ
    fs.readFile(fileName, "utf8", (err, data) => {
        if (err) {
            console.log("Error reading file:", err);
            return;
        }

        console.log("File content:", data);

        //UPDATE
        fs.appendFile(fileName, "\nFile updated successfully.", (err) => {
            if (err) {
                console.log("Error updating file:", err);
                return;
            }
        })
    })
})