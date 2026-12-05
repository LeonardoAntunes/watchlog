async function testarChampionsAPI() {
    try {
        const resposta = await fetch(
            "https://championsbattledata.com/api/pokemon/garchomp?format=Doubles"
        );

        if (!resposta.ok)
            throw new Error(`Erro HTTP: ${resposta.status}`);

        const dados = await resposta.json();

        console.log("Dados recebidos:", dados);
        console.log("Resumo competitivo:", dados.battleSummary);

console.log("Dados principais:", dados.battleSummary.top);
console.log("Valores:", dados.battleSummary.values);

console.log("Primeiro registro:", dados.battleSummary.rows[0]);

console.log("Tipos do Pokémon:", dados.summary.types);
console.log(
    "Categorias e estatísticas:",
    dados.battleSummary.rows.map(item => ({
        categoria: item.category,
        nome: item.name,
        porcentagem: item.percentage,
        posição: item.rank
    }))
);
console.log(
    "Distribuições de atributos:",
    dados.battleSummary.values.stat_points
);

console.log(
    "Primeira distribuição:",
    dados.battleSummary.top.stat_points
);

console.log(
    "Registros de distribuição:",
    dados.battleSummary.rows.filter(
        item => item.category === "stat_points"
    )
);

console.log("Estrutura geral:", dados.summary);

    } catch (erro) {
        console.error("Falha ao consultar a API:", erro);
    }
}

testarChampionsAPI();