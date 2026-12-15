# Formulário — Projeto Dança, Movimento e Qualidade de Vida

Google Apps Script que cria automaticamente, com um clique, o formulário de inscrição do **Projeto Dança, Movimento e Qualidade de Vida** no Google Forms.

Pensado para ser fácil de preencher, inclusive por idosos: linguagem acolhedora, sem exigir login do Google, data de nascimento por calendário e textos de ajuda em cada campo.

## Campos do formulário

1. Nome completo
2. Data de nascimento (calendário)
3. CPF (com validação de tamanho)
4. RG
5. Telefone / WhatsApp
6. Endereço
7. Problemas de saúde (múltipla escolha + “Outro”)

## Como usar

1. Abra [script.google.com](https://script.google.com) e crie um novo projeto.
2. Cole o conteúdo de `Código.gs`.
3. Execute a função `criarFormulario()` e autorize o acesso.
4. Os links para responder e editar o formulário aparecem no registro de execução (Logger).
