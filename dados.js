// Banco de dados do painel. Para registrar trabalho novo, basta acrescentar aqui.
const H="Videos/PERFIL HIGOR LAUS/", J="Videos/HIGOR E UILIS/";
const CRED=`\n\nMúsica: "The Descent", Kevin MacLeod (incompetech.com)\nLicença CC BY 4.0: http://creativecommons.org/licenses/by/4.0/`;
const DADOS={
atualizado:"31/12/2026",
perfis:{
 higor:{nome:"Higor Laus",foto:"higor",tipo:"Cliente individual",selo:"Ativo",
   sobre:"Técnico agrícola · @higorlaus.agro · dia a dia na roça, café e produtividade.",
   funcao:"Editor de vídeo e estrategista",
   obs:"Acordado que também serei filmmaker (ainda não começou na prática). Talvez eu cuide do Instagram, conforme a demanda e a definição do estilo. Na primeira reunião ficou falado que Higor vai me passar o acesso."},
 uilis:{nome:"Uilis Denardi",foto:"uilis",tipo:"Perfil individual",selo:"Aguardando retorno",
   sobre:"CEO do Grupo Denardi · @uilisdenardi · mentalidade e negócios.",
   funcao:"Aguardando o feedback e a segunda reunião. A intenção é fechar como editor de vídeo (já tem filmmaker\u00a0-\u00a0Hudson).",
   obs:"Na reunião, contei que Higor me contratou também para o perfil individual, e Uilis pediu um vídeo teste. Enviei, ele disse que gostou, e eu sugeri postar: visualizou, não respondeu e não postou. Higor me contou que Uilis achou o vídeo muito poluído e que não se identificou com o estilo. Por enquanto, não fechamos o acordo."},
 parceria:{nome:"Uilis + Higor Laus",foto:"parceria",tipo:"Projeto de parceria",selo:"Ativo",
   sobre:"Conteúdo publicado em colaboração nos dois perfis. Lançamento a partir de 01/01/2027.",funcao:"Editor e estrategista",obs:""}
},
reuniao:{data:"30/12/2026",link:"reuniao/index.html",
 combinado:"Samuel passa a ser editor e estrategista da parceria e do perfil individual de Higor Laus. Uilis pediu um vídeo teste para o perfil dele.",
hora:"De manhã, até cerca de 12h/13h",
 quem:"Samuel e Higor Laus, com as 18 perguntas respondidas por Higor. Uilis chegou depois, viu as respostas e concordou com tudo.",
 acordos:[["Visão 2027", "Reconhecimento e exposição; meta inicial de 100 mil seguidores."], ["Foco agora", "Expor a imagem, ganhar credibilidade nas redes e no mercado."], ["Produtos no futuro", "Reuniões, palestras, workshops."], ["Dar certo em 6 meses", "Muitos seguidores e visibilidade em alta."], ["Público", "Pessoas interessadas em crescer, de preferência do agro."], ["Alcance", "Posicionamento mundial, Brasil."], ["Dificuldade que resolvem", "Mentalidade rasa; enxergar novas possibilidades, destravar o potencial."], ["Assunto principal", "Higor agro; Uilis mentalidade, negócios, coach; a parceria une os dois."], ["Como querem ser conhecidos", "Referências, inspiração, meta a ser atingida."], ["História", "Sofrimento, aprendizado, quebra financeira; oportunidade de crescer nas dificuldades; não precisa de condições favoráveis."], ["Ponto forte", "Uilis é o cabeça e tem o resultado que as pessoas procuram; Higor tem a estratégia."], ["Evitar", "Polêmicas, religião, palavrões."], ["Do Marçal", "Mudar a visão de mundo das pessoas (o foco)."], ["Perfis", "Cada um o seu."], ["Frequência", "Conteúdo todos os dias; inicialmente um dia de gravação por semana."], ["Nome do perfil e senhas", "Alinhar para o controle de ambos."], ["Divisão", "Impulsionar Uilis, a voz do projeto; Higor é uma ponte, importante, mas não a voz principal."], ["Assuntos", "Uilis vai além do agro; Higor traz o agro; o agro é a ponte para chegar até Uilis."], ["Trabalho individual", "Samuel também é editor e estrategista do perfil individual de Higor Laus; filmmaker a partir da prática. Higor vai passar o acesso do Instagram."]]},
feedback:{higor:{"data": "30/12/2026", "titulo": "Feedback do Higor nos stories", "video": "videos/feedback-higor.mp4", "capa": "capas/feedback-higor.jpg", "frases": ["A oportunidade você que faz.", "Olha o que é um cara visionário.", "Ele fez a oportunidade dele, ele não esperou a oportunidade.", "Eu vi potencial no que ele falou, já levei a ideia pra outro parceiro e as coisas começam a fluir."]}},
dias:[
 {data:"30/12/2026",para:"parceria",feito:"Primeira reunião",qtd:0},
 {data:"30/12/2026",para:"higor",feito:"Primeiro dia de trabalho",qtd:6},
 {data:"30/12/2026",para:"uilis",feito:"Vídeo teste",qtd:1},
 {data:"31/12/2026",para:"parceria",feito:"Vídeos da parceria",qtd:4}
],
videos:[
 {p:"higor",t:"Reel do café: um ano bom, outro ruim",tipo:"Reel",data:"30/12/2026",sit:"Postado como Reels teste",orig:"https://github.com/schmoorsamuel2-art/painel-samuel/releases/download/originais/reel-cafe-um-ano-bom-outro-ruim-v2.mp4",arq:"videos/reel-cafe-um-ano-bom-outro-ruim-v2.mp4",leg:"Um ano o café produz bem, no outro cai muito. Mito ou verdade? ☕\n\nO café é uma cultura bianual, mas tem um ponto que muita gente esquece: a chuva na época certa e o preparo da lavoura fazem toda a diferença.\n\nE na sua lavoura, como foi este ano? Conta nos comentários 👇\n\n#cafe #cafeicultura #agro #itabela"},
 {p:"higor",t:"Bastidores da gravação",tipo:"Stories",data:"30/12/2026",sit:"Postado nos stories",orig:"https://github.com/schmoorsamuel2-art/painel-samuel/releases/download/originais/stories-bastidores.mp4",arq:"videos/stories-bastidores.mp4"},
 {p:"higor",t:"3 anos atrás (vídeo completo)",tipo:"Reel",data:"30/12/2026",sit:"Aguardando postagem",orig:"https://github.com/schmoorsamuel2-art/painel-samuel/releases/download/originais/higor-3-anos-completo-padrao.mp4",arq:"videos/higor-3-anos-completo-padrao.mp4",leg:"O que você diria para você mesmo de 3 anos atrás? 🌱\n\nVim do Espírito Santo para Itabela e passei por situações que eu achava que não ia conseguir superar. Mudei de ambiente, me conectei com pessoas e a mente começou a expandir.\n\nDeus é bom, e dá para se reerguer.\n\nE você, o que diria? Comenta aqui embaixo. 👇\n\n#superacao #agro #mentalidade #itabela"},
 {p:"higor",t:"3 anos atrás · corte 1: a história",tipo:"Reel",data:"30/12/2026",sit:"Aguardando postagem",orig:"https://github.com/schmoorsamuel2-art/painel-samuel/releases/download/originais/higor-3-anos-corte1-historia-padrao.mp4",arq:"videos/higor-3-anos-corte1-historia-padrao.mp4",leg:"Tem uma história grande por trás, meu amigo.\n\nTeve dor, teve sofrimento, teve superação. E foi um renovo na minha vida.\n\nSe você está passando por uma fase difícil, salva este vídeo e me conta: o que está te ajudando a continuar? 👇\n\n#superacao #recomeco #agro #itabela"},
 {p:"higor",t:"3 anos atrás · corte 2: ambiente e pessoas",tipo:"Reel",data:"30/12/2026",sit:"Postado como Reels teste",orig:"https://github.com/schmoorsamuel2-art/painel-samuel/releases/download/originais/higor-3-anos-corte2-ambiente-padrao.mp4",arq:"videos/higor-3-anos-corte2-ambiente-padrao.mp4",leg:"Seu problema pode ser menor do que parece.\n\nQuando eu comecei a me conectar com novas pessoas, vi que tinha potencial para sair daquele problema.\n\nMarca aqui alguém que te fez enxergar mais longe. 🤝\n\n#mentalidade #crescimento #conexoes #agro"},
 {p:"higor",t:"Ano Novo 2027",tipo:"Reel",data:"30/12/2026",sit:"Postado",orig:"https://github.com/schmoorsamuel2-art/painel-samuel/releases/download/originais/ANO_NOVO_FINAL.mp4",arq:"videos/ANO_NOVO_FINAL.mp4",leg:"Última vez numa lavoura de café em 2026! ☕🌱\n\nObrigado a cada um que esteve comigo este ano. Foram muitos desafios e muitas lutas, mas a gente conquistou grandes coisas.\n\nQue 2027 seja um ano de mudança e de bênção. Tamo junto, 2027 tá logo ali! 🙌\n\nE você, o que quer plantar em 2027? Conta aqui nos comentários 👇\n\n#felizanonovo #2027 #agro #cafe #cafeicultura #itabela"},
 {p:"uilis",t:"48 horas (vídeo teste)",tipo:"Reel",data:"30/12/2026",sit:"Não postado",orig:"https://github.com/schmoorsamuel2-art/painel-samuel/releases/download/originais/uilis-48-horas-v2-completa.mp4",arq:"videos/uilis-48-horas-v2-completa.mp4",leg:"2027 vai ser o seu ano. VOCÊ decide. 🚀\n\nFaltam 48 horas.\n\n2027 pode ser um ano de prosperidade, mas para quem assume as responsabilidades, aceita os erros e recalcula a rota.\n\nErrar é humano. Recomeçar é decisão.\nChega de desculpas: mude as suas atitudes.\n\n👉 Comente \"2027 🚀\" se você vai fazer deste o seu ano.\nSiga @uilisdenardi\n\n#mentalidade #2027 #atitude #empreendedorismo #agro"+CRED},
 {p:"parceria",t:"Chamada para 2027",tipo:"Reel",data:"31/12/2026",sit:"Aguardando postagem",orig:"https://github.com/schmoorsamuel2-art/painel-samuel/releases/download/originais/projeto-01-2027-v4.mp4",arq:"videos/projeto-01-2027-v4.mp4",leg:"2027 será um ano extraordinário. 🌱\nSe você crê, você acredita que é possível.\nSiga, comenta e compartilha: tem muita coisa nova vindo aí!\n\n@uilisdenardi @higorlaus.agro"},
 {p:"parceria",t:"Bastidores: um dia de campo",tipo:"Reel",data:"31/12/2026",sit:"Aguardando postagem",orig:"https://github.com/schmoorsamuel2-art/painel-samuel/releases/download/originais/projeto-02-dia-de-campo-v3.mp4",arq:"videos/projeto-02-dia-de-campo-v3.mp4",leg:"Um dia de campo, nos bastidores. 🌱☕\n\nTeve conversa sobre planta bem-nutrida, sobre pérola e sobre programa novo. E tem muita coisa chegando!\n\n@uilisdenardi @higorlaus.agro\n\n#agro #cafe #bastidores #mentalidade"+CRED},
 {p:"parceria",t:"Corte: a pérola",tipo:"Reel",data:"31/12/2026",sit:"Aguardando postagem",orig:"https://github.com/schmoorsamuel2-art/painel-samuel/releases/download/originais/projeto-03-corte-perola-v6.mp4",arq:"videos/projeto-03-corte-perola-v6.mp4",leg:"A ostra só produz a pérola porque é incomodada. 🦪\n\nVocê consegue extrair do seu incômodo uma pérola? Comenta aqui embaixo. 👇\n\n@uilisdenardi @higorlaus.agro\n\n#mentalidade #crescimento #agro"+CRED},
 {p:"parceria",t:"Corte: o programa é uma máquina",tipo:"Reel",data:"31/12/2026",sit:"Aguardando postagem",orig:"https://github.com/schmoorsamuel2-art/painel-samuel/releases/download/originais/projeto-04-corte-resistencia-v6.mp4",arq:"videos/projeto-04-corte-resistencia-v6.mp4",leg:"\"Não presta, não presta.\" E agora está todo mundo querendo. 🚀\n\nToda mudança gera resistência. A que mudança você ainda resiste? Comenta aqui embaixo. 👇\n\n@uilisdenardi @higorlaus.agro\n\n#mentalidade #mudanca #gestao #agro"+CRED}
],
estilos:{
higor:{refs:[["Perfil dele · caixinha","https://www.instagram.com/higorlaus.agro/","higor-calor"], ["Perfil dele · clones","https://www.instagram.com/higorlaus.agro/","higor-clones"], ["Reel do estilo Higor", "https://www.instagram.com/reel/DhO-Qs6tUfT/", "higor"], ["Referência da legenda", "https://www.instagram.com/reel/DhVb2octzc9/", "legenda"]],titulo:"Estilo Higor Laus",nota:"Aplicado quando o pedido é \"estilo Igor\".",itens:[
  "Edição simples e bem feita. Poucas palavras grandes.",
  "Legenda branca, palavra por palavra, palavra importante maior, sombra leve.",
  "Preferência do Higor (02/01): sair do amarelo como cor predominante. Daqui para frente, foco na legenda branca.",
  "Gancho em preto e branco só nos cortes, nunca no vídeo completo.",
  "Poucos efeitos sonoros e transições suaves.",
  "Iluminação original, sem filtro por conta própria.",
  "Texto puro, sem balão. Nada de desenho que não seja do assunto.",
  "Vídeo longo: completo + 2 ou 3 cortes."]},
uilis:{refs:[["Stories do workshop (Método IP)","https://www.instagram.com/pablomarcal1/","workshop"], ["Pablo Marçal · legenda verde", "https://www.instagram.com/pablomarcal1/", "marcal1"], ["Pablo Marçal · legenda dourada", "https://www.instagram.com/pablomarcal1/", "marcal2"]],titulo:"Estilo Uilis (Pablo Marçal)",nota:"Aplicado quando o pedido é \"estilo Marçal\".",itens:[
  "Legenda palavra a palavra e itálico serifado.",
  "Palavra gigante atrás da pessoa e cartões de tela cheia com desenhos do assunto.",
  "Quantidade decidida pelo contexto: selfie no carro pede edição leve.",
  "Cada vídeo com paleta, desenhos e final próprios.",
  "Na dúvida, tirar o efeito.",
  "Retorno do vídeo teste (contado por Higor): muito poluído, não era o estilo dele."]},
parceria:{refs:[["Reel G4 (visual limpo)", "https://www.instagram.com/reel/DhgofiRs8DL/", "g4"], ["Reel do estilo Higor", "https://www.instagram.com/reel/DhO-Qs6tUfT/", "higor"]],titulo:"Estilo do projeto de parceria",nota:"G4 (clean) + estilo Higor + Marçal na medida.",itens:[
  "Base clean, com cara de autoridade; efeito só nos pontos altos.",
  "Cada vídeo é analisado: cenário, fundo, fala, paleta própria.",
  "Frase sempre completa: cortar só nas pausas.",
  "Vídeo completo: palavras grandes só na abertura; depois só legenda.",
  "Cortes: gancho em preto e branco com texto grande, desenho translúcido no alto quando a fala pede.",
  "Desenho some quando a fala sobre ele acaba.",
  "Final dos cortes: imagem desfocada, pergunta, botão \"comenta aqui embaixo\" e, separado, \"aproveite e siga a gente\".",
  "Escurecimento só se precisar, e bem suave."]}
}
};
