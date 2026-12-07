// Cada pilar tem:
//   - title/subtitle: cabeçalho da seção
//   - environmental: impactos no meio ambiente (2 itens)
//   - health: impactos gerais na saúde (2 itens — resumo, sem "como resolver")
import {
    // água
    FaWater, FaFish, FaDroplet, FaVirus, FaPersonDrowning,
    // esgoto
    FaWaterLadder, FaFishFins, FaBacteria, FaLungsVirus,
    // drenagem
    FaHouseFloodWater, FaCloudShowersHeavy, FaMosquito, FaShieldVirus,
    // resíduos
    FaTrashCan, FaBiohazard, FaRecycle, FaHandHoldingDroplet,
} from 'react-icons/fa6'

export const IMPACTS_BY_TAB = {
    // ============================================================
    // ÁGUA — contaminação da água potável e dos rios
    // ============================================================
    agua: {
        title: 'Impactos do saneamento inadequado',
        subtitle: 'Quando a água que chega às torneiras não é tratada ou é contaminada, o ambiente e a saúde pagam o preço.',
        environmental: [
            {
                icon: <FaWater />,
                title: 'Contaminação de rios e represas',
                text: 'O esgoto não tratado despejado em rios como o Lagoa e o Juqueriquerê reduz o oxigênio dissolvido na água, mata peixes e micro-organismos e compromete o abastecimento das comunidades ribeirinhas. A recuperação de um rio contaminado leva décadas.',
            },
            {
                icon: <FaFish />,
                title: 'Perda da vida aquática',
                text: 'Metais pesados, agrotóxicos e resíduos industriais que chegam aos rios se acumulam nos peixes e em outros organismos aquáticos. Isso afeta toda a cadeia alimentar — e chega ao prato de quem consome pescado da região.',
            },
        ],
        health: [
            {
                icon: <FaVirus />,
                title: 'Diarreia e hepatite A',
                text: 'Água contaminada transmite bactérias e vírus que causam diarreia aguda e hepatite A. Crianças pequenas são as mais afetadas, com risco de desidratação grave e comprometimento do desenvolvimento.',
            },
            {
                icon: <FaPersonDrowning />,
                title: 'Doenças por metais pesados',
                text: 'O consumo prolongado de água com chumbo, mercúrio ou cádmio (de caixas d\'água antigas e tubulações velhas) causa danos neurológicos, renais e ao desenvolvimento infantil.',
            },
        ],
    },

    // ============================================================
    // ESGOTO — poluição por esgoto não tratado
    // ============================================================
    esgoto: {
        title: 'Impactos do saneamento inadequado',
        subtitle: 'O esgoto não tratado é o principal vetor de contaminação de rios, praias e lençóis freáticos em Caraguatatuba.',
        environmental: [
            {
                icon: <FaWaterLadder />,
                title: 'Poluição dos rios Lagoa e Juqueriquerê',
                text: 'Apenas 78,6% da população tem coleta de esgoto. O restante vai para fossas rudimentares ou direto nos rios. O resultado é água sem oxigênio, mau odor, mortandade de peixes e contaminação das praias.',
            },
            {
                icon: <FaFishFins />,
                title: 'Contaminação das praias e vida marinha',
                text: 'Bactérias e vírus do esgoto chegam ao mar pelas galerias pluviais. Isso afeta a balneabilidade das praias, mata corais e moluscos e contamina frutos do mar consumidos pela população e pelos turistas.',
            },
        ],
        health: [
            {
                icon: <FaBacteria />,
                title: 'Leptospirose',
                text: 'Após enchentes, a urina de ratos contaminada pela bactéria Leptospira se mistura à água e ao esgoto. O contato com a pele causa febre alta, dores musculares e, em casos graves, insuficiência renal.',
            },
            {
                icon: <FaLungsVirus />,
                title: 'Verminoses e hepatite A',
                text: 'Ovos de vermes e cistos de protozoários presentes no esgoto contaminam solo, água e alimentos. Causam diarreia crônica, anemia e desnutrição infantil. O vírus da hepatite A também circula pela mesma via.',
            },
        ],
    },

    // ============================================================
    // DRENAGEM — alagamentos e água parada
    // ============================================================
    drenagem: {
        title: 'Impactos do saneamento inadequado',
        subtitle: 'Alagamentos e água parada criam condições ideais para doenças de veiculação hídrica e proliferação de vetores.',
        environmental: [
            {
                icon: <FaHouseFloodWater />,
                title: 'Alagamentos recorrentes',
                text: 'Bueiros entupidos por lixo, calçadas impermeabilizadas e construções em margens de rios agravam os alagamentos. Em dias de chuva forte, a água invade casas, comércios e vias públicas, causando prejuízos materiais e riscos à saúde.',
            },
            {
                icon: <FaCloudShowersHeavy />,
                title: 'Assoreamento de córregos',
                text: 'O lixo e o entulho arrastados pela chuva se acumulam no fundo de córregos e rios, reduzindo a capacidade de escoamento. Isso torna cada chuva mais destrutiva do que a anterior e agrava enchentes em toda a bacia.',
            },
        ],
        health: [
            {
                icon: <FaMosquito />,
                title: 'Dengue, Zika e Chikungunya',
                text: 'Bueiros entupidos e terrenos alagados acumulam água parada, criadouro do mosquito Aedes aegypti. As arboviroses causam febre, dores intensas e, em casos graves, hemorragia e síndrome de Guillain-Barré.',
            },
            {
                icon: <FaShieldVirus />,
                title: 'Leptospirose e infecções de pele',
                text: 'A água de alagamento mistura esgoto, lixo e resíduos químicos. O contato prolongado causa leptospirose, dermatites, conjuntivite e infecções gastrointestinais — especialmente em quem retorna às casas sem proteção.',
            },
        ],
    },

    // ============================================================
    // RESÍDUOS — lixo, descarte incorreto, contaminação do solo
    // ============================================================
    residuos: {
        title: 'Impactos do saneamento inadequado',
        subtitle: 'O descarte incorreto de resíduos contamina solo, água e ar — e atrai vetores de doenças.',
        environmental: [
            {
                icon: <FaTrashCan />,
                title: 'Contaminação do solo e do lençol freático',
                text: 'Pilhas, baterias, lixo eletrônico e produtos químicos descartados no lixo comum liberam metais pesados no solo. A chuva leva esses contaminantes para o lençol freático, comprometendo poços e nascentes.',
            },
            {
                icon: <FaBiohazard />,
                title: 'Poluição de rios e do mar',
                text: 'Lixo jogado em terrenos baldios e ruas é arrastado pela chuva até bueiros, córregos e, por fim, o mar. Plásticos e microplásticos são ingeridos por peixes e tartarugas, causando morte e contaminação da cadeia alimentar.',
            },
        ],
        health: [
            {
                icon: <FaRecycle />,
                title: 'Intoxicação por metais pesados',
                text: 'O consumo prolongado de água e alimentos contaminados por chumbo, mercúrio e cádmio (de pilhas e eletrônicos) causa danos neurológicos, renais e ao desenvolvimento infantil.',
            },
            {
                icon: <FaHandHoldingDroplet />,
                title: 'Doenças transmitidas por vetores',
                text: 'Lixo acumulado atrai ratos, baratas e moscas, que transmitem leptospirose, salmonelose e febre tifoide. Também serve de criadouro para o Aedes aegypti, transmissor de dengue, Zika e Chikungunya.',
            },
        ],
    },
}