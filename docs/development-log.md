
# Diário de Desenvolvimento

Este documento registra a evolução do projeto,
as decisões tomadas e os aprendizados durante
o desenvolvimento do sistema.

## Histórico de atividades

| Data | Atividade | Resultado |
|---|---|---|
| 14/11/2026 | Definição do problema | Objetivo estabelecido |
| 15/11/2026 | Início da documentação | Documentos criados |
| 15/11/2026 | Levantamento de requisitos | Em andamento |
| 20/11/2026 | Definição dos critérios de duplicidade | SHA-256 e pHash definidos |
| 20/11/2026 | Definição do envio de imagens | Uma imagem por vez |
| 20/11/2026 | Definição do armazenamento | Modelo centralizado |
| 16/12/2026 | Configuração da hospedagem na Vercel	Projeto | publicado e acessível |
| 24/12/2026 | Implementação do botão cancelar | Funcionalidade de cancelamento da seleção de imagem implementada |
| 25/12/2026 | Atualização da documentação do sistema | Atualização da documentaçao botão cancelar do sistema |

## Problemas encontrados

- Erro 404 ao acessar o projeto após a publicação na Vercel.
  A plataforma não estava localizando o arquivo index.html,
  pois ele estava dentro da pasta front-end.

## Soluções implementadas

- Correção da configuração de publicação na Vercel,
  definindo a pasta front-end como Root Directory.
- Realização de um novo deployment utilizando as
  configurações atualizadas.
- Publicação realizada com sucesso, solucionando o erro 404.

## Decisões técnicas

- Utilizar SHA-256 para identificar arquivos exatamente iguais.
- Utilizar hash perceptual (pHash) para identificar imagens visualmente semelhantes.
- O sistema permitirá o envio de uma imagem por vez.
- O sistema permitirá o cancelamento de imagem.
- As imagens serão armazenadas de forma centralizada.
- O método de autenticação dos colaboradores será definido posteriormente.
- O limite de similaridade do pHash será definido durante os testes.
- Utilizar a Vercel como plataforma de hospedagem e publicação do projeto.

## Aprendizados

- Importância de levantar requisitos antes de iniciar o desenvolvimento.
- Importância de documentar as decisões do projeto.

## Melhorias futuras

- Aprimorar a identificação de imagens visualmente semelhantes.
- Desenvolver histórico de envios dos colaboradores.
- Implementar autenticação dos colaboradores.
- Definir níveis de acesso para administradores e colaboradores.
