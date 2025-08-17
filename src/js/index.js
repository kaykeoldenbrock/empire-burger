document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const cardTimer = document.querySelector("section.promocao .card-timer");
  const itensCardapio = document.querySelectorAll(
    "section.cardapio .itens-cardapio span"
  );
  const formatter = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  const agora = new Date();
  const dia = agora.getDay();
  const horas = agora.getHours();
  const minutos = agora.getMinutes();
  let isAberto = false;

  navLinks.forEach((link) => {
    link.addEventListener("click", function (event) {
      navLinks.forEach((innerLink) => {
        innerLink.classList.remove("active");
      });

      this.classList.add("active");

      const offcanvasElement = document.getElementById("offcanvasNavbar");
      const offcanvas = bootstrap.Offcanvas.getInstance(offcanvasElement);
      if (offcanvas) {
        offcanvas.hide();
      }
    });
  });

  itensCardapio.forEach((span) => {
    const textoItem = span.textContent.trim();
    const valorItem = parseFloat(textoItem);

    if (!isNaN(valorItem)) {
      const valorFormatado = formatter.format(valorItem);
      span.textContent = valorFormatado;
    } else {
      console.error(
        `Não foi possível converter o valor "${textoItem}" para um número.`
      );
    }
  });

  if (dia > 0 && dia < 6) {
    if ((horas >= 17 && horas < 23) || (horas == 23 && minutos == 0)) {
      isAberto = true;
    }
  } else if (dia == 0 || dia == 6) {
    if (
      (horas == 18 && minutos >= 30) ||
      (horas > 18 && horas < 23) ||
      (horas == 23 && minutos == 0)
    ) {
      isAberto = true;
    }
  }

  if (isAberto) {
    cardTimer.classList.remove("text-bg-danger");
    cardTimer.classList.add("text-bg-success");
  } else {
    cardTimer.classList.remove("text-bg-success");
    cardTimer.classList.add("text-bg-danger");
  }
});
