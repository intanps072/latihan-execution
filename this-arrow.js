const user = {
    nama : 'Budi',
    sayHi : function () {
        console.log (`Hallo, nama saya ${this.nama}`);    // 'this' merujuk ke user

// Fungsi anonim ini memiliki 'this' sendiri
        setTimeout(function (){
// Disini, 'this' tidak lagi merujuk ke 'user'.
// Di browser, 'this' akan merujuk ke 'window'.
            console.log (`Setelah 1 detik, nama saya ${this.nama}`);
        }, 1000);
    }
};
user.sayHi();