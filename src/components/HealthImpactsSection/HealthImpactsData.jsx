// Cada pilar tem 3 impactos de saúde, cada um com:
//   - title: nome da doença/condição
//   - problem: o que causa (ligado ao pilar)
//   - solution: como resolver / prevenir
//   - icon: ícone do react-icons/fa6
import {
    FaDroplet, FaGlassWater, FaBottleWater,
    FaVirus, FaBacteria, FaPersonDrowning,
    FaHouseFloodWater, FaMosquito, FaShieldVirus,
    FaRecycle, FaBiohazard, FaHandHoldingDroplet,
} from 'react-icons/fa6'

export const HEALTH_BY_TAB = {
    // ============================================================
    // ÁGUA — qualidade da água potável, abastecimento, contaminação
    // ============================================================
    agua: {
        title: 'Impactos na saúde',
        subtitle: 'Quando a água que chega às torneiras não é tratada ou é contaminada, estas doenças aparecem.',
        items: [
            {
                icon: <FaDroplet />,
                title: 'Diarreia e desidratação',
                problem: 'Água contaminada por esgoto ou por fossas mal instaladas transmite bactérias (E. coli, salmonela) e vírus que causam diarreia aguda. Crianças pequenas podem desidratar em poucas horas.',
                solution: 'Ferver ou filtrar a água em casa quando a qualidade é duvidosa, manter a caixa d\'água limpa a cada 6 meses, cobrar da Sabesp laudos periódicos de potabilidade e procurar atendimento imediato em casos de diarreia em crianças.',
            },
            {
                icon: <FaGlassWater />,
                title: 'Hepatite A',
                problem: 'O vírus da hepatite A é transmitido por água e alimentos contaminados por fezes de pessoas infectadas. Causa inflamação do fígado, icterícia e, em casos graves, insuficiência hepática.',
                solution: 'Vacinar crianças a partir de 15 meses (disponível no SUS), lavar bem frutas e verduras com água tratada, manter a rede de esgoto separada da rede de água e higienizar as mãos antes de preparar alimentos.',
            },
            {
                icon: <FaBottleWater />,
                title: 'Intoxicação por metais pesados',
                problem: 'Água armazenada em caixas d\'água antigas ou transportada por tubulações de chumbo pode conter metais pesados. O consumo prolongado causa danos renais, neurológicos e ao desenvolvimento infantil.',
                solution: 'Trocar caixas d\'água antigas (vida útil média de 10 anos), deixar a água da torneira escorrer por 1–2 minutos antes de beber após longos períodos parada e cobrar a substituição de tubulações antigas na rede pública.',
            },
        ],
    },

    // ============================================================
    // ESGOTO — contaminação por esgoto não tratado
    // ============================================================
    esgoto: {
        title: 'Impactos na saúde',
        subtitle: 'O esgoto não tratado é o principal vetor de doenças infecciosas em áreas urbanas.',
        items: [
            {
                icon: <FaVirus />,
                title: 'Verminoses e parasitoses',
                problem: 'Ovos de vermes (Ascaris, ancilóstomo) e cistos de protozoários (Giardia, Cryptosporidium) presentes no esgoto contaminam solo, água e alimentos. Causam diarreia crônica, anemia e desnutrição infantil.',
                solution: 'Lavar as mãos após usar o banheiro e antes de comer, não consumir hortaliças cruas de origem desconhecida, cobrar a ampliação da rede coletora nos bairros sem cobertura e realizar vermifugação periódica em crianças conforme orientação médica.',
            },
            {
                icon: <FaBacteria />,
                title: 'Leptospirose',
                problem: 'Após enchentes, a urina de ratos contaminada pela bactéria Leptospira se mistura à água e ao esgoto. O contato com a pele (especialmente feridas) causa febre alta, dores musculares e, em casos graves, insuficiência renal e hemorragia.',
                solution: 'Evitar contato com água de enchente, usar botas e luvas ao limpar áreas alagadas, manter terrenos limpos para não atrair ratos, cobrir alimentos e procurar atendimento médico imediato ao surgir febre após contato com água de alagamento.',
            },
            {
                icon: <FaPersonDrowning />,
                title: 'Hepatite A e doenças de pele',
                problem: 'Além da hepatite A (transmitida por água contaminada por esgoto), o contato direto com esgoto causa dermatites, micoses e infecções de pele, especialmente em crianças que brincam em ruas alagadas.',
                solution: 'Vacinar contra hepatite A, evitar que crianças brincarem em água de alagamento, lavar bem as mãos e os pés após contato com água suspeita, tratar feridas imediatamente e cobrar a universalização do tratamento de esgoto.',
            },
        ],
    },

    // ============================================================
    // DRENAGEM — alagamentos, enchentes, água parada
    // ============================================================
    drenagem: {
        title: 'Impactos na saúde',
        subtitle: 'Alagamentos e água parada criam condições ideais para doenças de veiculação hídrica e vetores.',
        items: [
            {
                icon: <FaMosquito />,
                title: 'Dengue, Zika e Chikungunya',
                problem: 'Bueiros entupidos e terrenos alagados acumulam água parada, criadouro do mosquito Aedes aegypti. As arboviroses transmitidas por ele causam febre, dores intensas e, em casos graves, hemorragia e síndrome de Guillain-Barré.',
                solution: 'Eliminar água parada de pneus, vasos e calhas, cobrar a limpeza periódica de bueiros pela prefeitura, manter caixas d\'água tampadas e receber o agente de endemias em casa para vistoria.',
            },
            {
                icon: <FaHouseFloodWater />,
                title: 'Leptospirose pós-enchente',
                problem: 'Após alagamentos, a água contaminada por urina de ratos invade residências e ruas. Pessoas que retornam às casas sem proteção adequada ficam expostas à bactéria Leptospira.',
                solution: 'Usar botas e luvas ao limpar a casa após enchente, descartar alimentos e medicamentos que tiveram contato com a água, lavar paredes e pisos com água sanitária diluída e procurar atendimento médico ao surgir febre.',
            },
            {
                icon: <FaShieldVirus />,
                title: 'Infecções por contato com água contaminada',
                problem: 'A água de alagamento mistura esgoto, lixo e resíduos químicos. O contato prolongado causa dermatites, conjuntivite, infecções gastrointestinais e infecções de feridas.',
                solution: 'Evitar atravessar áreas alagadas a pé ou de bicicleta, lavar bem as mãos e os pés após qualquer contato com a água, manter a vacinação em dia (tétano, hepatite A) e cobrar obras de drenagem e limpeza de córregos.',
            },
        ],
    },

    // ============================================================
    // RESÍDUOS — lixo, descarte incorreto, reciclagem
    // ============================================================
    residuos: {
        title: 'Impactos na saúde',
        subtitle: 'O descarte incorreto de resíduos contamina solo, água e ar — e atrai vetores de doenças.',
        items: [
            {
                icon: <FaRecycle />,
                title: 'Contaminação por metais pesados',
                problem: 'Pilhas, baterias e lixo eletrônico descartados no lixo comum liberam chumbo, mercúrio e cádmio no solo e no lençol freático. O consumo prolongado de água contaminada causa danos neurológicos e renais.',
                solution: 'Entregar pilhas, baterias e eletrônicos em pontos de coleta (supermercados, ecopontos, lojas de eletrônicos), cobrar a instalação de mais ecopontos no município e nunca queimar ou enterrar esses resíduos.',
            },
            {
                icon: <FaBiohazard />,
                title: 'Doenças por vetores atraídos por lixo',
                problem: 'Lixo acumulado em terrenos baldios e ruas atrai ratos, baratas e moscas, que transmitem leptospirose, salmonelose e febre tifoide. Também serve de criadouro para o Aedes aegypti.',
                solution: 'Acondicionar o lixo em sacos fechados, colocar para coleta apenas nos dias e horários definidos, manter terrenos limpos e denunciar descarte irregular à prefeitura (ouvidoria 156).',
            },
            {
                icon: <FaHandHoldingDroplet />,
                title: 'Medicamentos e químicos no ambiente',
                problem: 'Medicamentos vencidos e produtos de limpeza jogados no vaso ou na pia contaminam rios, lençóis freáticos e a vida aquática. O consumo indireto pode causar resistência antimicrobiana e intoxicações.',
                solution: 'Entregar medicamentos vencidos em farmácias ou unidades de saúde que tenham ponto de coleta, nunca descartar químicos na pia ou no vaso e cobrar a ampliação de programas de logística reversa.',
            },
        ],
    },
}

export const TAB_ORDER = ['agua', 'esgoto', 'drenagem', 'residuos']