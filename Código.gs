function criarFormulario() {
  var TITULO = 'Projeto Dança, Movimento e Qualidade de Vida';

  // Cria o formulário
  var form = FormApp.create(TITULO);

  form.setDescription(
    'Olá! Seja bem-vindo(a).\n\n' +
    'Este formulário é para a sua inscrição no projeto. Preencha as informações ' +
    'abaixo com calma, não tem pressa nenhuma.\n\n' +
    'Se tiver qualquer dificuldade, peça ajuda a um familiar, cuidador ou responsável ' +
    'para preencher junto com você — sem problema nenhum.'
  );

  // Deixa o acesso o mais simples possível: qualquer pessoa com o link consegue
  // responder, sem precisar fazer login em conta do Google.
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setShowLinkToRespondAgain(false);
  form.setConfirmationMessage(
    'Inscrição enviada com sucesso! 🎉\n\nMuito obrigado por participar. Em breve entraremos em contato.'
  );

  // 1) Nome completo
  form.addTextItem()
    .setTitle('Nome completo')
    .setHelpText('Escreva seu nome, como está no documento.')
    .setRequired(true);

  // 2) Data de nascimento — calendário em vez de digitar, evita erro de formato
  form.addDateItem()
    .setTitle('Data de nascimento')
    .setHelpText('Clique ou toque no campo e escolha a data no calendário.')
    .setIncludesYear(true)
    .setRequired(true);

  // 3) CPF
  var validacaoCPF = FormApp.createTextValidation()
    .setHelpText('Digite os números do CPF (pode ser com ou sem pontos e traço).')
    .requireTextLengthGreaterThanOrEqualTo(11)
    .build();

  form.addTextItem()
    .setTitle('CPF')
    .setHelpText('Exemplo: 123.456.789-00')
    .setValidation(validacaoCPF)
    .setRequired(true);

  // 4) RG
  form.addTextItem()
    .setTitle('RG')
    .setHelpText('Digite o número do RG. Se não souber, peça ajuda a um familiar.')
    .setRequired(true);

  // 5) Telefone / WhatsApp
  form.addTextItem()
    .setTitle('Telefone / WhatsApp')
    .setHelpText('Exemplo: (11) 98765-4321. É por esse número que vamos entrar em contato.')
    .setRequired(true);

  // 6) Endereço
  form.addParagraphTextItem()
    .setTitle('Endereço')
    .setHelpText('Rua, número, bairro e cidade. Se não souber o CEP, não tem problema.')
    .setRequired(true);

  // 7) Problemas de saúde — múltipla escolha (caixinhas) + "Outro"
  form.addCheckboxItem()
    .setTitle('Possui algum problema de saúde?')
    .setHelpText('Marque todas as opções que se aplicam. Se não tiver nenhum, marque "Nenhum".')
    .setChoiceValues([
      'Nenhum',
      'Pressão alta (hipertensão)',
      'Diabetes',
      'Problema no coração',
      'Problema nas articulações / artrose',
      'Problema na coluna',
      'Asma / problema respiratório',
      'Outro'
    ])
    .showOtherOption(true)
    .setRequired(true);

  Logger.log('Formulário criado: ' + TITULO);
  Logger.log('Link para responder: ' + form.getPublishedUrl());
  Logger.log('Link para editar: ' + form.getEditUrl());
}
