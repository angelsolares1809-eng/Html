//importe de informacion
const form = document.getElementById('Formulario');
if(form){
    form.addEventListener('submit',function (event) {
        const nombre = document.getElementById('nombre').value.trim();
        const correo = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
    if (nombre ==="" || correo === "" || password ==="") {
        alert('por favor, complete todos los campos del formulario.');
        event.preventDefault();
        return false;
    }  else {
            alert('Datos cargados');
            return true;
        }
    });
}




     
