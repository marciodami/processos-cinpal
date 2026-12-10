# Processos Cinpal — pacote para servidor próprio (nginx)

Site estático: sem build, sem backend, sem banco e sem nenhuma dependência do Cloudflare.
O conteúdo deste zip **é** o site publicado. Basta servir a pasta com qualquer servidor web.

## Como publicar na VM

```bash
# na sua máquina
scp processos-cinpal.zip usuario@vm:/tmp/
# na VM
sudo mkdir -p /var/www && cd /var/www
sudo rm -rf processos-cinpal.old && [ -d processos-cinpal ] && sudo mv processos-cinpal processos-cinpal.old
sudo unzip -q /tmp/processos-cinpal.zip -d /var/www/
sudo cp /var/www/processos-cinpal/nginx/processos-cinpal-comum.conf /etc/nginx/snippets/
# use a Opção A (subdomínio) ou B (subcaminho /processos/) de nginx/processos-cinpal.conf
sudo nginx -t && sudo systemctl reload nginx
```

Funciona na raiz de um subdomínio e em subcaminho (ex.: `/processos/`): todos os caminhos de
arquivos e dados são relativos e a navegação é por `#`, então não precisa de fallback de SPA.

## O que é cada arquivo

| Arquivo / pasta | O que é |
|---|---|
| `index.html` | O site inteiro: layout, estilos e o código (tudo embutido). |
| `i18n.js` | Botão PT \| EN: tradução da interface para inglês. |
| `en.json` | Títulos dos processos em inglês (usado só quando o idioma é EN). |
| `data.json` | Os 287 processos AS-IS: fluxos (Bizagi), regras, RACI, SIPOC, campos, prints e a sugestão "No SAP". |
| `sap_kb.json` | Base "No SAP": recomendações padrão SAP, scope items e transações/apps Fiori por tema. |
| `estruturantes.json` | Dados estruturantes: temas por módulo (QM, PM, PP, MM, FI/CO, SD, TI) e de gestão do projeto, com mapa de dependências, áreas e recomendação SAP. |
| `estruturantes_acoes.json` | Plano de ação 5W1H de cada atividade da Matriz Master (131 atividades, 512 ações). |
| `img/dados/` | Prints do AS-IS (telas, planilhas, etiquetas) em WebP, citados em `data.json`. |
| `img/fluxos/` | Fluxos que só existem como imagem (sem arquivo do Bizagi). |
| `img/marca/` | Logos e ícone (favicon). Demais `img/*.jpg`: fundos. |
| `fonts/` | Fontes Archivo e IBM Plex (licença SIL OFL), servidas localmente. |
| `vendor/` | `exceljs.min.js` (botão "Baixar Excel" e leitura das planilhas no gerador) e `jszip.min.js` (leitura do .bpm e montagem do pacote no gerador). |
| `nginx/` | Configuração sugerida (server block e cabeçalhos). Não precisa ficar no servidor web. |
| `tools/` | `gerador.html` (Gerador de processos, roda no navegador) e scripts Python 3 sem dependências: validar e regerar o plano 5W1H. |

O que fica salvo **no navegador** de cada pessoa (localStorage): tema claro/escuro, idioma,
barra lateral fixa, filtro de ano/fase e o status das decisões dos estruturantes
("Em discussão"/"Decidido"). Esse status não é compartilhado entre pessoas.

## Diferenças em relação ao Cloudflare (o que mudou)

- **Sem `_headers`, `_redirects`, `functions/`, `_worker.js` ou KV**: o projeto nunca usou nenhum deles.
- **Fontes**: antes vinham do Google Fonts; agora vêm de `fonts/` (nenhum acesso externo).
- **Login**: no Cloudflare o acesso é protegido pelo Cloudflare Access, que também mostra o
  perfil e o botão "Sair". Na VM esse recurso fica desligado sozinho (só é chamado em `*.pages.dev`).
  **O controle de acesso passa a ser da VM/nginx** (rede interna, VPN, SSO ou `auth_basic`).
- Cabeçalhos recomendados (CSP sem hosts externos, `nosniff`, `no-cache` com ETag) estão em
  `nginx/processos-cinpal-comum.conf`.

## Como atualizar o conteúdo

Todos os dados estão nos JSON. Não há banco nem passo de build: troque o arquivo e recarregue.

1. **Plano de ação 5W1H (Matriz Master)** — exporte a aba "Plano 5W1H" como CSV (separado por `;`) e rode:
   `python3 tools/gerar_acoes_estruturantes.py MatrizMaster.csv`
   O script regrava `estruturantes_acoes.json` e avisa se surgiu algum ID novo sem ficha.
2. **Fichas dos estruturantes** (título, o que definir, impacto, recomendação SAP, áreas e setas
   do mapa) — editar `estruturantes.json`. Cada tema tem `n` (número no mapa), `ids` (códigos da
   planilha), `t` (título), `s` (rótulo curto), `g` (grupo), `i` (o que definir), `im` (impacto),
   `sap` (recomendação), `a` (índices de `AREAS`). `L` são as linhas do mapa (de cima para baixo)
   e `E` as setas `[origem, destino]`.
3. **Processos AS-IS** (`data.json` e prints em `img/dados/`) — use o **Gerador de processos**:
   abra `tools/gerador.html` pelo próprio site (ex.: `https://…/tools/gerador.html` ou `/processos/tools/gerador.html`),
   no Chrome ou no Edge. Para cada processo novo ou alterado:
   - envie a planilha de mapeamento AS-IS (.xlsx, modelo da Cinpal) e, se houver, o fluxo do Bizagi (.bpm);
   - confira nome, módulo, área, ano, key user e head; a sugestão "No SAP" vem pronta (pode editar);
   - clique em "Adicionar à lista" (dá para juntar vários processos e também remover processos);
   - baixe o pacote de atualização e **descompacte por cima da pasta do site**.
   O gerador lê a planilha do mesmo jeito que o site foi montado: conceito, armazenamento, regras, RACI,
   SIPOC, campos (aba Tabelas AS IS), prints das abas Dados (convertidos para WebP, com o nome tirado
   do texto ao lado da imagem) e a imagem do fluxo; do .bpm, cada pool vira um fluxo navegável.
   Tudo roda no navegador: nenhum arquivo sai do computador. Se a página for aberta direto do disco,
   ela pede o `data.json` e o `sap_kb.json` da pasta do site.
4. Antes de publicar: `python3 tools/validar.py` (JSON válidos, nenhuma imagem faltando e
   nenhum endereço externo no código). Depois, gere o zip e repita "Como publicar".

## Requisitos do navegador
Chrome, Edge ou Firefox atuais. Nada é instalado na máquina do usuário.
