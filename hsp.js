function hesapla() {
    var vizeVal = document.getElementById("vize").value;
    var finalVal = document.getElementById("final").value;
    var sonucDiv = document.getElementById("sonuc");

    
    if (vizeVal === "" || finalVal === "") {
        sonucDiv.innerHTML = "Lütfen notları girin.";
        return;
    }

    var vize = Number(vizeVal);
    var final = Number(finalVal);

    var ortalama = vize * 0.4 + final * 0.6;

    if (final >= 50 && ortalama >= 60) {
        sonucDiv.innerHTML = "GEÇTİ (Ortalama: " + Math.round(ortalama) + ")";
    } else {
        sonucDiv.innerHTML = "KALDI (Ortalama: " + Math.round(ortalama) + ")";
    }
}