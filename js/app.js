const notas = document.getElementById("notas");
const notasAGuardadas = "notasGuardadas";

notas.value = localStorage.getItem(notasAGuardadas) || "";

notas.addEventListener("input", function(){
    localStorage.setItem(notasAGuardadas, notas.value);
});