# Comunidade Terapêutica Recuperando Vidas

Site institucional moderno para apresentar a Comunidade Terapêutica Recuperando Vidas e gerar contatos via WhatsApp e telefone para Fabricio Alves.

## Stack

- React
- Vite
- Tailwind CSS
- GitHub Pages
- GitHub Actions

## Como rodar localmente

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy no GitHub Pages

O projeto inclui o workflow `.github/workflows/deploy.yml`. Para publicar:

1. No GitHub, abra `Settings > Pages`.
2. Em `Build and deployment`, selecione `GitHub Actions`.
3. Faça push na branch `main`.
4. O workflow vai gerar o build e publicar o conteúdo de `dist`.

## Domínio próprio e HTTPS

O GitHub Pages emite HTTPS automaticamente depois que o domínio estiver configurado.

1. Renomeie `public/CNAME.example` para `public/CNAME`.
2. Substitua `seudominio.com.br` pelo domínio real.
3. Configure o DNS do domínio seguindo a documentação do GitHub Pages.
4. Depois do deploy, ative `Enforce HTTPS` em `Settings > Pages`.

Não existe domínio real configurado neste repositório ainda.

## Atualizar telefone e WhatsApp

Edite o objeto `contact` em `src/content.js`:

- `phoneDisplay`: telefone visível no site
- `phoneTel`: telefone no formato internacional para links `tel:`
- `whatsappNumber`: número em formato internacional, apenas dígitos
- `whatsappMessage`: mensagem pré-preenchida do WhatsApp

## Adicionar imagens

As galerias estão preparadas para fotos verticais de celular. A recomendação é criar uma pasta:

```text
public/images/
```

Depois, substitua os componentes `PhotoPlaceholder` em `src/main.jsx` por imagens reais usando `img`.

Para desktop, mantenha as imagens com altura controlada e `object-fit: cover`, evitando fotos gigantes em telas largas.

## Páginas

As páginas usam navegação por hash para funcionar bem em GitHub Pages sem configuração extra de servidor:

- `#/tratamentos`
- `#/eventos`
- `#/aulas`
- `#/contato`

## Observação sobre Fabricio Alves

O site não usa foto de Fabricio. A história dele aparece em uma seção própria na Home, conforme solicitado.
