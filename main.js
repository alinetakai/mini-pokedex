const form = document.getElementById('formPokedex');
const ficha = document.getElementById('fichaPokemon');

form.addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio padrão do formulário

    // Pega os dados dos inputs
    const nome = document.getElementById('nome').value;
    const tipo = document.getElementById('tipo').value;
    const ataque = document.getElementById('ataque').value;
    const regiao = document.getElementById('regiao').value;
    const imagem = document.getElementById('imagem').files[0];

    // Preenche a ficha com os dados
    document.getElementById('infoNome').textContent = "🔹 Nome: " + nome;
    document.getElementById('infoTipo').textContent = "🔸 Tipo: " + tipo;
    document.getElementById('infoAtaque').textContent = "⚡ Ataque: " + ataque;
    document.getElementById('infoRegiao').textContent = "🌍 Região: " + regiao;

    // Mostrar imagem (se existir)
    if (imagem) {
    const reader = new FileReader();
    reader.onload = function(e) {
        document.getElementById('imagemPreview').src = e.target.result;
        ficha.style.display = 'block';
    };
    reader.readAsDataURL(imagem);
    } else {
    document.getElementById('imagemPreview').src = '';
    ficha.style.display = 'block';
    }

    // Limpa os campos
    form.reset();
});