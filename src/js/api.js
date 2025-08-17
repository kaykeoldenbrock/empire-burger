const cardapio = document.querySelector(".cardapio .itens-cardapio");
const depoimentos = document.querySelectorAll(".nossa-realeza .carousel .row");
const depoimentosSm = document.querySelector(
  ".nossa-realeza .depoimentos-scrollable .depoimentos-scrollable-inner"
);
const urlCardapio =
  "https://68913afc447ff4f11fbc10d1.mockapi.io/empire-burger/cardapio";
const urlDepoimentos =
  "https://68913afc447ff4f11fbc10d1.mockapi.io/empire-burger/depoimentos";

async function carregarCardapio() {
  try {
    const response = await fetch(urlCardapio);
    const itensCardapio = await response.json();

    cardapio.innerHTML = "";
    cardapio.innerHTML = `
        <h2 class="d-none d-lg-block">CARDÁPIO IMPERIAL | BURGER</h2>
        <h2 class="d-block d-lg-none">NOSSA ESPECIALIDADE</h2>
    `;

    console.log("Cardápio carregado:", itensCardapio);

    itensCardapio.forEach((item) => {
      cardapio.innerHTML += `
                <div class="item-cardapio d-flex align-items-center">
                    <h3 class="me-2 mb-0">
                        ${item.nomePt1}<span
                            class="d-none d-lg-inline"
                            >${item.nomePt2}</span
                         >
                    </h3>
                    <span class="">${item.preco}</span>
                </div>
                <div class="info-item">
                    <p>
                        ${item.descricaoPt1}
                        <br class="d-inline d-lg-none" />
                        ${item.descricaoPt2} <br class="d-none d-lg-inline" />
                        ${item.descricaoPt3}
                    </p>
                </div>
            `;
    });
  } catch (error) {
    console.error("Ocorreu um erro ao buscar o cardápio:", error);
    cardapio.innerHTML = `<p>Não foi possível carregar o cardápio. Tente novamente mais tarde.</p>`;
  }
}

async function carregarDepoimentos() {
  try {
    const response = await fetch(urlDepoimentos);
    const listaDepoimentos = await response.json();

    console.log("Depoimentos carregados:", listaDepoimentos);

    depoimentos.forEach((linha) => {
      linha.innerHTML = "";

      let depoimentosHTML = "";

      listaDepoimentos.forEach((depoimento) => {
        depoimentosHTML += `
          <div class="col">
            <div class="card card-custom border border-0">
              <div class="card-body p-0">
                <p class="depoimento">
                  ${depoimento.comentario}
                </p>
                <div class="usuario-depoimento d-flex align-items-center">
                  <img
                    src="${depoimento.imgUsuario}"
                    alt="Imagem do Usuário do Depoimento"
                  />
                  <div class="ms-2">
                    <h4>${depoimento.nome}</h4>
                    <p>${depoimento.infos}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      });

      linha.innerHTML = depoimentosHTML;
    });

    depoimentosSm.innerHTML = "";

    listaDepoimentos.forEach((coment) => {
      const depoimentoScrollable = `
        <div class="card card-custom card-active-custom border border-0">
          <p class="depoimento">
            ${coment.comentario}
          </p>
          <div class="usuario-depoimento d-flex align-items-center">
            <img
              src="${coment.imgUsuario}"
              alt="Imagem do Usuário do Depoimento"
            />
            <div class="ms-2">
              <h4>${coment.nome}</h4>
              <p>${coment.infos}</p>
            </div>
          </div>
        </div>
      `;

      depoimentosSm.innerHTML += depoimentoScrollable.repeat(3);
    });

    const carrosselLg = document.getElementById("carrosselDepoimentosLg");
    const cards = carrosselLg.querySelectorAll(".carousel-item .card-custom");

    cards.forEach((card) => {
      card.addEventListener("click", function (event) {
        cards.forEach((cardCustom) => {
          cardCustom.classList.remove("card-active-custom");
        });

        this.classList.add("card-active-custom");
      });
    });

    carrosselLg.addEventListener("slide.bs.carousel", function (event) {
      const activeItem = this.querySelector(".carousel-item.active");
      const nextItem = event.relatedTarget;
      const activeCard = activeItem.querySelector(".card-active-custom");

      if (activeCard) {
        activeCard.classList.remove("card-active-custom");
      }

      const nextCard = nextItem
        .querySelector(".row")
        .children[0].querySelector(".card-custom");

      if (nextCard) {
        nextCard.classList.add("card-active-custom");
      }
    });

    const primeiroCard = document.querySelector(
      ".nossa-realeza .carousel-item.active .card-custom"
    );
    if (primeiroCard) {
      primeiroCard.classList.add("card-active-custom");
    }
  } catch (error) {
    console.error("Ocorreu um erro ao buscar os depoimentos:", error);
    const depoimentoContainer = document.querySelector(
      ".nossa-realeza .carousel-inner"
    );
    if (depoimentoContainer) {
      depoimentoContainer.innerHTML = `<p>Não foi possível carregar os depoimentos. Tente novamente mais tarde.</p>`;
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  carregarCardapio();
  carregarDepoimentos();
});
