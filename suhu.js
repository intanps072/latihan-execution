
const fahrenheit = (suhu) => (suhu * 9/5) + 32;
const kelvin = (suhu) => suhu + 273;
const reamur = (suhu) => suhu * 4/5;

const hitung = () => {
    let suhu = parseFloat(document.getElementById("celcius").value);
    let op = document.getElementById("jenisSuhu").value;
    let hasil;

    if (op === "f") 
        hasil = fahrenheit (suhu);

    else if (op === "k") 
        hasil = kelvin (suhu);

    else if (op === "r") 
        hasil = reamur (suhu);
    
    else 
        hasil = "Suhu invalid";

    document.getElementById('hasil').textContent = `Hasil : ${hasil}`; 
};