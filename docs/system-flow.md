# Fluxo do Sistema — Sistema de Validação de Imagens

## 1. Objetivo

Este documento descreve o fluxo operacional do Sistema de Validação de Imagens, responsável por identificar imagens duplicadas e visualmente semelhantes antes de permitir que sejam cadastradas.

O objetivo do sistema é impedir que colaboradores enviem a mesma imagem mais de uma vez, incluindo versões modificadas de imagens já enviadas anteriormente.

## 2. Fluxograma do Sistema

```mermaid
flowchart TD
   A[Colaborador acessa o sistema] --> B[Seleciona uma imagem]
    B --> C[Exibe a pré-visualização]
    C --> D[Disponibiliza os botões Enviar e Cancelar]
    D --> E{O arquivo é válido?}

    E -->|Não| F[Exibe uma mensagem de erro]
    E -->|Sim| G[Calcula o hash SHA-256]

    G --> H{A imagem já existe?}

    H -->|Sim| I[Bloqueia o envio]
    I --> J[Exibe os dados do envio original]

    H -->|Não| K[Calcula o hash perceptual pHash]
    K --> L[Compara com as imagens cadastradas]

    L --> M{Existe uma imagem visualmente semelhante?}

    M -->|Sim| N[Encaminha a imagem para análise manual]
    N --> O[Informa ao colaborador que a imagem está em análise]

    M -->|Não| P[Registra colaborador, data e hora]
    P --> Q[Armazena a imagem]
    Q --> R[Confirma o envio realizado com sucesso]
```

## 3. Descrição do Processo

### Etapa 1 — Envio da Imagem

O colaborador acessa o sistema e seleciona uma imagem para enviar.

Após a seleção, o sistema apresenta uma pré-visualização da imagem e disponibiliza dois botões:

Enviar: inicia o processo de validação do arquivo.

Cancelar: limpa a imagem selecionada e remove a pré-visualização, permitindo que o colaborador escolha outra imagem.

### Etapa 2 — Validação do Arquivo

O sistema verifica se o arquivo selecionado atende aos requisitos estabelecidos.

Caso o arquivo seja inválido, o sistema exibe uma mensagem de erro e interrompe o processo.

### Etapa 3 — Identificação de Imagens Duplicadas (SHA-256)

O sistema calcula o hash SHA-256 da imagem enviada e compara o resultado com os hashes das imagens já cadastradas.

- Se encontrar um hash correspondente, o envio será bloqueado.
- O sistema exibirá as informações sobre o envio original.
- Caso não encontre correspondência, o processo continuará.

### Etapa 4 — Identificação de Similaridade Visual (pHash)

O sistema calcula o hash perceptual (pHash) e compara o resultado com as imagens já cadastradas.

Esse processo permite identificar imagens visualmente semelhantes, incluindo versões redimensionadas, comprimidas ou convertidas para outros formatos.

- Se encontrar uma imagem semelhante, o envio será encaminhado para análise manual.
- Caso não encontre imagens semelhantes, o envio poderá prosseguir.

### Etapa 5 — Registro do Envio

O sistema registra as seguintes informações:

- Colaborador responsável pelo envio.
- Data do envio.
- Horário do envio.

### Etapa 6 — Armazenamento da Imagem

Após passar pelas etapas de validação, a imagem será armazenada no sistema.

O colaborador receberá uma mensagem de confirmação informando que o envio foi realizado com sucesso.
