import type { Editorial } from './types'

export default {
  safetyWarning: 'Veja o vídeo só com o veículo parado.',
  partner: {
    label: 'Espaço parceiro',
    name: 'Empresa de aluguer',
    info: 'Assistência e serviços para o seu aluguer.',
    cta: 'Ver',
    pageBody: 'Aqui a sua empresa de aluguer pode apresentar contactos, assistência em viagem, serviços adicionais e ofertas para quem conduz este veículo.',
  },
  videos: {
    'doors-and-trunk': { listTitle: 'Portas e bagageira', title: 'Portas e bagageira' },
    'seat-mirrors-steering': { listTitle: 'Banco, espelhos e volante', title: 'Banco, espelhos e volante' },
    'system-language': { listTitle: 'Definir o idioma do sistema', title: 'Mudar o idioma' },
    'smartphone': { listTitle: 'Ligar o telemóvel', title: 'Ligação do smartphone' },
    'navigation': { listTitle: 'Usar o GPS', title: 'Navegação' },
    'driver-assistance': { listTitle: 'Assistência à condução', title: 'Assistentes de condução' },
    'climate': { listTitle: 'Ar condicionado', title: 'Ar condicionado' },
    'fuel-door': { listTitle: 'Abrir a tampa do combustível', title: 'Abrir a tampa do combustível' },
  },
  sheets: {
    tolls: {
      listTitle: 'Portagens em Itália',
      title: 'Portagens',
      summary: 'Guia rápido para usar as portagens em Itália sem erros.',
      blocks: [
        { title: 'Como funciona', body: 'Normalmente retira um bilhete à entrada, guarda-o e paga à saída. Em alguns troços paga uma tarifa fixa na portagem, sem bilhete.' },
        { title: 'Escolha a via certa', body: '- **Amarelo: Telepass** — só com dispositivo ativo.\n- **Azul: Cartões**\n- **Branco: Dinheiro**\nVerifique sempre os sinais: algumas vias podem ser mistas.' },
        { title: 'Problemas na portagem?', body: 'Se escolher a via errada ou o pagamento falhar, não faça marcha-atrás e não saia do carro. Carregue no botão de assistência e siga as indicações.' },
        { title: 'Convém saber', body: 'Em alguns troços a portagem pode ser **Free Flow**, sem cabine tradicional. Verifique sempre as indicações no local e os serviços incluídos no aluguer.' },
      ],
      note: { label: 'Lembre-se', strong: 'Importante: não faça marcha-atrás na portagem.', text: 'Se tiver dúvidas ou problemas, peça assistência no local.' },
    },
    parking: {
      listTitle: 'Estacionamento em Itália',
      title: 'Estacionamento em Itália',
      summary: 'Guia rápido para saber onde estacionar e como pagar.',
      blocks: [
        { title: 'Perceber as linhas', body: '- **Azuis:** em geral, pagas.\n- **Brancas:** em geral gratuitas, salvo indicação em contrário.\n- **Amarelas:** lugares reservados.' },
        { title: 'Como pagar?', body: 'Pode pagar no parquímetro ou através das apps indicadas no local.\nSe lhe for pedido, introduza a matrícula e verifique se tem de deixar o talão visível.' },
        { title: 'Verifique horários e regras', body: 'Leia sempre os sinais: tarifas, dias, horários e duração máxima podem mudar de uma zona para outra.' },
        { title: 'Onde não estacionar', body: 'Não estacione em áreas reservadas, em frente a garagens, nos passeios ou onde exista proibição de estacionar ou parar.' },
      ],
      note: { label: 'Lembre-se', strong: 'Importante: verifique sempre a sinalização antes de deixar o carro.', text: 'Em caso de dúvida, siga sempre as indicações no local.' },
    },
    refuelling: {
      listTitle: 'Abastecer em Itália',
      title: 'Abastecer em Itália',
      summary: 'Guia rápido para abastecer sem erros.',
      blocks: [
        { title: 'Escolha o combustível certo', body: 'Verifique sempre a indicação na tampa do depósito ou no contrato de aluguer. Use só o combustível correto: Benzina (gasolina) ou Diesel (gasóleo).' },
        { title: 'Self-service ou atendido', body: '**Self-service:** abastece por si.\n**Servito:** um funcionário abastece o carro. O preço pode ser diferente.' },
        { title: 'Como pagar', body: 'Pode pagar com cartão ou em dinheiro, conforme as opções disponíveis.\nNo self-service, siga sempre as instruções do terminal.' },
        { title: 'Antes de arrancar', body: 'Confirme que fechou bem a tampa e guarde o recibo, sobretudo se o aluguer o exigir.' },
      ],
      note: { label: 'Lembre-se', strong: 'Combustível errado?', text: 'Não ligue o motor. Contacte de imediato a empresa de aluguer.' },
    },
    ztl: {
      listTitle: 'Zonas ZTL em Itália',
      title: 'Zonas ZTL em Itália',
      summary: 'Guia rápido para evitar acessos não autorizados.',
      blocks: [
        { title: 'O que é uma ZTL?', body: 'A ZTL (zona a traffico limitato) é uma zona de trânsito condicionado, muitas vezes nos centros históricos. O acesso é permitido só a veículos autorizados nos horários indicados.' },
        { title: 'Como a reconhecer?', body: 'Verifique sempre o sinal à entrada: indica ZTL, dias e horários de ativação.\nOs acessos são muitas vezes controlados por câmaras.' },
        { title: 'Se precisa de chegar ao centro', body: 'Se não tem autorização, não entre. Estacione fora da ZTL e siga a pé ou de transportes. Se tem hotel na zona, informe-se antes sobre o acesso.' },
        { title: 'Se entrar sem autorização', body: 'A matrícula é registada automaticamente e pode receber uma multa. Em caso de dúvida, não entre.' },
      ],
      note: { label: 'Lembre-se', strong: 'Importante: não entre na ZTL se não tiver a certeza de que está autorizado.', text: 'As regras mudam de cidade para cidade. Siga sempre os sinais.' },
    },
  },
} satisfies Editorial
