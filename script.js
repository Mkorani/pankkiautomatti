let saldo = 0;
function päivitäsaldo(){
document.getElementById("saldonaytto")
.textContent = "saldo: " + saldo ("€");
}
function talleta (){

}
function nosta (){

}
document.getElementById("talletabtn").addEventListener("click", talleta);
document.getElementById("nostaBtn").addEventListener("click",nosta);