function atualizarPreventiva() {
    const cenario = document.getElementById("cenario").value;
    const container = document.getElementById("perguntas-dinamicas");

    if (cenario === "Entrega/delivery") {
    container.innerHTML = `
        <ul>
            <li><input type="checkbox"> <span>Limpar as rodinhas</span></li>
            <li><input type="checkbox"> <span>Limpar os sensores</span></li>
            <li><input type="checkbox"> <span>Limpar estrutura do robô + bandejas</span></li>
            <li><input type="checkbox"> <span>Verificar se existe atualização disponível</span></li>
            <p>Perguntar ao cliente sobre eventuais problemas, considerando:</p>
            <li><input type="checkbox"> <span>Ajustes/adição de pontos de paradas (se aplicável)</span></li>
            <li><input type="checkbox"> <span>Ajustes/adição de linhas de restrição (se aplicável)</span></li>
            <br>
            <li><input type="checkbox"> <span>Atualizar Pipefy com a data da manutenção feita e a data para próxima</span></li>
            <li><input type="checkbox"> <span>Fechar chamado no Milvus</span></li>
        </ul>

        <button onclick="baixarPDF('Preventiva')" style="
            background-color: #1976d2;
            color: white;
            border: none;
            padding: 10px 16px;
            font-size: 14px;
            border-radius: 6px;
            cursor: pointer;
            margin-top: 15px;
            transition: background-color 0.3s ease;
            ">
            📄 Baixar PDF
        </button>
    `;
    }

    if (cenario === "Limpeza") {
    container.innerHTML = `
        <ul>
        <li>
            <span>Tamanho do local</span>
            <input type="text" placeholder="Ex: 200 m²">
        </li>

        <li>
            <span>Tipo de chão</span>
            <select>
            <option>Porcelanato</option>
            <option>Madeira</option>
            <option>Concreto</option>
            <option>Outro</option>
            </select>
        </li>

        <li>
            <span>Permissão para conexão Wi-FI</span>
            <select>
                <option>Sim</option>
                <option>Não</option>
            </select>
        </li>

        <li>
            <span>Espaço livre para charging pile (mín 0.5m lateralmente e 1.5m frontalmente)</span>
            <select>
                <option>Sim</option>
                <option>Não</option>
            </select>
        </li>
        </ul>

        <button onclick="gerarPDFComercial('Análise Comercial')" 
        style=" background-color: #1976d2; color: white; border: none; padding: 10px 16px; 
        font-size: 14px; border-radius: 6px; cursor: pointer; margin-top: 15px; 
        transition: background-color 0.3s ease; "> 📄 Baixar PDF </button>
    `;
    }

    if (cenario === "Logistica") {
    container.innerHTML = `
        <ul>
        <li>
            <span>Tamanho do local</span>
            <input type="text" placeholder="Ex: 500 m²">
        </li>

        <li>
            <span>Tipo de carga</span>
            <select>
            <option>Leve</option>
            <option>Média</option>
            <option>Pesada</option>
            </select>
        </li>

        <li>
        <span>Permissão para conexão Wi-FI</span>
        <select>
            <option>Sim</option>
            <option>Não</option>
        </select>
        </li>

        <li>
        <span>Espaço livre para charging pile (mín 0.5m lateralmente e 1.5m frontalmente)</span>
        <select>
            <option>Sim</option>
            <option>Não</option>
        </select>
        </li>
        </ul>


        <button onclick="gerarPDFComercial('Análise Comercial')" 
        style=" background-color: #1976d2; color: white; border: none; padding: 10px 16px; 
        font-size: 14px; border-radius: 6px; cursor: pointer; margin-top: 15px; 
        transition: background-color 0.3s ease; "> 📄 Baixar PDF </button>
    `;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    atualizarPreventiva();
});