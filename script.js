// 1. Estrutura de Dados (Memória)
// Utilizando const para a lista (não será reatribuída) 
const animes = [
    {
        nome: "One Piece",
        genero: "Ação/Aventura",
        nota: 9.5,
        episodios: 1100, // Adicionado para a regra premium
        censura: 12,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=One+Piece",
        resumo: "Um jovem pirata elástico sai em busca do tesouro lendário One Piece para se tornar o Rei dos Piratas.",
        curiosidade: "O mangá de One Piece detém o recorde mundial do Guinness de mais cópias publicadas pela mesma série de quadrinhos por um único autor."
    },
    {
        nome: "Hunter x Hunter",
        genero: "Ação/Fantasia",
        nota: 9.1,
        episodios: 148,
        censura: 14,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=Hunter+x+Hunter",
        resumo: "Gon Freecss decide se tornar um Hunter profissional para encontrar seu pai, enfrentando desafios mortais.",
        curiosidade: "O autor Yoshihiro Togashi frequentemente entra em hiato devido a problemas crônicos de saúde nas costas."
    },
    {
        nome: "Death Note",
        genero: "Suspense/Psicológico",
        nota: 8.9,
        episodios: 37,
        censura: 16,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=Death+Note",
        resumo: "Um estudante brilhante encontra um caderno capaz de matar qualquer pessoa cujo nome seja escrito nele.",
        curiosidade: "Existem várias regras falsas escritas no Death Note original apenas para despistar a polícia."
    },
    {
        nome: "Cyberpunk: Edgerunners",
        genero: "Ficção Científica",
        nota: 8.6,
        episodios: 10,
        censura: 18,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=Cyberpunk",
        resumo: "Um garoto de rua tenta sobreviver em uma cidade obcecada por tecnologia e modificações corporais.",
        curiosidade: "O anime revitalizou completamente as vendas do jogo Cyberpunk 2077 na Steam."
    },
    {
        nome: "Gintama",
        genero: "Comédia/Ficção",
        nota: 9.2,
        episodios: 367,
        censura: 14,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=Gintama",
        resumo: "A vida de um samurai freelancer em um Japão feudal dominado por alienígenas.",
        curiosidade: "O anime é famoso por quebrar a quarta parede e fazer paródias de quase todos os outros animes populares."
    },
    {
        nome: "Naruto Shippuden",
        genero: "Ação/Ninja",
        nota: 8.5,
        episodios: 500,
        censura: 12,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=Naruto",
        resumo: "Naruto retorna mais velho e forte para resgatar seu amigo e proteger sua vila da organização Akatsuki.",
        curiosidade: "O restaurante de ramen favorito de Naruto, Ichiraku, é baseado em um lugar real no Japão."
    },
    {
        nome: "Demon Slayer",
        genero: "Ação/Sobrenatural",
        nota: 8.7,
        episodios: 55,
        censura: 14,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=Demon+Slayer",
        resumo: "Tanjiro se torna um caçador de demônios para curar sua irmã que foi transformada em uma criatura das trevas.",
        curiosidade: "O filme 'Mugen Train' é a maior bilheteria da história do cinema japonês."
    },
    {
        nome: "Attack on Titan",
        genero: "Ação/Drama",
        nota: 9.2,
        episodios: 89,
        censura: 16,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=Attack+on+Titan",
        resumo: "A humanidade vive presa em cidades cercadas por enormes muralhas para se proteger de gigantes devoradores de homens.",
        curiosidade: "A cidade principal de Attack on Titan foi inspirada na cidade real de Nördlingen, na Alemanha."
    },
    {
        nome: "Monster",
        genero: "Suspense/Psicológico",
        nota: 9.1,
        episodios: 74,
        censura: 16,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=Monster",
        resumo: "Um neurocirurgião tem sua vida arruinada ao salvar a vida de um garoto que cresce para se tornar um serial killer sociopata.",
        curiosidade: "A história se passa em grande parte na Alemanha e República Tcheca, o que é raro para animes."
    },
    {
        nome: "Pokémon",
        genero: "Aventura",
        nota: 7.5,
        episodios: 1200,
        censura: 0,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=Pokemon",
        resumo: "Ash Ketchum viaja pelo mundo para se tornar um Mestre Pokémon ao lado de seu parceiro Pikachu.",
        curiosidade: "Pikachu não ia ser o mascote original, o papel inicialmente pertencia a Clefairy."
    },
    {
        nome: "Jujutsu Kaisen",
        genero: "Ação/Sobrenatural",
        nota: 8.8,
        episodios: 47,
        censura: 16,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=Jujutsu+Kaisen",
        resumo: "Um estudante engole um dedo amaldiçoado e se envolve em um mundo de feiticeiros e maldições mortais.",
        curiosidade: "O autor Gege Akutami se inspirou em Neon Genesis Evangelion e filmes de terror."
    },
    {
        nome: "Bleach",
        genero: "Ação/Sobrenatural",
        nota: 8.2,
        episodios: 366,
        censura: 12,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=Bleach",
        resumo: "Ichigo Kurosaki recebe poderes de Ceifeiro de Almas e precisa proteger os humanos de espíritos malignos.",
        curiosidade: "O nome 'Bleach' (alvejante) foi escolhido para contrastar com a roupa preta dos Ceifeiros de Almas."
    },
    {
        nome: "Steins;Gate",
        genero: "Ficção Científica",
        nota: 9.1,
        episodios: 24,
        censura: 14,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=Steins;Gate",
        resumo: "Um autoproclamado cientista louco descobre como enviar mensagens para o passado usando um micro-ondas.",
        curiosidade: "Muitos conceitos da série são baseados na suposta história real do viajante do tempo John Titor."
    },
    {
        nome: "Cowboy Bebop",
        genero: "Ficção Científica/Noir",
        nota: 8.9,
        episodios: 26,
        censura: 14,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=Cowboy+Bebop",
        resumo: "Um grupo desajustado de caçadores de recompensa viaja pelo espaço a bordo da nave Bebop.",
        curiosidade: "A icônica trilha sonora que mistura Jazz e Blues foi composta pela renomada Yoko Kanno."
    },
    {
        nome: "Fullmetal Alchemist: Brotherhood",
        genero: "Aventura/Fantasia",
        nota: 9.1,
        episodios: 64,
        censura: 14,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=FMA+Brotherhood",
        resumo: "Dois irmãos usam a alquimia proibida para tentar reviver sua mãe e agora buscam a Pedra Filosofal para restaurar seus corpos.",
        curiosidade: "A criadora da obra, Hiromu Arakawa, cresceu em uma fazenda, o que inspirou muito da ética de trabalho de seus personagens."
    },
    {
        nome: "One Punch Man",
        genero: "Ação/Comédia",
        nota: 8.7,
        episodios: 24,
        censura: 14,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=One+Punch+Man",
        resumo: "Saitama é um herói que se tornou tão forte que derrota qualquer inimigo com um único soco, e agora sofre de tédio.",
        curiosidade: "A obra começou como uma webcomic com desenhos muito simples antes de ser redesenhada."
    },
    {
        nome: "Hellsing Ultimate",
        genero: "Ação/Horror",
        nota: 8.3,
        episodios: 10,
        censura: 18,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=Hellsing",
        resumo: "A organização secreta Hellsing utiliza o poderoso vampiro Alucard para combater ameaças sobrenaturais na Inglaterra.",
        curiosidade: "Alucard escrito ao contrário é Dracula."
    },
    {
        nome: "Vinland Saga",
        genero: "Ação/Histórico",
        nota: 9.0,
        episodios: 48,
        censura: 16,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=Vinland+Saga",
        resumo: "O jovem guerreiro Thorfinn busca vingança contra o assassino de seu pai em meio à era dos Vikings.",
        curiosidade: "Muitos personagens são fortemente baseados em figuras históricas reais da era Viking."
    },
    {
        nome: "Dragon Ball Z",
        genero: "Ação/Artes Marciais",
        nota: 8.8,
        episodios: 291,
        censura: 10,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=Dragon+Ball+Z",
        resumo: "Goku defende a Terra de vilões intergalácticos enquanto descobre sua verdadeira origem extraterrestre.",
        curiosidade: "O nível de poder de Goku ('It's over 8000!') no mangá original e no Japão é 8000, mas a dublagem americana mudou para 9000."
    },
    {
        nome: "Jojo's Bizarre Adventure",
        genero: "Ação/Aventura",
        nota: 8.6,
        episodios: 190,
        censura: 16,
        linkImagem: "https://placehold.co/300x400/222/FFF?text=JoJo",
        resumo: "As aventuras multigeracionais da família Joestar enfrentando vampiros, deuses aztecas fitness e usuários de Stands.",
        curiosidade: "Quase todos os personagens e Stands recebem nomes em homenagem a bandas de rock famosas."
    }
];

