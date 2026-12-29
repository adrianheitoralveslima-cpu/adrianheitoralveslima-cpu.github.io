# VITRACK: do código ao APK

## 1. Publicar (GitHub Pages, grátis)
1. Crie uma conta em github.com.
2. Crie um repositório PÚBLICO chamado exatamente SEUUSUARIO.github.io (tudo minúsculo).
3. Extraia o ZIP e envie todo o conteúdo (não a pasta) para a raiz: "Add file > Upload files".
   Faça isso em um computador: pelo celular é difícil enviar pastas.
4. Pastas que começam com ponto (.well-known, .github) e o arquivo .nojekyll podem ficar ocultos
   e não subir. Confira. Se faltarem, use "Add file > Create new file", digite o caminho
   (ex.: .github/workflows/lembrete.yml) e cole o conteúdo.
5. Aguarde alguns minutos e abra https://SEUUSUARIO.github.io

## 2. Lembretes com o app fechado (OneSignal)
1. Crie conta em onesignal.com, um app do tipo Web, integração "Custom Code".
   Site URL: https://SEUUSUARIO.github.io
2. Se houver opção de Service Worker: arquivo sw.js, escopo /.
3. Copie o App ID para config.js (entre as aspas) e salve no GitHub.
4. No GitHub: Settings > Secrets and variables > Actions, crie ONESIGNAL_APP_ID (o App ID)
   e ONESIGNAL_API_KEY (a App API Key). NUNCA coloque a API Key em um arquivo.
5. Teste em Actions > Lembrete de agua > Run workflow (depois de ativar as notificações no app).

O horário do GitHub pode atrasar alguns minutos. Se o repositório ficar 60 dias sem alteração,
o GitHub pausa o agendamento: reative na aba Actions.

## 3. Gerar o APK (PWABuilder)
1. Em pwabuilder.com, cole o endereço do seu site e escolha Package for stores > Android.
2. Baixe o ZIP. Guarde o arquivo de assinatura (.keystore) e as senhas: sem eles não dá para atualizar.
3. Copie o conteúdo do assetlinks.json do ZIP para .well-known/assetlinks.json no GitHub.
   É isso que remove a barra do navegador.
4. Passe o .apk para o celular e instale (autorize "fontes desconhecidas").

Para mudar o app depois, altere os arquivos no GitHub. Não precisa gerar outro APK.

## Arquivos
index.html (estrutura), style.css (visual), app.js (funções), dados.js (alimentos, receitas,
exercícios), config.js (OneSignal), sw.js (offline), img/ (exercícios, free-exercise-db, domínio público).
