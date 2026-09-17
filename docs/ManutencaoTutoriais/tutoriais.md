<h1>Manutenções e Tutoriais</h1>

Este documento tem como objetivo auxiliar na manutenção dos robôs e trazer o passo a passo de alguns procedimentos.


**Sumário**

[TOC]


# Linha DinerBot (T8, T9, T10, T11)



# Linha CleanBot (C40 e C30)

## Como calibrar Camera Stereo para Proteção Anti-Queda

## Como trocar a valvula solenoide e instalar filtro

1. Drene a água do tanque retirando a peça verde na parte inferior traseira do robô

2. Deite-o de modo em que possa acessar a parte de baixo

3. Remova a tampa de água fixa por 2 parafusos M4:

   <img src="./robo-deitado.png" width="300">

4. Instale um filtro de água no canal mostrado na figura.  
   Cortando o cano, adicione o filtro e isole novamente.

   <img src="./filtro.png" width="400">

5. Troque a válvula solenoide por uma nova

6. Feche a tampa protetora

7. Encha o tanque do robô com água novamente e deixe-o parado por um tempo para observar se existe algum vazamento

# Modelo S100


# Geral

## Backup e Restore de Mapas

### Backup: Baixar o mapa do robô

- Dentro da plataforma da Keenon, acesse "Operation and Maintenance Platform" → "Remote Operation and Maintenance" → "Remote Deployment"

- Clique em "+Create"

<img src="./mapa-create.png" width="500">

- Selecione o robô que possui o mapa que deseja baixar e clique em Remote Mapping

<img src="./mapa-remote-mapping.png" width="500">

- Após conectar, acesse Map Management

- Vá em: Settings → Advanced Settings → Download Map

<img src="./mapa-download-map.png" width="500">

- Aguarde o download → Será gerado um arquivo .zip com o mapa

- Clique em Exit para sair

### Restore: Importar o mapa baixado

#### 1. Criar um mapa temporário

- Crie um novo mapa simples no robô (não precisa ser detalhado — ele será sobrescrito)

- Finalize o processo clicando em Complete Mapping (verifique na plataforma da Keenon se este novo mapa foi enviado corretamente. Caso não tenha sido, verifique no app principal se o Data Center e o W-Fi estão conectados e tente novamente)

#### 2. Sobrescrever o mapa temporário pelo mapa baixado

- Dentro da plataforma da Keenon, acesse novamente "Operation and Maintenance Platform" → "Remote Operation and Maintenance" → "Remote Deployment"

- Clique em "+Create"

<img src="./mapa-create.png" width="500">

- Selecione o robô que vai receber o mapa e clique em Remote Mapping

<img src="./mapa-remote-mapping.png" width="500">

- Após conectar, acesse Map Management

- Vá em: Settings → Advanced Settings → Import from Local

<img src="./mapa-import-from-local.png" width="500">

- Selecione o arquivo .zip do mapa baixado → o atual será sobrescrito.

- Clique em Map Upload e aguarde até o mapa ser enviado para nuvem

<img src="./mapa-map-upload.png" width="500">

- Clique em Exit para sair

#### 3. Ajustes finais

O mapa será importado com os pontos e restrições, mas **não** inclui:

- Configurações gerais do app

- Organização das abas

- Rotas de louça personalizadas

- Áudio em Português (BR)

Portanto, ajuste de acordo com o que foi configurado anteriormente.

## Rever gravação da movimentação do robô para debug

Operation and maintenance platform -> Device Management -> Playback

