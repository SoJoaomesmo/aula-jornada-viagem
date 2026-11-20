const html = document.querySelector('html');
const focoBtn = document.querySelector('.app__card-button--foco');
const curtoBtn = document.querySelector('.app__card-button--curto');
const longoBtn = document.querySelector('.app__card-button--longo');
const btns = [focoBtn, curtoBtn, longoBtn];

const img = document.querySelector('.app__image');
const title = document.querySelector(".app__title");

const changeTheme = (theme, btn) => {
    html.setAttribute("data-contexto", theme);
    img.setAttribute("src", `/imagens/${theme}.png`);

    switch (theme) {
        case "descanso-curto":
            title.innerHTML = `Que tal dar uma respirada?
                <strong class="app__title-strong">
                Faça uma pausa curta!</strong>`;
            break;

        case "descanso-longo":
            title.innerHTML = `Hora de voltar à superfície.
                <strong class="app__title-strong">
                Faça uma pausa longa.</strong>`;
            break;

        default:
            title.innerHTML = `Otimize sua produtividade,<br>
                <strong class="app__title-strong">
                mergulhe no que importa.</strong`;
    }

    btns.forEach((element) => {
        element.classList.remove("active");
    });

    btn.classList.add("active");
}

focoBtn.addEventListener("click", () => changeTheme("foco", focoBtn))
curtoBtn.addEventListener("click", () => changeTheme("descanso-curto", curtoBtn));
longoBtn.addEventListener("click", () => changeTheme("descanso-longo", longoBtn));