# PrintUtil3D · prévia local

Abra o PowerShell nesta pasta e execute `npm start` ou `node server.mjs`. Acesse [a loja local](http://127.0.0.1:8080) no navegador deste computador. O projeto usa Node.js 22 e não requer `npm install`.

## Catálogo e acesso administrativo

Nesta etapa a edição acontece diretamente no arquivo `catalogo.json`, com as permissões da conta Windows que tem acesso à pasta do projeto. O servidor escuta exclusivamente em `127.0.0.1` e oferece somente leitura. Não abra o projeto em uma pasta compartilhada ou sincronizada para outros computadores se a edição tiver de permanecer restrita a este PC.

- `preco` é o preço em centavos. Use `null` enquanto o preço estiver em aberto.
- `disponivel` controla se o item aparece na vitrine. O navegador atualiza o catálogo ao recarregar a página.
- Fotos provisórias vieram do catálogo de Natal local. Os demais produtos aguardam as imagens do ZIP aprovado.

Para liberar a loja na internet, hospede a vitrine e o checkout em HTTPS. Antes de expor um painel ou outra API de edição, cadastre este PC com um certificado de cliente cuja chave privada seja criada no TPM do Windows e não seja exportável. Exija também autenticação de administrador e valide a identidade do dispositivo no servidor em toda operação de escrita. Bloqueie o acesso direto ao servidor de origem que contorne essa verificação. A vinculação ao TPM, a hospedagem e suas credenciais ainda precisam ser configuradas e verificadas com este PC e com um segundo dispositivo.

A prévia usa o carrinho apenas nesta sessão do navegador. Frete, checkout, formulários de orçamento e pedidos reais ainda dependem de integração. Antes de aceitar pedidos, recalcule valores no servidor e valide a confirmação do pagamento do provedor antes de liberar produção ou envio.
