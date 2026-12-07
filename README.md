# PrintUtil3D

Protótipo responsivo de e-commerce para uma marca de produtos em impressão 3D. A vitrine reúne peças de decoração, utilidades e presentes, com espaços para apresentar encomendas personalizadas e soluções para empresas.

![Globo de Natal com LED, produto em destaque na vitrine](public/fotos/globo-led.jpg)

## O que a demonstração inclui

- Catálogo com busca por nome ou categoria, filtros e detalhes dos produtos.
- Carrinho para adicionar e remover itens, ajustar quantidades e conferir o subtotal.
- Preços em reais e suporte a produtos com preço a definir.
- Layout adaptável a celulares, tablets e desktops, com navegação por teclado e diálogos nativos.

## Como executar

Com Node.js 22 ou superior, execute na raiz do projeto:

```bash
npm start
```

Abra [http://127.0.0.1:8080](http://127.0.0.1:8080). O projeto usa HTML, CSS, JavaScript e os módulos nativos do Node.js e dispensa a instalação de dependências.

O servidor entrega os arquivos da vitrine e o catálogo em `GET /api/catalogo`. Você pode editar `catalogo.json` para ajustar os produtos. Os preços são armazenados em centavos, e o campo `disponivel` controla quais produtos aparecem.

## Estado do projeto

Esta versão é uma demonstração local. O carrinho fica na memória da página. O catálogo usa fotos provisórias em dois produtos, e frete, pagamentos e pedidos estão pendentes de integração.
