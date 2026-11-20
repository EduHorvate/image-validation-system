# Fluxo do Sistema

## 1. Envio e validação de imagens

O fluxo abaixo representa o processo de envio
e validação de imagens realizado pelos colaboradores.

```mermaid
flowchart TD
    A[Colaborador acessa o sistema] --> B[Seleciona uma imagem]
    B --> C[Sistema recebe a imagem]
    C --> D[Valida o arquivo]
    D --> E{Arquivo válido?}
    E -->|Não| F[Informa erro]
    E -->|Sim| G[Verifica duplicidade]
    G --> H{Imagem já cadastrada?}
    H -->|Sim| I[Bloqueia o envio]
    H -->|Não| J[Registra o envio]
    J --> K[Armazena a imagem]
    K --> L[Confirma o envio]
```
