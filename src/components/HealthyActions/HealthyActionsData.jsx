// Cada pilar tem:
//   - title/subtitle: cabeçalho da seção
//   - actions: 4 ações práticas do cidadão
//   - disposal: (opcional) orientações de descarte — só nos pilares onde faz sentido
import {
    // água
    FaShower, FaFaucetDrip, FaGlassWater, FaFileShield,
    // esgoto
    FaToilet, FaHandsBubbles, FaOilCan, FaPills,
    // drenagem
    FaBroom, FaTrashCan, FaHouseFloodWater, FaBucket,
    // resíduos
    FaRecycle, FaScissors, FaToiletPaper, FaBottleWater,
    // comuns
    FaHandsHoldingCircle, FaLeaf,
} from 'react-icons/fa6'

export const ACTIONS_BY_TAB = {
    // ============================================================
    // ÁGUA — uso consciente, qualidade da água em casa
    // ============================================================
    agua: {
        title: 'O que você pode fazer',
        subtitle: 'Ações para garantir água de qualidade na sua casa e reduzir o desperdício.',
        actions: [
            {
                icon: <FaShower />,
                title: 'Reduza o tempo de banho',
                text: 'Banhos de até 5 minutos economizam água potável e reduzem a pressão sobre a rede de abastecimento, especialmente no verão, quando a população da cidade triplica.',
            },
            {
                icon: <FaFaucetDrip />,
                title: 'Conserte vazamentos',
                text: 'Uma torneira pingando desperdiça até 46 litros por dia. Conserte vazamentos em casa e denuncie vazamentos na rua para a Sabesp (0800 055 0195).',
            },
            {
                icon: <FaGlassWater />,
                title: 'Limpe a caixa d\'água a cada 6 meses',
                text: 'Caixas d\'água sem limpeza acumulam sedimentos e bactérias. Esvazie, escove com água sanitária diluída e enxágue bem — ou contrate serviço especializado.',
            },
            {
                icon: <FaFileShield />,
                title: 'Exija laudos de potabilidade',
                text: 'A Sabesp divulga relatórios periódicos de qualidade da água. Consulte, cobre transparência e denuncie à Vigilância Sanitária se a água chegar com cor ou odor estranhos.',
            },
        ],
        disposal: null, // água não tem descarte específico
    },

    // ============================================================
    // ESGOTO — o que não vai na rede, economia de água
    // ============================================================
    esgoto: {
        title: 'O que você pode fazer',
        subtitle: 'Ações para manter a rede de esgoto funcionando e evitar contaminação.',
        actions: [
            {
                icon: <FaToilet />,
                title: 'Só papel higiênico no vaso',
                text: 'Lenços umedecidos, absorventes, fraldas e preservativos não se desfazem na água. Entopem tubulações, causam transbordamento de esgoto nas ruas e encarecem o tratamento.',
            },
            {
                icon: <FaHandsBubbles />,
                title: 'Lave as mãos após usar o banheiro',
                text: 'Parece óbvio, mas é a medida mais eficaz contra verminoses e hepatite A. Ensine às crianças desde cedo — o hábito reduz em até 40% as doenças diarreicas.',
            },
            {
                icon: <FaLeaf />,
                title: 'Não jogue restos de comida no ralo',
                text: 'Óleo, gordura e restos de comida solidificam na tubulação, atraem ratos e baratas e entopem a rede. Descarte no lixo comum ou em composteira.',
            },
            {
                icon: <FaHandsHoldingCircle />,
                title: 'Cobre a ligação do seu imóvel à rede',
                text: 'Se a rua tem rede coletora e sua casa não está ligada, você contribui para a poluição dos rios. Procure a Sabesp e informe-se sobre a ligação — é obrigatória por lei.',
            },
        ],
        disposal: [
            {
                icon: <FaOilCan />,
                title: 'Óleo de cozinha',
                correct: 'Guarde em garrafa PET e entregue em pontos de coleta (escolas, mercados, cooperativas).',
                wrong: 'Despejar na pia. 1 litro de óleo contamina até 25 mil litros de água e entope a rede.',
            },
            {
                icon: <FaPills />,
                title: 'Medicamentos vencidos',
                correct: 'Entregue em farmácias ou unidades de saúde que tenham ponto de coleta.',
                wrong: 'Jogar no vaso sanitário ou no lixo comum. Contamina o lençol freático e a vida aquática.',
            },
            {
                icon: <FaScissors />,
                title: 'Cabelos',
                correct: 'Descarte no lixo comum, dentro de um saco fechado.',
                wrong: 'Jogar no vaso ou no ralo. Forma bolas que entopem tubulações e causam transbordamento de esgoto.',
            },
            {
                icon: <FaToiletPaper />,
                title: 'Absorventes e fraldas',
                correct: 'Embrulhe em papel ou sacola e descarte no lixo comum.',
                wrong: 'Jogar no vaso sanitário. Não se desfazem na água e entopem bombas de esgoto — causa enchentes.',
            },
        ],
    },

    // ============================================================
    // DRENAGEM — não entupir bueiros, preparação para chuvas
    // ============================================================
    drenagem: {
        title: 'O que você pode fazer',
        subtitle: 'Ações para ajudar a água da chuva a escoar e reduzir alagamentos.',
        actions: [
            {
                icon: <FaBroom />,
                title: 'Não varra lixo para o bueiro',
                text: 'Varrer folhas e lixo para a sarjeta entope bueiros. Em dia de chuva forte, isso vira alagamento na sua rua. Use a lixeira ou o saco de lixo.',
            },
            {
                icon: <FaTrashCan />,
                title: 'Descarte móveis e entulho corretamente',
                text: 'Sofás, geladeiras e entulho jogados em calçadas e terrenos baldios acabam nos bueiros ou viram criadouro de mosquitos. Agende a coleta especial com a prefeitura (156).',
            },
            {
                icon: <FaBucket />,
                title: 'Guarde água da chuva com tampa',
                text: 'Se você capta água da chuva em baldes ou cisternas, mantenha sempre tampado. Água parada exposta é criadouro de Aedes aegypti e outros mosquitos.',
            },
            {
                icon: <FaHouseFloodWater />,
                title: 'Limpe calhas e ralos do seu imóvel',
                text: 'Calhas entupidas transbordam dentro de casa e na rua, agravando alagamentos. Faça limpeza a cada 3 meses e antes do período de chuvas (outubro a março).',
            },
        ],
        disposal: [
            {
                icon: <FaBottleWater />,
                title: 'Pneus velhos',
                correct: 'Entregue em pontos de coleta da prefeitura ou em borracharias que aceitam devolução.',
                wrong: 'Deixar em terrenos, quintais ou na rua. Acumulam água e viram criadouro de Aedes aegypti.',
            },
            {
                icon: <FaTrashCan />,
                title: 'Móveis e eletrodomésticos velhos',
                correct: 'Agende coleta especial com a prefeitura (156) ou leve a ecopontos.',
                wrong: 'Deixar na calçada ou em terreno baldio. Entopem bueiros em dias de chuva e atraem vetores.',
            },
        ],
    },

    // ============================================================
    // RESÍDUOS — descarte correto, reciclagem, redução
    // ============================================================
    residuos: {
        title: 'O que você pode fazer',
        subtitle: 'Ações para reduzir o lixo, reciclar mais e descartar corretamente.',
        actions: [
            {
                icon: <FaRecycle />,
                title: 'Separe o reciclável',
                text: 'Separe lixo comum do reciclável (papel, plástico, vidro, metal). Isso reduz o volume enviado ao aterro e gera renda para cooperativas de catadores de Caraguatatuba.',
            },
            {
                icon: <FaLeaf />,
                title: 'Reduza o consumo de descartáveis',
                text: 'Leve sacola retornável ao mercado, use garrafa reutilizável e recuse canudos e copos plásticos. Cada brasileiro gera cerca de 1 kg de lixo por dia — a maior parte vai para aterros.',
            },
            {
                icon: <FaTrashCan />,
                title: 'Coloque o lixo no dia e horário certos',
                text: 'Lixo colocado antes da coleta fica exposto por horas, atraindo animais e espalhando sujeira. Consulte o calendário da prefeitura e respeite o horário do caminhão.',
            },
            {
                icon: <FaHandsHoldingCircle />,
                title: 'Cobre a coleta seletiva no seu bairro',
                text: 'Nem todos os bairros de Caraguatatuba têm coleta seletiva. Participe de conselhos municipais, procure a ouvidoria (156) e pressione por ampliação do serviço.',
            },
        ],
        disposal: [
            {
                icon: <FaBottleWater />,
                title: 'Pilhas e baterias',
                correct: 'Entregue em pontos de coleta em supermercados, lojas de eletrônicos e ecopontos.',
                wrong: 'Lixo comum. Metais pesados (chumbo, mercúrio, cádmio) contaminam o solo e a água.',
            },
            {
                icon: <FaRecycle />,
                title: 'Lixo eletrônico',
                correct: 'Leve a ecopontos municipais ou lojas que aceitam devolução.',
                wrong: 'Jogar em terreno baldio ou na rua. Contamina o solo com metais pesados e vira criadouro de mosquitos.',
            },
            {
                icon: <FaPills />,
                title: 'Medicamentos vencidos',
                correct: 'Entregue em farmácias ou unidades de saúde que tenham ponto de coleta.',
                wrong: 'Jogar no vaso sanitário ou no lixo comum. Contamina o lençol freático e a vida aquática.',
            },
            {
                icon: <FaOilCan />,
                title: 'Óleo de cozinha',
                correct: 'Guarde em garrafa PET e entregue em pontos de coleta (escolas, mercados, cooperativas).',
                wrong: 'Despejar na pia. 1 litro de óleo contamina até 25 mil litros de água e entope a rede.',
            },
        ],
    },
}

export const TAB_ORDER = ['agua', 'esgoto', 'drenagem', 'residuos']