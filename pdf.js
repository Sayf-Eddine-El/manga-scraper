#!usr/bin/env node
// Importing packages
const PDFDocument = require('pdfkit');
const fs = require('fs');



// init the document
const doc = new PDFDocument({autoFirstPage:false});


const start_page = process.argv[2]
const end_page = process.argv[3]



// Create the PDF
doc.pipe(fs.createWriteStream(`Chapter[${start_page}-${end_page}].pdf`));




// Insert chapters to PDF from your local storage
for(let i = start_page;i<=end_page;i++){

    let dirLength = fs.readdirSync(__dirname+`/Chapter ${i}`)
    
    dirLength = dirLength.sort((a,b) => Number(a.split('.').shift()) - Number(b.split('.').shift()))
    


    for(let j = 0;j<dirLength.length;j++){
        
        


        console.log(`(${i}/${j+1})`)
        const img = doc.openImage(__dirname+`/Chapter ${i}/${j+1}.${dirLength[j].split('.').pop()}`);
        doc.addPage({size: [img.width, img.height]});
        doc.image(img, 0, 0)
    }
}


doc.end();


