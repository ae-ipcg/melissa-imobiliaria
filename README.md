# MELISSA IMOBILIÁRIA, LDA. — Front-end

Protótipo de front-end React para uma plataforma imobiliária orientada para o mercado angolano.

## Tecnologias
- React 18 + Vite
- React Router
- Tailwind CSS
- Componentes com padrão visual shadcn/ui (primitiva Button incluída e preparada para expansão)
- Lucide React

## Executar localmente

Requisitos: Node.js 18+ e npm.

```bash
npm install
npm run dev
```

Para validar a compilação:

```bash
npm run build
npm run preview
```

## Páginas implementadas
- `/` — Homepage
- `/imoveis` — Marketplace com filtros interactivos e estado vazio
- `/imovel/:id` — Detalhe do imóvel, galeria, verificação, contacto e agendamento
- `/sobre` — Sobre a empresa
- `/contactos` — Formulário de contacto
- `/publicar` — Formulário para anunciar imóvel

## Interacções demonstrativas
- Menu mobile
- Pesquisa com parâmetros de URL
- Filtros por finalidade, localização, tipo, preço e verificação
- Favoritos locais por card
- Modal de autenticação
- Modal de contacto e agendamento
- Formulários com estados de sucesso
- Newsletter demonstrativa
- Partilha via clipboard quando suportado pelo browser

## Antes de produção
1. Substituir os imóveis e preços fictícios por dados reais provenientes da API.
2. Confirmar e documentar os critérios internos do selo de verificação.
3. Integrar autenticação, permissões, favoritos persistentes e formulários com backend.
4. Adicionar páginas legais, política de privacidade e consentimento de cookies.
5. Configurar SEO por página, Open Graph, sitemap e analytics.
6. Substituir imagens externas por imagens licenciadas e optimizadas, preferencialmente servidas por CDN.
7. Definir contactos oficiais, redes sociais, identidade cromática final e logótipo aprovado.
8. Adicionar testes automatizados e validação de acessibilidade.

## Nota sobre dados
Os imóveis, valores, contagens e estados desta versão são dados de demonstração. Não representam anúncios reais nem validação documental efectuada.
