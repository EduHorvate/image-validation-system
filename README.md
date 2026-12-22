# Image Validator

Sistema de validação de imagens desenvolvido para controlar o envio de arquivos por colaboradores, identificar duplicidades e evitar registros repetidos.

## Prévia do projeto

![Image Validator - Interface](assets/project-preview.png)

## Sobre o projeto

O Image Validator tem como objetivo centralizar o envio de imagens realizadas por colaboradores, verificando se os arquivos já foram cadastrados ou se apresentam semelhanças visuais com imagens existentes.

O sistema busca garantir maior controle sobre os envios, mantendo o registro do colaborador responsável, da data e do horário de cada envio.

## Demonstração

O projeto está hospedado na Vercel e pode ser
acessado pelo link abaixo:

🔗 https://image-validation-system.vercel.app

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

## Hospedagem e Deploy

O projeto está hospedado na plataforma **Vercel**, responsável pela publicação e disponibilização da aplicação na internet.

- **Plataforma:** Vercel
- **Diretório de publicação:** `front-end`
- **Status:** Publicado e acessível

## Documentação

Os documentos de planejamento estão disponíveis na pasta `docs/`:

- [Requisitos do Sistema](docs/requirements.md)
- [Regras de Negócio](docs/business-rules.md)
- [Fluxo do Sistema](docs/system-flow.md)
- [Diário de Desenvolvimento](docs/development-log.md)

## Status do projeto

## Status do projeto

### 1. Planejamento
- [x] Definição dos requisitos.
- [x] Definição das regras de negócio.
- [x] Definição do fluxo do sistema.
- [x] Documentação inicial.

### 2. Interface
- [x] Estrutura inicial em HTML.
- [x] Estilização com CSS.
- [ ] Interações com JavaScript.
- [ ] Implementação do Drag and Drop.

### 3. Lógica do sistema
- [ ] Validação dos arquivos.
- [ ] Identificação de duplicidade com SHA-256.
- [ ] Identificação de similaridade com pHash.
- [ ] Encaminhamento para análise manual.

### 4. Backend e armazenamento
- [ ] Definição e implementação do backend.
- [ ] Armazenamento das imagens.
- [ ] Registro dos colaboradores.
- [ ] Histórico de envios.

## Objetivo

Desenvolver uma solução centralizada que ofereça maior controle, segurança e confiabilidade no processo de envio e validação de imagens.