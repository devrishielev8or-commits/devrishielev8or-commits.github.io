{
  const root = document.documentElement;
  const store = {
    get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } },
    set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
  };

  // header shadow on scroll
  const hdr = document.getElementById('hdr');
  const onScroll = () => hdr.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  // reveal on scroll
  const els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), {threshold:.15});
    els.forEach(el => io.observe(el));
  } else els.forEach(el => el.classList.add('in'));

  // card spotlight
  document.querySelectorAll('.card').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }));

  // light / dark
  const themeBtn = document.getElementById('themeBtn');
  const meta = document.querySelector('meta[name="theme-color"]');
  const paintTheme = () => {
    const light = root.getAttribute('data-theme') === 'light';
    themeBtn.setAttribute('aria-pressed', String(light));
    themeBtn.title = light ? 'Switch to dark mode' : 'Switch to light mode';
    meta.setAttribute('content', light ? '#FFFFFF' : '#0A1730');
  };
  themeBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next); store.set('rb-theme', next); paintTheme();
  });
  paintTheme();

  // language
  const T = { hi: {"nav.tools": "टूल्स", "nav.bp": "ब्लूप्रिंट", "nav.rm": "रोडमैप", "nav.about": "परिचय", "nav.start": "यहाँ से शुरू करें", "role": "पर्सनल ब्रांड स्ट्रैटेजिस्ट", "h1": "आप जो हैं, उसे ऐसा ब्रांड बनाइए <em>जिस पर लोग भरोसा करें।</em>", "lead": "कदम-दर-कदम पर्सनल ब्रांड बनाना सीखें: अपनी पहचान खोजें, अपनी कहानी अच्छे से कहें और सही लोगों तक पहुँचें।", "cta1": "मैं क्या सिखाता हूँ", "cta2": "टूल्स देखें", "note": "हर इंसान में कोई खूबी होती है। <b>मैं उसे सामने लाने में मदद करता हूँ।</b>", "you": "आप", "viz.t": "आपका पर्सनल ब्रांड", "viz.s": "ऋषि के साथ बना", "m1": "स्पष्टता", "m1s": "अपनी खूबी खोजें", "m2": "कहानी", "m2s": "वीडियो में ढालें", "m3": "पहुँच", "m3s": "नज़र में आएँ", "chip1": "खूबी मिल गई", "chip2": "सही लोगों तक पहुँचा", "st1": "पर्सनल ब्रांडिंग", "st2": "कहानी कहना", "st3": "वीडियो-फ़र्स्ट कंटेंट", "st4": "पहचान", "learn.k": "मैं क्या सिखाता हूँ", "learn.h": "तीन हुनर जो ऐसा ब्रांड बनाते हैं जिसे लोग याद रखें।", "learn.s": "व्यावहारिक, कदम-दर-कदम, और आप जैसे हैं उसी पर आधारित।", "c1h": "अपनी खूबी खोजें", "c1p": "जानिए आप किस बात के लिए खड़े हैं, किससे बात करते हैं और आपकी आवाज़ कैसी है, ताकि आपकी हर पोस्ट सच्चाई से शुरू हो।", "c2h": "वीडियो में अपनी कहानी कहें", "c2p": "ऐसा कंटेंट प्लान, शूट और एडिट करें जो आप जैसा लगे। पहले वीडियो, फिर हर प्लेटफ़ॉर्म।", "c3h": "अपनी फ़ीड से आगे पहचान बनाएँ", "c3p": "पॉडकास्ट, टॉक, लेख और कोलैबोरेशन से पहचान बढ़ाएँ, ताकि आपका नाम वहाँ हो जहाँ ज़रूरी है।", "proc.k": "प्रक्रिया", "proc.h": "खोजें। गढ़ें। बढ़ाएँ।", "s1h": "खूबी खोजें", "s1p": "हम खोजते हैं कि लोग आपको क्यों फ़ॉलो करें। हर किसी में कुछ खास होता है।", "s2h": "कहानी गढ़ें", "s2p": "हम उस खूबी को एक साफ़ कहानी में बदलते हैं, ऐसे लुक और आवाज़ के साथ जो आप जैसी लगे।", "s3h": "इसे बढ़ाएँ", "s3p": "आप एक प्लान के साथ पोस्ट करते हैं, ताकि सही लोग इसे बार-बार देखें।", "tools.h": "अपना ब्रांड तेज़ी से बनाने के लिए आसान टूल्स।", "soon": "जल्द आ रहा है", "t1h": "ब्रांड फ़ाइंडर", "t1p": "कुछ सवालों के जवाब दें और जानें कि आपकी पहचान क्या है।", "t2h": "कंटेंट प्लानर", "t2p": "अपनी कहानी के आसपास एक महीने की पोस्ट प्लान करें।", "t3h": "प्रोफ़ाइल चेकर", "t3p": "अपनी बायो, फ़ोटो और लिंक्स को एक आसान लिस्ट से जाँचें।", "bp.h": "तैयार प्लान जिन्हें आप फ़ॉलो कर सकते हैं।", "b1h": "पर्सनल ब्रांड ब्लूप्रिंट", "b1p": "आपकी वैल्यूज़, ऑडियंस, आवाज़ और लुक, एक ही पेज पर।", "b2h": "वीडियो कंटेंट ब्लूप्रिंट", "b2p": "हुक, फ़ॉर्मैट और शूटिंग सेटअप जो काम करते हैं।", "b3h": "विज़िबिलिटी ब्लूप्रिंट", "b3p": "पॉडकास्ट, टॉक और कोलैबोरेशन कैसे पाएँ।", "rm.h": "हर हफ़्ते क्या करना है, साफ़-साफ़ जानें।", "r1l": "30 दिन", "r1h": "शुरुआत", "r1p": "शून्य से आपकी पहली 10 पोस्ट तक।", "r2l": "90 दिन", "r2h": "ग्रोथ", "r2p": "एक नियमित रूटीन और असली ऑडियंस बनाएँ।", "r3l": "6 महीने", "r3h": "ग्लोबल बनें", "r3p": "अपना ब्रांड भारत के बाहर के क्लाइंट्स तक ले जाएँ।", "quote": "प्र. आप किस बात के लिए याद किए जाना चाहेंगे?", "qc1": "राष्ट्रपति", "qc2": "वैज्ञानिक", "qc3": "शिक्षक", "qc4": "लेखक", "qc5": "मिसाइल मैन", "qwho": "सृजन पाल सिंह द्वारा डॉ. ए.पी.जे. अब्दुल कलाम से पूछा गया सवाल", "about.h": "लोगों को उनकी खूबी खोजने में मदद।", "about.p1": "एक <strong>पर्सनल ब्रांड स्ट्रैटेजिस्ट</strong>, जो एडिटर, मोशन डिज़ाइनर और डिज़ाइनर भी हैं, और पूरा हुनर सिखाते हैं: सोच, कहानी और लुक।", "about.p2": "मेरा मानना है कि हर इंसान में बाँटने लायक कोई खूबी होती है। मेरा काम है उसे खोजने, गढ़ने और ज़्यादा लोगों तक पहुँचाने में आपकी मदद करना।", "f1": "भारत भर में क्लाइंट्स", "f2": "से काम जारी", "f3b": "वीडियो", "f3": "हमेशा पहले", "nav.home": "होम", "explore.k": "देखें", "explore.h": "आपकी मदद के लिए टूल्स, ब्लूप्रिंट और रोडमैप।", "go": "पेज खोलें", "tools.s": "हर टूल आपके ब्रांड बनाने के एक कदम में मदद करता है।", "bp.s": "हर ब्लूप्रिंट एक प्लान है जिसे आप कॉपी करके भर सकते हैं।", "rm.s": "वह रोडमैप चुनें जो अभी आपकी स्थिति के हिसाब से सही हो।", "back": "होम पर वापस जाएँ", "nav.blog": "ब्लॉग", "menu": "मेन्यू", "blog.h": "पर्सनल ब्रांड बनाने पर नोट्स और विचार।", "blog.s": "छोटे, काम के लेख जिन्हें आप आज ही इस्तेमाल कर सकें।", "p1t": "बेसिक्स", "p1h": "हर किसी का पर्सनल ब्रांड क्यों होता है", "p1p": "भले ही आप कभी पोस्ट न करें, लोग आपको किसी न किसी बात के लिए जानते हैं।", "p2t": "रणनीति", "p2h": "चेहरा दिखाएँ या नहीं: आपके लिए क्या सही है?", "p2p": "अपना चेहरा दिखाकर या बिना दिखाए ब्रांड कैसे बनाएँ।", "p3t": "वीडियो", "p3h": "आपके पहले 10 वीडियो", "p3p": "वीडियो शुरू करने का एक आसान प्लान।", "about.l": "ब्रांड स्ट्रैटेजिस्ट", "about.chip": "व्यक्तियों के लिए", "me.role": "उद्यमी | पर्सनल ब्रांड स्ट्रैटेजिस्ट", "about.more": "मेरे बारे में और जानें", "h1x": "<span class=\"l1\">आप जो हैं, उसे बनाइए</span><br><em>एक भरोसेमंद ब्रांड।</em>", "hc1h": "जानिए लोग आपको क्यों फ़ॉलो करें।", "hc1p": "पहले स्पष्टता, फिर कंटेंट।", "hc2h": "आपका ब्रांड, कदम-दर-कदम।", "hc2p": "अपनी रफ़्तार से सीखें।", "trust": "2023 से भारत भर में<br>100+ क्लाइंट्स।", "motto": "कम शोर।<br>ज़्यादा भरोसा।", "ctabook": "वन-टू-वन कॉल बुक करें", "ctahow": "देखें कैसे", "more.p2": "मैं नए टूल्स, ब्लूप्रिंट, रोडमैप और लेख जोड़ता रहूँगा।", "more.h": "और भी जल्द आ रहा है।", "more.p": "मैं नए टूल्स, ब्लूप्रिंट और रोडमैप जोड़ता रहूँगा।", "s1t": "माइंडसेट", "s1h": "खुद से सीखे लोग ज़्यादा मज़बूत क्यों होते हैं", "s1p": "खुद से सीखने से ऐसी खूबियाँ बनती हैं जो अक्सर नज़र नहीं आतीं। जानिए उन्हें अपने ब्रांड का हिस्सा कैसे बनाएँ।", "read": "लेख पढ़ें", "backblog": "ब्लॉग पर वापस जाएँ", "post.en": "यह लेख अभी सिर्फ़ अंग्रेज़ी में है। हिंदी संस्करण जल्द आएगा।"} };
  const nodes = document.querySelectorAll('[data-i18n]');
  const EN = {}; nodes.forEach(n => { EN[n.dataset.i18n] = n.innerHTML; });
  T.en = EN;
  const modal = document.getElementById('langModal');
  const langBtn = document.getElementById('langBtn');
  const code = document.getElementById('langCode');
  const setLang = (l) => {
    const d = T[l] || EN;
    nodes.forEach(n => { const v = d[n.dataset.i18n]; if (v != null) n.innerHTML = v; });
    root.lang = (l in T) ? l : 'en';
    code.textContent = root.lang.toUpperCase();
    modal.querySelectorAll('.lang').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === root.lang)));
  };
  let lastFocus = null;
  const openModal = () => { lastFocus = document.activeElement; modal.classList.add('open'); setTimeout(() => modal.querySelector('.lang[aria-pressed="true"]')?.focus() || modal.querySelector('.lang').focus(), 50); };
  const closeModal = () => { modal.classList.remove('open'); lastFocus && lastFocus.focus && lastFocus.focus(); };
  modal.querySelectorAll('.lang').forEach(b => b.addEventListener('click', () => {
    store.set('rb-lang', b.dataset.lang); setLang(b.dataset.lang); closeModal();
  }));
  modal.querySelector('.dlgx')?.addEventListener('click', () => { if (!store.get('rb-lang')) store.set('rb-lang', root.lang); closeModal(); });
  modal.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (!store.get('rb-lang')) store.set('rb-lang', root.lang); closeModal(); }
    if (e.key === 'Tab') {
      const f = [...modal.querySelectorAll('button')]; const i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
    }
  });
  langBtn.addEventListener('click', openModal);

  const saved = store.get('rb-lang');
  setLang(saved || 'en');
  if (!saved) setTimeout(openModal, 600);
}

{
  // mobile menu
  const btn = document.getElementById('menuBtn');
  const panel = document.getElementById('mnav');
  const hdr = document.getElementById('hdr');
  if (btn && panel) {
    const set = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      panel.classList.toggle('open', open);
      hdr.classList.toggle('menu-open', open);
    };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    panel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('open')) { set(false); btn.focus(); } });
    matchMedia('(min-width:901px)').addEventListener('change', e => { if (e.matches) set(false); });
  }
}
