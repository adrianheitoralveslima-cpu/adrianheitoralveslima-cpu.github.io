// Exercícios: [nome, grupo, nº da imagem]. Imagens: free-exercise-db (domínio público)
const EXERCICIOS=[["Supino reto com barra","Peito",0],["Supino inclinado com halteres","Peito",1],["Supino reto com halteres","Peito",2],["Crucifixo com halteres","Peito",3],["Peck deck (voador)","Peito",4],["Crossover","Peito",5],["Flexão de braço","Peito",6],["Puxada frontal","Costas",7],["Remada sentada no cabo","Costas",8],["Remada curvada com barra","Costas",9],["Remada unilateral (serrote)","Costas",10],["Barra fixa","Costas",11],["Desenvolvimento com halteres","Ombros",12],["Elevação lateral","Ombros",13],["Elevação frontal","Ombros",14],["Crucifixo inverso na máquina","Ombros",15],["Encolhimento com halteres","Ombros",16],["Rosca direta com barra","Bíceps",17],["Rosca alternada","Bíceps",18],["Rosca martelo","Bíceps",19],["Rosca Scott","Bíceps",20],["Tríceps na polia","Tríceps",21],["Tríceps corda","Tríceps",22],["Tríceps testa","Tríceps",23],["Mergulho no banco","Tríceps",24],["Agachamento livre","Pernas",25],["Agachamento no Smith","Pernas",26],["Leg press","Pernas",27],["Hack machine","Pernas",28],["Cadeira extensora","Pernas",29],["Mesa flexora","Pernas",30],["Cadeira flexora","Pernas",31],["Stiff com halteres","Pernas",32],["Levantamento terra","Pernas",33],["Afundo com halteres","Pernas",34],["Elevação pélvica","Pernas",35],["Cadeira abdutora","Pernas",36],["Cadeira adutora","Pernas",37],["Panturrilha em pé","Pernas",38],["Panturrilha sentado","Pernas",39],["Abdominal supra","Abdômen",40],["Elevação de pernas","Abdômen",41],["Prancha","Abdômen",42],["Abdominal na polia","Abdômen",43]];

// Valores aproximados por 100 g (ou 100 ml): [kcal]
const ALIMENTOS={"Arroz branco cozido":128,"Arroz integral cozido":124,"Feijão cozido":76,"Macarrão cozido":150,"Batata cozida":86,"Batata-doce cozida":77,"Mandioca cozida":125,"Cuscuz de milho":112,"Tapioca (goma)":240,"Pão francês":300,"Pão integral":250,"Aveia":390,"Peito de frango grelhado":160,"Carne bovina magra":220,"Carne moída":215,"Peixe grelhado":130,"Atum em lata":160,"Ovo cozido":146,"Leite integral":61,"Leite desnatado":35,"Iogurte natural":60,"Queijo muçarela":300,"Queijo branco":260,"Whey protein":390,"Banana":95,"Maçã":56,"Mamão":45,"Laranja":46,"Abacate":96,"Alface":14,"Tomate":18,"Cenoura":34,"Brócolis":25,"Azeite":884,"Manteiga":720,"Pasta de amendoim":590,"Castanhas":620,"Açúcar":387,"Café sem açúcar":3,"Suco de laranja":45,"Refrigerante":40};

const REFEICOES=["Café da manhã","Lanche da manhã","Almoço","Lanche da tarde","Jantar","Ceia"];

// Ideias: [refeição, nome, preparo, [[alimento, gramas]]]
const IDEIAS=[
["Café da manhã","Ovos com pão integral","Mexa 2 ovos na frigideira e sirva com 2 fatias de pão e uma fruta.",[["Ovo cozido",100],["Pão integral",50],["Mamão",150]]],
["Café da manhã","Mingau de aveia","Cozinhe a aveia no leite e cubra com banana.",[["Aveia",40],["Leite desnatado",200],["Banana",80]]],
["Almoço","Prato brasileiro","Arroz, feijão, frango grelhado e salada com azeite.",[["Arroz branco cozido",120],["Feijão cozido",100],["Peito de frango grelhado",120],["Alface",50],["Tomate",80],["Azeite",8]]],
["Lanche da tarde","Iogurte com fruta","Misture tudo em um pote.",[["Iogurte natural",170],["Banana",80],["Aveia",20]]],
["Lanche da tarde","Crepioca","Misture 1 ovo com a goma, doure e recheie com queijo.",[["Ovo cozido",50],["Tapioca (goma)",30],["Queijo branco",30]]],
["Jantar","Frango com batata-doce","Grelhe o frango e sirva com batata-doce e brócolis.",[["Peito de frango grelhado",120],["Batata-doce cozida",150],["Brócolis",100]]],
["Jantar","Omelete de legumes","Bata os ovos, junte os legumes e doure dos dois lados.",[["Ovo cozido",150],["Tomate",60],["Cenoura",40],["Queijo branco",30]]]];

// Cardio: intensidade média (MET)
const CARDIOS={"Esteira (caminhada)":4,"Esteira (corrida)":8.5,"Bicicleta":6.5,"Elíptico":5,"Dança":5.5,"Escada":8,"Corda":10,"Natação":7,"Outro":5};