// Lógica do Motor (JS) [cite: 16]
function atualizarCatalogo() {
    const inputIdade = document.getElementById("idadeUsuario").value;
    
    // Se o input estiver vazio, assume-se que é 0 para ativar a censura por padrão
    let userAge = inputIdade ? parseInt(inputIdade) : 0; 

    const container = document.getElementById("catalogo");
    container.innerHTML = ""; // Limpa a tela antes de renderizar os cards

    for (let i = 0; i < animes.length; i++) {
        // let para os estados que mudam dentro do loop 
        let anime = animes[i];
        let idadeInsuficiente = userAge < anime.censura; // Lógica da censura 

        // Portas Lógicas (&&): Determina a classe especial de nota e episódios 
        let classePremium = (anime.nota > 9 && anime.episodios > 100) ? "premium" : "";

        // Operador Ternário: Para decidir a mensagem e a cor de classificação [cite: 18, 19]
        let msgCensura = anime.censura === 0 ? "Livre" : `+${anime.censura} Anos`;
        let corBadge = anime.censura >= 18 ? "red" : (anime.censura >= 14 ? "orange" : "green");

        // Elementos Obrigatórios: Mídia e Resumo baseados na censura [cite: 32, 34, 37]
        let mediaHtml = idadeInsuficiente 
            ? `<div class="restrito-msg">Conteúdo Restrito</div><img src="${anime.linkImagem}" class="blur" alt="Restrito">`
            : `<img src="${anime.linkImagem}" alt="${anime.nome}">`;

        let resumoHtml = idadeInsuficiente
            ? `<p class="blur">Conteúdo bloqueado. Você não tem idade para ler esta sinopse.</p>`
            : `<p><strong>Resumo:</strong> ${anime.resumo}</p>`;

        // Construção do Card
        let card = document.createElement("div");
        card.className = `card ${classePremium}`;
        
        // Elementos Obrigatórios no Card [cite: 30, 31, 33, 35]
        card.innerHTML = `
            <div class="media-container">
                <div class="censura-badge" style="background-color: ${corBadge}">${msgCensura}</div>
                ${mediaHtml}
            </div>
            <h2>${anime.nome}</h2>
            <p><strong>Gênero:</strong> ${anime.genero}</p>
            <p><strong>Nota:</strong> ${anime.nota} / <strong>Episódios:</strong> ${anime.episodios}</p>
            ${resumoHtml}
            <div class="curiosidade"><strong>Você Sabia?</strong> ${anime.curiosidade}</div>
        `;

        container.appendChild(card);
    }
}

// Carrega o catálogo com censura ativada logo que a página abrir
window.onload = atualizarCatalogo;