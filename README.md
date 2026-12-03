# Gê Modas — site

Site estático (HTML, CSS e JavaScript puro) da loja Gê Modas.

## Arquivos

- `index.html` — a página
- `style.css` — o visual
- `script.js` — número do WhatsApp, categorias e lista de produtos (tudo no topo do arquivo)
- `imagens/` — fotos das peças

## Trocar o número do WhatsApp

No topo do `script.js`:

```js
const WHATSAPP = "5511912345678"; // 55 + DDD + número, só dígitos
```

## Categorias

Também no topo do `script.js`:

```js
const categorias = ["Conjuntos", "Calças", "Tops", "Shorts", "Macacões"];
```

Essa lista define o menu do cabeçalho e os filtros, nesta ordem. Uma categoria sem peças aparece como "Em breve".
Se um produto usar uma categoria que não está na lista, ela é adicionada no fim sozinha.

## Adicionar um produto

1. Coloque a foto na pasta `imagens/` (de preferência com nome sem espaços, ex.: `top-azul.jpeg`).
2. No `script.js`, copie um item da lista `produtos` e mude os dados:

```js
{
  nome: "Top Azul",
  preco: 35,
  categoria: "Tops",
  foto: "imagens/top-azul.jpeg",
},
```

O card, a contagem de itens, o menu e o botão de WhatsApp (já com o nome da peça na mensagem) se atualizam sozinhos.
Para uma mensagem diferente, adicione `mensagem: "seu texto"` ao item.

## Horário de atendimento

No `index.html`, procure o comentário `TROQUE AQUI o horário de atendimento`.

## Ver no computador

Abra o `index.html` no navegador.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (ex.: `ge-modas`).
2. Envie todos os arquivos (pode arrastar em "Add file › Upload files").
3. Vá em **Settings › Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)` e salve.
4. Em alguns minutos o site fica em `https://SEU-USUARIO.github.io/ge-modas/`.
5. Para a foto aparecer na prévia do link no WhatsApp, troque o `content` do `og:image` no `index.html` pelo endereço completo da imagem.
