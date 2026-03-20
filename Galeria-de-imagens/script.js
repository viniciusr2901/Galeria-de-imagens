

// Função que troca a imagem principal da galeria
function trocarImagem(elemento){

    // Busca no HTML a imagem principal da galeria 
    // "imagemGrande" é o id da imagem maior que aparece no topo
    let imagemGrande = document.getElementById("imagemGrande");
    if (!imagemGrande) return;

    // Altera o caminho da imagem principal
    // elemento.src é a imagem da miniatura que foi clicada

    // replace troca o tamanho da imagem:
    // a miniatura usa 150x100 e a imagem grande 600x400
    imagemGrande.src = elemento.src.replace("150/100","600/400");

}