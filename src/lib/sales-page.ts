// @ts-nocheck -- Preserve the original standalone page script without changing its behavior.
export function initializeSalesPage() {
  var observers = [];

  // Data de hoje automática na barra de urgência: gerada da data atual do
  // visitante (pt-BR, mês por extenso) e conferida a cada minuto, de modo
  // que vira sozinha quando o dia muda — sem editar a página.
  function atualizarDataHoje(){
    var el = document.getElementById('dataHoje');
    if(!el) return;
    el.textContent = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
  }
  atualizarDataHoje();
  var dateInterval = setInterval(atualizarDataHoje, 60000);

  // Calculadora da conta (peças x preço)
  var pecas = document.getElementById('pecas'), preco = document.getElementById('precoPeca');
  function fmt(v){ return 'R$ ' + v.toLocaleString('pt-BR'); }
  function calc(){
    var p = +pecas.value, pr = +preco.value, total = p * pr;
    document.getElementById('pecasOut').textContent = p;
    document.getElementById('precoOut').textContent = fmt(pr);
    document.getElementById('totalSemana').textContent = fmt(total);
    document.getElementById('totalMes').textContent = '≈ ' + fmt(total * 4) + '/mês';
  }
  pecas.addEventListener('input', calc); preco.addEventListener('input', calc); calc();

  // Documentos legais (Termos / Reembolso / Privacidade) em modal na própria página.
  var DOCS = {
    termos: { titulo: 'Termos de Uso', html:
      '<p class="doc-updated">Última atualização: dezembro de 2026</p>' +
      '<h3>1. O produto</h3><p>O <strong>Crochê Lucrativo</strong> é um produto digital (receitas ilustradas de bolsas e acessórios de crochê, guia de acabamentos, material de precificação e, no Plano Completo, scripts de atendimento, guia de fotos, lista de fornecedores e etiquetas editáveis), vendido nos planos Básico (R$ 27,00) e Completo (R$ 47,00), em pagamento único, sem mensalidade.</p>' +
      '<h3>2. Compra e acesso</h3><p>A compra é processada pela plataforma de checkout <strong>Wiven</strong>. Após a confirmação do pagamento (Pix, cartão ou boleto), o acesso é liberado no e-mail informado no checkout e é <strong>vitalício</strong>, para consulta no celular, tablet ou computador. Guarde o e-mail da compra: é ele que identifica o seu acesso.</p>' +
      '<h3>3. Uso permitido</h3><p>O material é para uso pessoal da compradora. Você pode produzir e vender as peças feitas a partir das receitas. Não é permitido revender, compartilhar, copiar ou redistribuir os arquivos, receitas, gráficos ou textos do material, no todo ou em parte.</p>' +
      '<h3>4. Resultados</h3><p>Os valores citados na página (como “até R$ 800 por semana”) ilustram uma conta de produção e preço — por exemplo, 8 bolsas a R$ 100 — e <strong>não constituem promessa ou garantia de ganho</strong>. Os resultados dependem de fatores individuais, como quantidade produzida, preços praticados, divulgação e demanda da sua região.</p>' +
      '<h3>5. Depoimentos</h3><p>Depoimentos exibidos na página de vendas identificados como “modelo ilustrativo” são exemplos editáveis e serão substituídos por relatos de clientes reais autorizadas.</p>' +
      '<h3>6. Suporte e contato</h3><p>Dúvidas sobre acesso ou conteúdo: <span class="ph-field">[e-mail de contato — preencher]</span>. Responsável pela oferta: <span class="ph-field">[nome da vendedora — preencher]</span> <span class="ph-field">[CPF/CNPJ — preencher, se aplicável]</span>.</p>' +
      '<h3>7. Alterações</h3><p>Estes termos podem ser atualizados para refletir melhorias do produto ou exigências legais. A versão vigente é a publicada nesta página.</p>' },
    reembolso: { titulo: 'Política de Reembolso', html:
      '<p class="doc-updated">Garantia incondicional de 7 dias</p>' +
      '<h3>Como funciona</h3><p>Você tem <strong>7 dias corridos</strong>, contados da confirmação da compra, para avaliar o material. Se dentro desse prazo você decidir que o Crochê Lucrativo não é para você, pode pedir o <strong>reembolso de 100% do valor pago</strong>, sem precisar justificar.</p>' +
      '<h3>Como pedir</h3><ul><li>Localize o comprovante/e-mail da compra feita no checkout da <strong>Wiven</strong>;</li><li>Solicite o reembolso pelo canal de suporte da plataforma Wiven, informando o e-mail da compra; ou</li><li>Escreva para <span class="ph-field">[e-mail de contato — preencher]</span> informando o e-mail da compra e o plano adquirido (Básico ou Completo).</li></ul>' +
      '<h3>Prazo e forma da devolução</h3><p>Confirmado o pedido dentro do prazo, o valor é devolvido pela Wiven pelo mesmo meio de pagamento utilizado, nos prazos da plataforma e da instituição financeira (Pix costuma ser mais rápido; cartão depende da fatura). Com o reembolso, o acesso ao material é encerrado.</p>' +
      '<h3>Após os 7 dias</h3><p>Passado o prazo de garantia, não há reembolso por arrependimento. Problemas de acesso ou arquivo com defeito continuam sendo resolvidos pelo suporte: <span class="ph-field">[e-mail de contato — preencher]</span>.</p>' },
    privacidade: { titulo: 'Política de Privacidade', html:
      '<p class="doc-updated">Última atualização: dezembro de 2026</p>' +
      '<h3>Quais dados são coletados</h3><p>Na compra, a plataforma de checkout <strong>Wiven</strong> coleta os dados necessários ao checkout e à entrega do produto digital — em geral nome, e-mail e dados de pagamento. Os dados de pagamento são processados pela Wiven e suas instituições parceiras; a vendedora <strong>não tem acesso ao número completo do seu cartão</strong>.</p>' +
      '<h3>Para que os dados são usados</h3><ul><li>Processar o pagamento e liberar o acesso ao material;</li><li>Enviar o acesso, recibos e comunicações sobre a compra;</li><li>Prestar suporte e, quando houver consentimento, enviar novidades sobre o produto;</li><li>Cumprir obrigações legais e fiscais.</li></ul>' +
      '<h3>Compartilhamento</h3><p>Os dados são compartilhados apenas com a Wiven e prestadores necessários à operação (pagamento, e-mail e hospedagem do material). Seus dados <strong>não são vendidos</strong> a terceiros.</p>' +
      '<h3>Cookies e medição de anúncios</h3><p>Esta página integra o Meta Pixel e o pixel da UTMify para medir visitas e a origem da divulgação. Quando ativados, esses serviços recebem informações de navegação e podem utilizar cookies e identificadores para medição e atribuição de anúncios. Não adicionamos envio manual de nome, telefone ou e-mail aos pixels.</p><p>O rastreamento fica bloqueado nas regiões que exigem consentimento e quando não conseguimos confirmar a localização. Um sinal de privacidade global (GPC) ou uma recusa registrada também impede a ativação. Você pode bloquear rastreadores nas configurações de privacidade do navegador. A compra e o processamento do pagamento ocorrem na Wiven, fora desta página.</p>' +
      '<h3>Seus direitos (LGPD)</h3><p>Nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar acesso, correção ou exclusão dos seus dados pessoais, bem como revogar consentimentos, pelo e-mail <span class="ph-field">[e-mail de contato — preencher]</span>. Pedidos são respondidos em prazo razoável, respeitadas as retenções exigidas por lei.</p>' +
      '<h3>Responsável</h3><p>Controladora dos dados da oferta: <span class="ph-field">[nome da vendedora — preencher]</span> <span class="ph-field">[CPF/CNPJ — preencher, se aplicável]</span> · contato: <span class="ph-field">[e-mail de contato — preencher]</span>.</p>' }
  };
  var overlay = document.getElementById('docOverlay'),
      docBody = document.getElementById('docBody'),
      docTitle = document.getElementById('docTitle'),
      lastFocus = null;
  function openDoc(key){
    var doc = DOCS[key]; if(!doc) return;
    docTitle.textContent = doc.titulo;
    docBody.innerHTML = doc.html;
    document.querySelectorAll('.doc-tabs button').forEach(function(b){
      b.setAttribute('aria-selected', b.dataset.doc === key ? 'true' : 'false');
    });
    if(!overlay.classList.contains('open')){ lastFocus = document.activeElement; }
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    overlay.querySelector('.doc-modal').scrollTop = 0;
    document.getElementById('docClose').focus();
  }
  function closeDoc(){
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    if(lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.querySelectorAll('[data-doc]').forEach(function(el){
    el.addEventListener('click', function(){ openDoc(el.dataset.doc); });
  });
  document.getElementById('docClose').addEventListener('click', closeDoc);
  overlay.addEventListener('click', function(e){ if(e.target === overlay) closeDoc(); });
  var onDocumentKeydown = function(e){
    if(e.key === 'Escape' && overlay.classList.contains('open')) closeDoc();
  };
  document.addEventListener('keydown', onDocumentKeydown);

  // Mockups dos planos animados: entrada ao rolar + inclinação 3D leve
  // seguindo mouse/toque. Respeita prefers-reduced-motion.
  (function(){
    var reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var planos = document.querySelectorAll('.plan');
    if(reduzMovimento || !('IntersectionObserver' in window)){
      planos.forEach(function(p){ p.classList.add('inview'); });
    } else {
      document.documentElement.classList.add('js-anim');
      var io = new IntersectionObserver(function(entradas){
        entradas.forEach(function(en){
          if(en.isIntersecting){ en.target.classList.add('inview'); io.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px 14% 0px' });
      planos.forEach(function(p){ io.observe(p); });
      observers.push(io);
    }
    if(reduzMovimento) return;
    document.querySelectorAll('.plan-mock').forEach(function(mock){
      var palco = mock.querySelector('.pm-stage');
      if(!palco) return;
      function inclinar(e){
        var r = mock.getBoundingClientRect();
        if(!r.width || !r.height) return;
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        x = Math.max(-0.5, Math.min(0.5, x));
        y = Math.max(-0.5, Math.min(0.5, y));
        palco.classList.add('tilting');
        palco.style.setProperty('--ry', (x * 9).toFixed(2) + 'deg');
        palco.style.setProperty('--rx', (-y * 7).toFixed(2) + 'deg');
        palco.style.setProperty('--mx', ((x + 0.5) * 100).toFixed(1) + '%');
        palco.style.setProperty('--my', ((y + 0.5) * 100).toFixed(1) + '%');
      }
      function soltar(){
        palco.classList.remove('tilting');
        palco.style.setProperty('--rx', '0deg');
        palco.style.setProperty('--ry', '0deg');
      }
      mock.addEventListener('pointermove', inclinar);
      mock.addEventListener('pointerleave', soltar);
      mock.addEventListener('pointerup', soltar);
      mock.addEventListener('pointercancel', soltar);
    });
  })();


return function cleanup(){ clearInterval(dateInterval); observers.forEach(function(io){io.disconnect();}); document.removeEventListener("keydown", onDocumentKeydown); document.body.style.overflow = ""; document.documentElement.classList.remove("js-anim"); };
}
