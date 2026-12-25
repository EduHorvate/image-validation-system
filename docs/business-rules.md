
# Regras de Negócio

## 1. Validação de Imagens

- Uma imagem não pode ser cadastrada duas vezes.
- Alterar o nome do arquivo não deve permitir duplicidade.
- O sistema deve verificar a imagem antes de armazená-la.
- O sistema deverá permitir o envio de apenas uma imagem por vez.
- O sistema deverá permitir o cancelamento de imagem.
- O sistema deverá identificar arquivos exatamente iguais utilizando SHA-256.
- O sistema deverá identificar imagens visualmente semelhantes utilizando hash perceptual (pHash).
 - A identificação deverá considerar imagens com alterações de resolução, compressão ou formato.

## 2. Identificação dos Envios

- Cada envio deve estar associado a um colaborador.
- O sistema deve registrar a data e o horário do envio.
- O sistema deverá informar quando a duplicidade for exata ou visual.
- O sistema deverá apresentar informações do envio original, incluindo o colaborador responsável e a data e o horário do envio.

## 3. Tratamento de Duplicidade

- Quando uma imagem exatamente igual for identificada por SHA-256, o sistema deve impedir seu cadastro.
- Quando uma imagem visualmente semelhante for identificada por pHash, o sistema deve encaminhá-la para análise.
- Imagens encaminhadas para análise não poderão ser cadastradas imediatamente.
- O sistema deve informar ao colaborador que foi encontrada uma imagem visualmente semelhante.
- O sistema deve apresentar informações do envio original, incluindo o colaborador responsável e a data e o horário do envio.

