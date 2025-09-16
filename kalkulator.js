const prompt = require ("prompt-sync") ();


let angka1 = parseFloat (document.getElementById('angka1').value);
let angka2 = parseFloat (document.getElementById('angka2').value);
let pilihOperator = document.getElementById('operator').value;
let hasil;
   
    const hitung = () => {
        if (pilihOperator === '+') {
            hasil = angka1 + angka2;
            console.log (`Hasil dari ${angka1} + ${angka2} = ${hasil}`);
          

        } else if (pilihOperator === '-') {
            hasil = angka1 - angka2;
            console.log (`Hasil dari ${angka1} - ${angka2} = ${hasil}`);
              
        
        } else if (pilihOperator === '*') {
            hasil = angka1 * angka2;
            console.log (`Hasil dari ${angka1} * ${angka2} = ${hasil}`);
           

        } else if (pilihOperator === ':') {
            hasil = angka1 / angka2;
            console.log (`Hasilnya dari ${angka1} : ${angka2} = ${hasil}`);
            

        } else {
            console.log ("Operasi invalid");
           
        }
      
       document.getElementById('hasil').textContent = `Hasil : ${hasil}`;  
    };
