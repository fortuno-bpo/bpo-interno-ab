# Embed no Framer

## Opção recomendada: URL direta

No componente **Embed** do Framer, selecione **URL** e use:

```text
https://fortuno-bpo.github.io/fortuno-bpo-interno-ab/
```

Defina a largura como `100%` e uma altura inicial de pelo menos `720px`. A página é responsiva e mantém os CTAs apontando para `#formulario`.

## Opção com altura automática e WhatsApp fora do iframe

Se o Embed do Framer aceitar HTML, use o conteúdo de `framer-embed.html` ou cole este snippet:

```html
<iframe
  id="fortuno-bpo-ab-frame"
  src="https://fortuno-bpo.github.io/fortuno-bpo-interno-ab/"
  title="Fortuno BPO Financeiro para empresas com equipe interna"
  loading="eager"
  style="display:block;width:100%;min-height:720px;border:0"
  allow="clipboard-write"
  referrerpolicy="strict-origin-when-cross-origin"></iframe>
<script>
  const frame = document.getElementById('fortuno-bpo-ab-frame');
  window.addEventListener('message', (event) => {
    if (event.source !== frame.contentWindow || event.origin !== 'https://fortuno-bpo.github.io') return;
    if (event.data?.type === 'fortuno:height' && Number(event.data.height) > 0) {
      frame.style.height = `${Math.max(720, Math.ceil(Number(event.data.height)))}px`;
    }
    if (event.data?.type === 'fortuno:open-whatsapp' && typeof event.data.url === 'string') {
      window.open(event.data.url, '_blank', 'noopener,noreferrer');
    }
  });
</script>
```

O formulário continua validando nome e WhatsApp no próprio iframe e abre a mensagem preenchida no WhatsApp. A URL não contém credenciais nem chaves privadas.
