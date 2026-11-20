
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

## Problemas encontrados

- Nenhum registrado até o momento.

## Soluções implementadas

- Nenhuma registrada até o momento.

## Decisões técnicas

- Utilizar SHA-256 para identificar arquivos exatamente iguais.
- Utilizar hash perceptual (pHash) para identificar imagens visualmente semelhantes.
- O sistema permitirá o envio de uma imagem por vez.
- As imagens serão armazenadas de forma centralizada.
- O método de autenticação dos colaboradores será definido posteriormente.
- O limite de similaridade do pHash será definido durante os testes.

## Aprendizados

- Importância de levantar requisitos antes de iniciar o desenvolvimento.
- Importância de documentar as decisões do projeto.

## Melhorias futuras

- Aprimorar a identificação de imagens visualmente semelhantes.
- Desenvolver histórico de envios dos colaboradores.
- Implementar autenticação dos colaboradores.
- Definir níveis de acesso para administradores e colaboradores.
