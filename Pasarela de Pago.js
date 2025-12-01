// Mostrar/ocultar campos según método de pago
const methods = document.querySelectorAll('input[name="method"]');
const cardFields = document.getElementById("card-fields");
const yapeFields = document.getElementById("yape-fields");
const plinFields = document.getElementById("plin-fields");

methods.forEach(method => {
  method.addEventListener("change", () => {
    cardFields.classList.add("hidden");
    yapeFields.classList.add("hidden");
    plinFields.classList.add("hidden");

    if (method.value === "Tarjeta") cardFields.classList.remove("hidden");
    if (method.value === "Yape") yapeFields.classList.remove("hidden");
    if (method.value === "Plin") plinFields.classList.remove("hidden");
  });
});

// Validación y simulación de pago
document.getElementById("payment-form").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const method = document.querySelector('input[name="method"]:checked').value;

  let message = `✅ Pago realizado con éxito por ${name}. Correo: ${email}, Teléfono: ${phone}. `;

  if (method === "Tarjeta") {
    const cardNumber = document.getElementById("cardNumber").value.trim();
    const cvv = document.getElementById("cvv").value.trim();
    if (cardNumber.length !== 16 || cvv.length !== 3) {
      document.getElementById("message").textContent = "❌ Datos de tarjeta inválidos.";
      document.getElementById("message").style.color = "red";
      return;
    }
    message += `Método: Tarjeta terminada en ${cardNumber.slice(-4)}.`;
  }

  if (method === "Yape") {
    const yapeNumber = document.getElementById("yapeNumber").value.trim();
    if (yapeNumber.length !== 9) {
      document.getElementById("message").textContent = "❌ Número Yape inválido.";
      document.getElementById("message").style.color = "red";
      return;
    }
    message += `Método: Yape al número ${yapeNumber}.`;
  }

  if (method === "Plin") {
    const plinNumber = document.getElementById("plinNumber").value.trim();
    if (plinNumber.length !== 9) {
      document.getElementById("message").textContent = "❌ Número Plin inválido.";
      document.getElementById("message").style.color = "red";
      return;
    }
    message += `Método: Plin al número ${plinNumber}.`;
  }

  const msgBox = document.getElementById("message");
  msgBox.textContent = message;
  msgBox.style.color = "#0055a5"; // azul medio
});
