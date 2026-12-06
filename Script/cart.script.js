window.onload="myFunction()";
function SomeDeleteRowFunction(input) {
    var tr = input.parentNode;  
    tr.remove();
    document.getElementsByClassName("total")[0].innerHTML = izracunaj_total()
}

function azurirajCenu(input) {
    var kolicina = input.value;
    if (parseInt(kolicina) < 0 ) {
        alert("Količina ne može biti manja od 0.");
        return false;
    }    
    var row = input.parentNode.parentNode;
    var cena = row.getElementsByClassName('jedinicna_cena')[0].getInnerHTML();
    row.getElementsByClassName("ukupna_cena")[0].innerHTML = parseFloat(cena) * parseInt(kolicina);
    document.getElementsByClassName("total")[0].innerHTML = izracunaj_total()
}

function izracunaj_total() {
    var elements = document.getElementsByClassName("ukupna_cena");
    total = 0
    for (let i = 0; i < elements.length; i++) {
        total = total + parseFloat(elements[i].getInnerHTML());
    }
    return total;
}
function popuni_cene() {
    var cene = row.getElementsByClassName('jedinicna_cena')
}

function openPopup(){
    alert("Uspešno ste obavili kupovinu.");
    popup.classList.add("open-popup");
    }  
function closePopup(){
    popup.classList.remove("open-popup");
}