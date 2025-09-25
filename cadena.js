//Una función es un conjunto de conjunto de lineas de codigo que tiene un objetivo
function concatenarCadena(){
    nombreCliente=document.getElementById("cajaNombre").value;
    apaCliente=document.getElementById("cajaApellidoPaterno").value;
    amaCliente=document.getElementById("cajaApellidoMaterno").value;
    nombreCompleto=nombreCliente+" "+apaCliente+" "+amaCliente;
    document.getElementById("cajaNombreCompleto").value=nombreCompleto;
    document.getElementById("CajaPosicion").value=nombreCompleto.charAt(7);

}