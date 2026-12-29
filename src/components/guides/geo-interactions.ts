export function setupGuide(root: HTMLElement) {
  const en = root.dataset.lang === 'en';
  const t = (zh:string, english:string) => en ? english : zh;
  const el = (id:string) => root.querySelector<HTMLElement>('#'+id)!;
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('.modes button')];
  const rows = [...root.querySelectorAll<HTMLTableRowElement>('.matrix tbody tr')];

  function selectMode(dual: boolean) {
    buttons.forEach((button,i) => button.setAttribute('aria-pressed', String(i === Number(dual))));
    rows.forEach((row,i) => {
      row.cells[1].className = dual ? '' : 'pass';
      row.cells[2].className = dual ? (i === 2 ? 'pass' : 'miss') : '';
    });
    el('ruling').textContent = dual
      ? t('1 / 3　绿联四口款只接 C1 和 C2 时，C1 支持 65W。四口全接时降到 45W。',
          '1 of 3. The four-port UGREEN offers 65W on C1 with C1 and C2 in use. Fill all four and C1 falls to 45W.')
      : t('3 / 3　只接电脑，三款都有至少一个口支持 65W。','3 of 3. Each charger has at least one port that can supply 65W on its own.');
  }
  buttons.forEach((button,i) => button.onclick = () => selectMode(i === 1));
  selectMode(false);

  const inputs = [...el('calc').querySelectorAll('input')];
  const output = el('calc').querySelector('output')!;
  const money = (cents:number) => (cents / 100).toLocaleString(en ? 'en-US' : 'zh-CN',{maximumFractionDigits:2});
  const term = (v:number) => v < 0 ? '('+money(v)+')' : money(v);

  function calculate() {
    const [orders,moved,...values] = inputs.map(x => x.valueAsNumber);
    el('explain').textContent = '';
    el('caution').textContent = '';
    if (inputs.some(x => !x.validity.valid) || moved > orders) {
      output.textContent = moved > orders
        ? t('转来的订单不能超过官网新增订单。','Shifted orders cannot exceed extra site orders.')
        : t('订单量填非负整数，金额最多两位小数。数值上限 100 万。','Use whole, nonnegative order counts and amounts with up to two decimals. Maximum 1,000,000.');
      el('calc-title').textContent = t('官网订单增量试算','Extra site orders');
      el('bar').style.width = '0%';
      return;
    }
    // Round individual dollar inputs to cents before multiplication.
    const [site,platform,cost] = values.map(x => Math.round(x * 100));
    const fresh = orders - moved;
    const delta = site - platform;
    const gain = fresh * site + moved * delta - cost;
    const absolute = money(Math.abs(gain));
    el('calc-title').textContent = t('官网多了 '+orders+' 单，品牌多赚了多少？',
      orders === 1 ? 'What is one extra site order worth?' : 'What are '+orders+' extra site orders worth?');
    el('bar').style.width = (orders ? 100*fresh/orders : 0) + '%';
    const transfer = document.createElement('b');
    transfer.textContent = t('平台转单 '+moved+' 单',moved+' shifted');
    output.replaceChildren(t('真正新增 '+fresh+' 单　', fresh+' new · '),transfer,document.createElement('br'),
      gain === 0 ? t('扣除预算后持平','Break-even after costs')
      : t('扣除预算后，'+(gain>0?'多赚 ':'少赚 ')+absolute+' 美元',
          (gain>0?'Gain':'Loss')+' after costs · $'+absolute));
    el('explain').textContent = fresh+' × '+term(site)+' + '+moved+' × '+term(delta)+' − '+money(cost)+' = '+money(gain)+t(' 美元',' USD');
    if (delta < 0) el('caution').textContent = t('官网每单贡献低于平台，每转来一单少留 '+money(-delta)+' 美元。',
      'Your site keeps $'+money(-delta)+' less per shifted order.');
  }
  inputs.forEach(x => x.oninput = calculate);
  el('new').onclick = () => { inputs[1].value='0'; calculate(); };
  el('moved').onclick = () => { inputs[1].value=inputs[0].value; calculate(); };
  el('reset').onclick = () => { inputs.forEach(x=>x.value=x.defaultValue); calculate(); };
  calculate();

  const options = [...el('choices').querySelectorAll('button')];
  let index = 0;
  function pick(n:number) {
    index = (n+options.length) % options.length;
    const target = options[index];
    el('qnum').textContent = t('推荐复测卡','PROMPT TEST')+'　'+String(index+1).padStart(2,'0')+' / '+options.length;
    el('q').textContent = target.lastElementChild!.textContent;
    el('qclass').textContent = target.dataset.group!;
    el('copy').textContent = t('复制问题','Copy');
  }
  options.forEach((option,i) => option.onclick = () => {
    pick(i);
    el('indexQ').removeAttribute('open');
    el('quiz').scrollIntoView();
    el('copy').focus({ preventScroll:true });
  });
  el('prev').onclick = () => pick(index-1);
  el('next').onclick = () => pick(index+1);
  el('copy').onclick = async () => {
    const current = index;
    try {
      await navigator.clipboard.writeText(el('q').textContent!);
      if (current===index) el('copy').textContent = t('已复制','Copied');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(el('q'));
      window.getSelection()?.removeAllRanges();
      window.getSelection()?.addRange(range);
      el('copy').textContent = t('已选中','Selected');
    }
  };

  root.querySelectorAll<HTMLElement>('.js-control').forEach(node => node.hidden=false);
  const mobile = el('mobileNav');
  el('mn').querySelectorAll('a').forEach(a => a.onclick = () => mobile.removeAttribute('open'));
  const links = [...root.querySelectorAll<HTMLAnchorElement>('aside a:not(.btn)')];
  const sections = [...root.querySelectorAll('article h2')];
  const initial = el('here').textContent;
  let selected = -2;
  function update() {
    const current = sections.filter(h => h.getBoundingClientRect().top <= 164).length-1;
    if (current === selected) return;
    selected = current;
    links.forEach((a,i) => {
      a.classList.toggle('active',i===current);
      if (i===current) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
    el('here').textContent = current < 0 ? initial : t('目录　/　','Contents · ')+(current+1)+' '+links[current].lastChild!.textContent;
  }
  window.addEventListener('scroll',update,{passive:true});
  update();
}
