function hitungTotal() {
    let nama = document.getElementById("nama").value;
    let film = document.getElementById("film").value;

    if (nama === "" || film === "") {
        alert("Mohon lengkapi semua field!");
        return;
    }

    let jumlah = parseInt(document.getElementById("jumlah").value);

    if (isNaN(jumlah) || jumlah <= 0) {
        alert("Jumlah tiket harus berupa angka positif!");
        return;
    }

    let hari = document.getElementById("hari").value;

    if (hari === "") {
        alert("Mohon pilih hari!");
        return;
    }

    let harga = parseInt(film);
    let total = harga * jumlah;

    //Diskon 10% untuk Sabtu dan Minggu
    if (hari === "Sabtu" || hari === "Minggu") {
        total *= 0.9;
        // total = total - (total * 10/100);
        // total = total - (total * 0.1);
    } else {
        total = total;
    }

    //tampilkan hasil di id hasilPemesanan
    document.getElementById("hasilPemesanan").innerText = `Total pembayaran untuk ${nama} adalah Rp ${total}`;
}