# HABITOS para iOS — projeto de preparação

Este pacote é uma **cópia separada** do HABITOS, sem mudanças no GitHub ou no site em produção. Contém o site original e as adaptações iniciais para Capacitor. Não é um IPA instalável.

## No Windows
1. Instale Node.js LTS.
2. Extraia o ZIP, abra um terminal na pasta `HABITOS-iOS-project`.
3. Execute `npm install`.
4. Execute `npm run build`.
5. Execute `npx cap add ios`.
6. Execute `npm run ios:prepare`.
7. Envie o projeto a um serviço de compilação macOS (por exemplo, Codemagic). Para instalar via TestFlight, configure uma conta Apple Developer paga, certificados e App Store Connect.

## Logins
- **E-mail e senha:** fluxo Supabase original mantido.
- **Google e Apple:** código de abertura do navegador do sistema e retorno ao aplicativo por `habitos://login-callback` preparado; **ainda não testado no iPhone**.
- No Supabase > Authentication > URL Configuration > Redirect URLs, adicione `habitos://login-callback` e **mantenha** os redirects atuais do site.
- Confirme Google e Apple em Supabase > Authentication > Providers. A URL de callback de provedor do Supabase continua `https://jftalwbhacrjvgpwyrdz.supabase.co/auth/v1/callback`.
- O script `npm run ios:configure` registra o esquema `habitos://` no Info.plist após a criação do projeto iOS.

## Ícones
O ZIP enviado anteriormente só continha `index.html` e `manifest.json`. O repositório GitHub possui `apple-touch-icon.png`, `favicon-32.png`, `icon-192.png` e `icon-512.png`, mas esses arquivos **não estão incluídos** aqui. Baixe-os da raiz do repositório e copie para `www/`. O ícone nativo 1024×1024 também precisa ser configurado na etapa de build iOS.

## Pendências importantes
- Conferir o build de produção, sessão persistida e sincronização com Supabase.
- Testar os 3 logins em um iPhone real e corrigir eventuais ajustes de provedores.
- Configurar ícones nativos, certificados e build macOS.
- Não coloque chaves privadas nem service-role keys no frontend.
