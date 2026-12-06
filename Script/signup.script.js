function openPopup(){
    alert("Uspešno ste se registrovali.");
    var popup = document.getElementById("popup");
    if (popup) popup.classList.add("open-popup");
    }
function closePopup(){
    var popup = document.getElementById("popup");
    if (popup) popup.classList.remove("open-popup");
}
