# Image Validator

Sistema de validação de imagens desenvolvido para controlar o envio de arquivos por colaboradores, identificar duplicidades e evitar registros repetidos.

## Sobre o projeto

O Image Validator tem como objetivo centralizar o envio de imagens realizadas por colaboradores, verificando se os arquivos já foram cadastrados ou se apresentam semelhanças visuais com imagens existentes.

O sistema busca garantir maior controle sobre os envios, mantendo o registro do colaborador responsável, da data e do horário de cada envio.

## Funcionalidades planejadas

- [ ] Envio de uma imagem por vez.
- [ ] Validação dos arquivos enviados.
- [ ] Identificação de arquivos exatamente iguais utilizando SHA-256.
- [ ] Identificação de imagens visualmente semelhantes utilizando pHash.
- [ ] Bloqueio de imagens exatamente duplicadas.
- [ ] Encaminhamento de imagens visualmente semelhantes para análise manual.
- [ ] Identificação do colaborador responsável pelo envio.
- [ ] Registro de data e horário.
- [ ] Histórico de imagens enviadas.

## Decisões técnicas

O projeto prevê a utilização de duas abordagens para identificação de duplicidades:

**SHA-256**

Utilizado para identificar arquivos exatamente iguais, independentemente do nome do arquivo.

**pHash (Perceptual Hash)**

Utilizado para identificar imagens visualmente semelhantes, incluindo versões redimensionadas, comprimidas ou convertidas para outros formatos.

## Tecnologias

*Em desenvolvimento.*

## Documentação

Os documentos de planejamento estão disponíveis na pasta `docs/`:

- [Requisitos do Sistema](docs/requirements.md)
- [Regras de Negócio](docs/business-rules.md)
- [Fluxo do Sistema](docs/system-flow.md)
- [Diário de Desenvolvimento](docs/development-log.md)

## Status do projeto

🚧 Em desenvolvimento.

## Objetivo

Desenvolver uma solução centralizada que ofereça maior controle, segurança e confiabilidade no processo de envio e validação de imagens.