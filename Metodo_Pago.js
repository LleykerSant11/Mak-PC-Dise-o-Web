function mostrarCampos() {
    const metodo = document.getElementById("metodoPago").value;
    document.getElementById("tarjeta").style.display = "none";
    document.getElementById("yape").style.display = "none";
    document.getElementById("plin").style.display = "none";
    
    if (metodo === "tarjeta") {
        document.getElementById("tarjeta").style.display = "block";
    } else if (metodo === "yape") {
        document.getElementById("yape").style.display = "block";
    } else if (metodo === "plin") {
        document.getElementById("plin").style.display = "block";
    }
    }