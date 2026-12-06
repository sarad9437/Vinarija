let popup = document.getElementsById("popup");

function openPopup(){
    alert("Uspešno ste se registrovali.");
    popup.classList.add("open-popup");
    }  
function closePopup(){
    popup.classList.remove("open-popup");
}
