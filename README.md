# Missao Cidada

Prototipo frontend mobile-first em React para o desafio:

> Como podemos ampliar o acesso das mulheres as competencias digitais necessarias para utilizar servicos publicos, oportunidades educacionais e ferramentas tecnologicas?

## O que o prototipo mostra

- experiencia mais simples e interativa
- progressao por missoes curtas
- mapa visual da jornada
- simulacao de escolha com feedback imediato
- ajuda contextual com a `Lia`
- perfil com progresso e certificado

## Como rodar

```bash
npm install
npm run dev
```

O Vite agora ja sobe liberado para a rede local em `0.0.0.0:4173`.

Depois abra no navegador:

- no seu computador: `http://localhost:4173`
- em qualquer celular ou notebook na mesma rede: `http://SEU-IP-LOCAL:4173`

Para descobrir o IP local no Linux:

```bash
hostname -I
```

Normalmente sera algo como `192.168.0.25`. Nesse caso, o link para compartilhar vira `http://192.168.0.25:4173`.

## Quando nao abre em outro dispositivo

Se a aplicacao abre no proprio computador mas nao abre no celular/notebook da mesma rede, confira:

- se o comando foi iniciado com `npm run dev` ou `npm run preview`
- se a porta `4173` realmente esta em escuta: `ss -ltnp | grep 4173`
- se o IP usado e o IP atual do Wi-Fi: `hostname -I`
- se os dispositivos estao na mesma rede e no mesmo intervalo de IP
- se a rede nao tem isolamento entre clientes, comum em rede visitante, hotspot e alguns roteadores corporativos

No Fedora, voce pode validar o firewall com:

```bash
firewall-cmd --query-port=4173/tcp
```

Se retornar `yes` e a app continuar inacessivel em outro dispositivo, o problema tende a estar na propria rede e nao no Vite.

## Estrutura principal

- `src/App.jsx`
- `src/main.jsx`
- `src/styles.css`
- `docs/`

## Roteiro de demo

1. Mostrar a tela `Hoje` e a missao atual.
2. Abrir `Jornada` para evidenciar o caminho visual das missoes.
3. Voltar para `Hoje` e concluir uma licao.
4. Abrir a `Lia` para mostrar a ajuda contextual.
5. Fechar no `Perfil` com XP e certificado.
