# Fluxo do Sistema

## 1. Envio e validação de imagens

O fluxo abaixo representa o processo de envio e validação de imagens realizado pelos colaboradores.

```mermaid
flowchart TD
    A[Colaborador acessa o sistema] --> B[Seleciona uma imagem]
    B --> C[Sistema recebe a imagem]
    C --> D[Valida o arquivo]
    D --> E{Arquivo válido?}

    E -->|Não| F[Informa erro ao colaborador]
    E -->|Sim| G[Calcula hash SHA-256]

    G --> H{Arquivo já existe?}
    H -->|Sim| I[Bloqueia o envio e apresenta registro original]
    H -->|Não| J[Calcula hash perceptual pHash]

    J --> K[Compara com imagens cadastradas]
    K --> L{Imagem visualmente duplicada?}

    L -->|Sim| M[Bloqueia o envio e apresenta registro original]
    L -->|Não| N[Registra colaborador, data e horário]

    N --> O[Armazena a imagem]
    O --> P[Confirma o envio]
```

