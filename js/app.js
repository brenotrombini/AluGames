function alterarStatus(id) {
    let gameClicado = document.getElementById(`game-${id}`);
    let imagem = gameClicado.querySelector(`.dashboard__item__img`);
    let botao = gameClicado.querySelector('.dashboard__item__button');
   
    if (imagem.classList.contains('dashboard__item__img--rented')) {
        // Confirmação antes de devolver
        let confirmar = confirm("Tem certeza que deseja fazer a devolução?");
        if (confirmar) {
        imagem.classList.remove('dashboard__item__img--rented');
        botao.classList.remove('dashboard__item__button--return');
        botao.textContent = 'alugar';
    }
    } else {
         // Confirmação antes de alugar
        let confirmarAlugar = confirm("tem certeza que deseja alugar esse jogo?"); 
        if (confirmarAlugar) {
        imagem.classList.add('dashboard__item__img--rented');
        botao.classList.add('dashboard__item__button--return')
        botao.textContent = 'devolver';
        }
    }
 }

