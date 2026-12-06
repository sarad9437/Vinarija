window.onload="myFunction()";
function SomeDeleteRowFunction(input) {
    var tr = input.parentNode;  
    tr.remove();
    document.getElementsByClassName("total")[0].innerHTML = izracunaj_total()
}

function azurirajCenu(input) {
    var kolicina = parseInt(input.value) || 0;
    if (kolicina < 0 ) {
        alert("Količina ne može biti manja od 0.");
        return false;
    }
    var row = input.parentNode.parentNode;
    var cena = row.getElementsByClassName('jedinicna_cena')[0].innerHTML;
    row.getElementsByClassName("ukupna_cena")[0].innerHTML = parseFloat(cena) * kolicina;
    document.getElementsByClassName("total")[0].innerHTML = izracunaj_total()
}

function izracunaj_total() {
    var elements = document.getElementsByClassName("ukupna_cena");
    total = 0
    for (let i = 0; i < elements.length; i++) {
        total = total + parseFloat(elements[i].innerHTML);
    }
    return total;
}
function popuni_cene() {
    var cene = row.getElementsByClassName('jedinicna_cena')
}

function openPopup(){
    alert("Uspešno ste obavili kupovinu.");
    var popup = document.getElementById("popup");
    if (popup) popup.classList.add("open-popup");
    }
function closePopup(){
    var popup = document.getElementById("popup");
    if (popup) popup.classList.remove("open-popup");
}