export default function handler(request, response) {
  const dataAtual = new Date().toLocaleString('pt-BR', {
    timeZone: 'America/Sao_Paulo'
  });

  const { nome = 'Turma' } = request.query;

  return response.status(200).json({
    mensagem: `Olá, ${nome}! Esta é uma função Serverless rodando na Vercel.`,
    horarioDaRequisicao: dataAtual,
    tecnologia: 'Node.js'
  });
}