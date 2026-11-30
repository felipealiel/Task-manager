
function formatarData(data) {
    if (!data) {
        return "Sem prazo definido";
    }

    const valor = String(data).substring(0, 10);
    const partes = valor.split("-");

    if (partes.length !== 3) {
        return "Data inválida";
    }

    const [ano, mes, dia] = partes;

    if (
        !/^\d{4}$/.test(ano) ||
        !/^\d{2}$/.test(mes) ||
        !/^\d{2}$/.test(dia)
    ) {
        return "Data inválida";
    }

    const dataVerificada = new Date(
        Number(ano),
        Number(mes) - 1,
        Number(dia)
    );

    if (
        dataVerificada.getFullYear() !== Number(ano) ||
        dataVerificada.getMonth() !== Number(mes) - 1 ||
        dataVerificada.getDate() !== Number(dia)
    ) {
        return "Data inválida";
    }

    return `${dia}/${mes}/${ano}`;
}

function prazoVencido(data) {
    if (!data) {
        return false;
    }

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const [ano, mes, dia] = String(data)
        .substring(0, 10)
        .split("-")
        .map(Number);

    const prazo = new Date(ano, mes - 1, dia);

    return prazo < hoje;
}

function prazoHoje(data) {
    if (!data) {
        return false;
    }

    const hoje = new Date();

    const dataHoje =
        `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}`;

    return String(data).substring(0, 10) === dataHoje;
}

module.exports = {
    formatarData,
    prazoVencido,
    prazoHoje
};
