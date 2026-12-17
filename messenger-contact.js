const ANISEN_MESSENGER_URLS=Object.freeze({
  telegram:'https://t.me/olganja',
  whatsapp:'https://wa.me/79293366428',
  max:'https://max.ru/u/f9LHodD0cOJNPDeCRrwAR5loipBVfarlvzP56lFlbND2lWRawLjgSXrMu4c'
});
const ANISEN_MAX_ICON_URL=new URL('assets/images/max-messenger-white.svg',document.currentScript.src).href;
const ANISEN_PHONE_URL='tel:+79293366428';
const ANISEN_PHONE_ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.4 21 3 13.6 3 4.9c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8Z"/></svg>';

const ANISEN_MESSENGERS=[
  {key:'telegram',label:'Telegram',icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.7 4.1 3.8 10.6c-1.2.5-1.2 1.2-.2 1.5l4.3 1.4 1.7 5.2c.2.6.1.8.7.8.5 0 .7-.2 1-.5l2.1-2 4.4 3.2c.8.5 1.4.3 1.6-.8l2.9-13.8c.3-1.3-.5-1.9-1.6-1.5ZM9.6 13.2l8.4-5.3c.4-.2.8-.1.5.2l-6.9 6.2-.3 3.1-1.7-4.2Z"/></svg>'},
  {key:'whatsapp',label:'WhatsApp',icon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a8.8 8.8 0 0 0-7.5 13.4L3.4 21l4.7-1.1A8.9 8.9 0 1 0 12 3Zm0 15.9a7 7 0 0 1-3.6-1l-.3-.2-2.8.7.7-2.7-.2-.3A7 7 0 1 1 12 18.9Zm3.9-5.2c-.2-.1-1.3-.6-1.5-.7-.2-.1-.4-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1-1.3-.6-2.2-1.3-3-2.5-.2-.3.2-.4.6-1 .1-.2.1-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.2 0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.8 4.5 3.9 1.7.7 2.4.8 3.2.7 1-.2 1.9-.8 2.1-1.5.3-.7.3-1.3.2-1.5 0-.1-.2-.2-.4-.3Z"/></svg>'},
  {key:'max',label:'MAX',icon:`<img src="${ANISEN_MAX_ICON_URL}" alt="" aria-hidden="true">`}
];

document.querySelectorAll('[data-anisen-contact]').forEach((root)=>{
  const contactTitle=root.dataset.contactTitle||'Обсудить проект';
  const privacyHref=root.dataset.privacyHref||'privacy-policy/';
  const consentHref=root.dataset.consentHref||'personal-data-consent/';
  const adsHref=root.dataset.adsHref||'advertising-consent/';
  const links=ANISEN_MESSENGERS.map(({key,label,icon})=>{
    const url=ANISEN_MESSENGER_URLS[key];
    const content=`<span class="messenger-link-icon">${icon}</span><span>${label}</span>`;
    return url
      ? `<a class="messenger-link" href="${url}" target="_blank" rel="noopener noreferrer">${content}</a>`
      : `<span class="messenger-link messenger-link-placeholder" aria-disabled="true" data-messenger-placeholder="${key}">${content}</span>`;
  }).join('');

  const phoneLink=`<a class="messenger-link" href="${ANISEN_PHONE_URL}"><span class="messenger-link-icon">${ANISEN_PHONE_ICON}</span><span>Позвонить</span></a>`;

  /* Встраиваемая форма: отправка через CallbackWidget.submitInline - те же проверки,
     согласия, защита от дублей, /api/lead/ и цель lead_callback_<страница>. */
  root.innerHTML=`<div class="messenger-contact-head"><h3>${contactTitle}</h3><p>Напишите удобным способом</p></div><div class="messenger-links">${links}${phoneLink}</div><div class="messenger-inline"><div class="messenger-inline-sep" role="separator"><span>или оставьте номер – перезвоню</span></div><form class="messenger-inline-form" novalidate autocomplete="off"><div class="messenger-inline-alert" role="alert" hidden></div><input class="messenger-inline-phone" type="tel" name="phone" inputmode="tel" autocomplete="tel" maxlength="18" placeholder="+7 (929) 123-45-67" aria-label="Номер телефона"><p class="messenger-inline-error" role="alert" hidden></p><label class="messenger-inline-check"><input type="checkbox" name="consent_personal"><span>Даю <a href="${consentHref}" target="_blank" rel="noopener noreferrer">Согласие на обработку персональных данных</a> и ознакомлен(а) с <a href="${privacyHref}" target="_blank" rel="noopener noreferrer">Политикой в отношении обработки персональных данных</a></span></label><p class="messenger-inline-error messenger-inline-consent-error" role="alert" hidden></p><label class="messenger-inline-check"><input type="checkbox" name="consent_ads"><span>Даю <a href="${adsHref}" target="_blank" rel="noopener noreferrer">Согласие на получение рекламных и информационных сообщений</a></span></label><div class="messenger-inline-trap" aria-hidden="true"><input type="text" name="anisen_extra_field" tabindex="-1" autocomplete="off"></div><button type="submit" class="messenger-inline-submit">Перезвоните мне</button></form><p class="messenger-inline-success" hidden>Заявка принята. Я перезвоню вам по указанному номеру.</p></div><p class="messenger-legal">Нажимая кнопку, вы подтверждаете, что ознакомились с <a href="${privacyHref}">Политикой в отношении обработки персональных данных</a> и даёте <a href="${consentHref}">Согласие на обработку персональных данных</a>.</p>`;

  /* Российская маска: +7 (929) 123-45-67. Правила приёма номера проверяет CallbackWidget. */
  function maskRuPhone(raw){
    let d=String(raw||'').replace(/\D/g,'');
    if(!d)return '';
    if(d.charAt(0)==='8')d='7'+d.slice(1);
    if(d.charAt(0)!=='7')d='7'+d;
    d=d.slice(0,11);
    let out='+7';
    if(d.length>1)out+=' ('+d.slice(1,4);
    if(d.length>=5)out+=')';
    if(d.length>4)out+=' '+d.slice(4,7);
    if(d.length>7)out+='-'+d.slice(7,9);
    if(d.length>9)out+='-'+d.slice(9,11);
    return out;
  }

  const inlineForm=root.querySelector('.messenger-inline-form');
  const inlineSuccess=root.querySelector('.messenger-inline-success');
  const phoneField=inlineForm.elements.phone;
  const phoneErr=root.querySelector('.messenger-inline-error:not(.messenger-inline-consent-error)');
  const consentErr=root.querySelector('.messenger-inline-consent-error');
  const alertErr=root.querySelector('.messenger-inline-alert');
  const submitBtn=inlineForm.querySelector('.messenger-inline-submit');
  const trapField=inlineForm.querySelector('.messenger-inline-trap input');

  phoneField.addEventListener('input',()=>{phoneField.value=maskRuPhone(phoneField.value);phoneErr.hidden=true;});
  inlineForm.elements.consent_personal.addEventListener('change',()=>{if(inlineForm.elements.consent_personal.checked)consentErr.hidden=true;});

  inlineForm.addEventListener('submit',(ev)=>{
    ev.preventDefault();
    if(!window.CallbackWidget||typeof window.CallbackWidget.submitInline!=='function'){
      alertErr.textContent='Не удалось отправить заявку. Напишите мне в мессенджер.';
      alertErr.hidden=false;
      return;
    }
    if(submitBtn.disabled)return;
    phoneErr.hidden=true;
    consentErr.hidden=true;
    alertErr.hidden=true;
    submitBtn.disabled=true;
    submitBtn.textContent='Отправляю';
    window.CallbackWidget.submitInline({
      phone:phoneField.value,
      consentPersonal:inlineForm.elements.consent_personal.checked,
      consentAds:inlineForm.elements.consent_ads.checked,
      company:trapField.value
    }).then((r)=>{
      if(r.ok){
        inlineForm.hidden=true;
        inlineSuccess.hidden=false;
        return;
      }
      if(r.field==='phone'){phoneErr.textContent=r.message;phoneErr.hidden=false;}
      else if(r.field==='consent'){consentErr.textContent=r.message;consentErr.hidden=false;}
      else{alertErr.textContent=r.message;alertErr.hidden=false;}
    }).finally(()=>{
      submitBtn.disabled=false;
      submitBtn.textContent='Перезвоните мне';
    });
  });
});

document.querySelectorAll('[data-anisen-footer-contacts]').forEach((contacts)=>{
  ANISEN_MESSENGERS.forEach(({key,label})=>{
    const url=ANISEN_MESSENGER_URLS[key];
    if(!url)return;
    const link=document.createElement('a');
    link.href=url;
    link.target='_blank';
    link.rel='noopener noreferrer';
    link.textContent=label;
    contacts.appendChild(link);
  });
});
