/* ==========================================================================
   Pashupati Enterprises — Fortune-500 Corporate Interactive Engine
   5 Clean Sections • Light/Dark SVG Toggle • Full EN / हिन्दी • Zero Clutter
   ========================================================================== */
(function () {
  'use strict';

  const WA_BASE = 'https://wa.me/919690352523?text=';
  const LIC_NO = 'UP/181527119RD002';

  // Real UP installation site photos + real QSD load cell photos for Projects & Lightbox
  const GALLERY = [
    { img: 'assets/real_pe_blue.webp', w: 1000, h: 562, badge: { en: 'UP Site • Pitless', hi: 'यूपी साइट • पिटलेस' }, cap: { en: 'Branded Blue Steel Pitless Weighbridge', hi: 'ब्रांडेड ब्लू स्टील पिटलेस धर्मकांटा' } },
    { img: 'assets/real_tipper_site.webp', w: 960, h: 720, badge: { en: 'UP Site • Heavy Yard', hi: 'यूपी साइट • हेवी यार्ड' }, cap: { en: 'Heavy Tipper Truck Weighment Deck', hi: 'भारी टिपर ट्रक तौल डेक' } },
    { img: 'assets/real_pe_dark.webp', w: 960, h: 720, badge: { en: 'UP Site • Semi-RCC', hi: 'यूपी साइट • सेमी-RCC' }, cap: { en: 'PE Dark Steel Industrial Build', hi: 'PE डार्क स्टील इंडस्ट्रियल निर्माण' } },
    { img: 'assets/real_minitruck_pit.webp', w: 960, h: 720, badge: { en: 'UP Site • Pit-Type', hi: 'यूपी साइट • पिट-टाइप' }, cap: { en: 'Flush Pit-Type Weighbridge Installation', hi: 'फ्लश पिट-टाइप धर्मकांटा स्थापना' } },
    { img: 'assets/real_rcc_site.webp', w: 960, h: 720, badge: { en: 'UP Site • RCC Deck', hi: 'यूपी साइट • RCC डेक' }, cap: { en: 'RCC Concrete Reinforcement Build', hi: 'RCC कंक्रीट मजबूती निर्माण' } },
    { img: 'assets/real_black_deck.webp', w: 960, h: 720, badge: { en: 'UP Site • Steel Deck', hi: 'यूपी साइट • स्टील डेक' }, cap: { en: 'Heavy-Duty Black Steel Weighbridge', hi: 'हेवी-ड्यूटी ब्लैक स्टील धर्मकांटा' } },
    { img: 'assets/pe_loadcell_qsd_closeup.webp', w: 960, h: 720, badge: { en: 'In-House Mfg • QSD', hi: 'स्व-निर्मित • QSD' }, cap: { en: 'Model QSD 30 Ton Digital Load Cell', hi: 'मॉडल QSD 30 टन डिजिटल लोड सेल' } },
    { img: 'assets/pe_loadcell_qsd_full.webp', w: 960, h: 720, badge: { en: 'Complete Assembly', hi: 'पूरा सेट' }, cap: { en: 'QSD 30T Mount Cradle & Shielded Cable', hi: 'QSD 30T माउंट व शील्डेड केबल किट' } }
  ];

  // Full Hindi translations
  const HI = {
    topLicHtml: '<span class="hide-xs">यूपी सरकार मान्यता प्राप्त • </span>लाइसेंस नं. UP/181527119RD002',
    brandName: 'पशुपति इण्टरप्राइजेज',
    brandSub: 'बदायूँ, यूपी • लाइसेंस UP/181527119RD002',
    brandLoc: 'बदायूँ, उत्तर प्रदेश',
    navHome: 'होम', navProducts: 'प्रोडक्ट्स', navTech: 'टेक्नोलॉजी', navProjects: 'प्रोजेक्ट्स', navContact: 'संपर्क',
    callNow: 'कॉल करें', callNumBtn: 'कॉल करें +91 96903 52523', callArrow: 'कॉल करें →',
    heroKicker: 'पशुपति इण्टरप्राइजेज • बदायूँ, उत्तर प्रदेश',
    heroTitleHtml: 'हेवी-ड्यूटी इलेक्ट्रॉनिक धर्मकांटा एवं <span>डिजिटल लोड सेल निर्माता</span> — बदायूँ, यूपी',
    heroDesc: 'राइस मिल, कोल्ड स्टोरेज, शुगर मिल, स्टोन क्रशर और फैक्ट्रियों के लिए निर्मित। 30 टन से 200 टन धर्मकांटे, स्व-निर्मित मॉडल QSD 30 टन लोड सेल और 1 mg से 5 टन के कांटे।',
    heroCta1: 'WhatsApp पर कोटेशन लें', heroCta2: 'प्रोडक्ट्स देखें',
    heroBarL: 'पिटलेस स्टील इलेक्ट्रॉनिक धर्मकांटा', heroBarR: '30 टन – 200 टन • IP68',
    tr1Val: 'यूपी सरकार मान्यता प्राप्त', tr1Lbl: 'लाइसेंस नं. UP/181527119RD002',
    tr2Val: '30 टन – 200 टन', tr2Lbl: 'पिटलेस, पिट-टाइप व सेमी-RCC',
    tr3Val: 'स्व-निर्मित मॉडल QSD', tr3Lbl: '30 टन IP68 डिजिटल लोड सेल',
    tr4Val: '17+ यूपी जिले', tr4Lbl: 'बदायूँ मुख्यालय व पैन-यूपी सपोर्ट',
    prodEyebrow: 'प्रोडक्ट पोर्टफोलियो', prodTitle: 'इंडस्ट्रियल धर्मकांटे और सटीक कांटे',
    prodLead: 'लगातार भारी वाहन तौल और सटीक व्यावसायिक संचालन के लिए निर्मित — टेक्निकल जानकारी के लिए सीधे WhatsApp करें।',
    p1Cap: '30T – 200T', p1Title: 'पिटलेस स्टील धर्मकांटा',
    p1b1: 'जमीन से ऊपर मजबूत I-बीम डेक, बारिश में पानी भरने से पूरी सुरक्षा',
    p1b2: 'नीचे से आसान निरीक्षण और सबसे तेज लोड सेल सर्विस',
    p1b3: 'राइस मिल, हाईवे, स्टोन क्रशर और खुले यार्ड के लिए सर्वश्रेष्ठ',
    p2Cap: '30T – 200T', p2Title: 'पिट-टाइप धर्मकांटा',
    p2b1: 'जमीन के बराबर स्तर वाला प्लेटफॉर्म — रैंप की जगह की जरूरत नहीं',
    p2b2: 'कम जगह वाली मंडी और फैक्ट्री में चारों दिशाओं से ट्रक एंट्री',
    p2b3: 'लोड सेल निरीक्षण व कैलिब्रेशन के लिए साइड मैनहोल',
    p3Cap: '30T – 200T', p3Title: 'RCC / सेमी-RCC धर्मकांटा',
    p3b1: 'मजबूत स्टील साइड गर्डर के साथ तैयार कंक्रीट प्लेटफॉर्म',
    p3b2: 'जंग से बेहतर सुरक्षा और बारिश में मजबूत टायर ग्रिप',
    p3b3: 'शुगर मिल और कोल्ड स्टोरेज के लिए लंबी संरचनात्मक उम्र',
    p4Cap: '1 mg – 5 टन', p4Title: 'प्लेटफॉर्म व लैब कांटे',
    p4b1: 'मिल, मंडी और गोदाम के लिए स्टेनलेस स्टील हेवी फ्लोर कांटे',
    p4b2: '1 mg सटीकता से शुरू होने वाले प्रिसिजन लैब बैलेंस',
    p4b3: 'चमकीला LED डिस्प्ले और बाट एवं माप स्टैम्पिंग सपोर्ट',
    getQuoteWa: 'WhatsApp पर कोटेशन लें',
    techEyebrow: 'प्रमुख इंजीनियरिंग', techTitle: 'स्व-निर्मित लोड सेल और स्मार्ट ऑटोमेशन',
    techLead: 'हर धर्मकांटे में सटीक लोड सेल, सर्ज-प्रोटेक्टेड इलेक्ट्रॉनिक्स और मालिक के नियंत्रण वाली एंटी-फ्रॉड सुरक्षा।',
    qsdPill: 'स्व-निर्मित • लेजर-ब्रांडेड PE', qsdTitle: 'मॉडल QSD 30 टन डिजिटल लोड सेल',
    qsdDesc: 'पशुपति इण्टरप्राइजेज द्वारा स्वयं निर्मित स्टेनलेस स्टील डबल-एंडेड शियर बीम लोड सेल — कप-एंड-बॉल माउंट के साथ मानसून और भारी उद्योग में 24×7 सटीक प्रदर्शन।',
    qk1: 'मॉडल', qk2: 'क्षमता', qk3: 'सुरक्षा ग्रेड', qk4: 'मैकेनिज्म', qv4: 'कप-एंड-बॉल बीम',
    qsdCta: 'टेक्निकल कंसल्टेशन मांगें',
    qsdCap1: 'लेजर-ब्रांडेड PE • मॉडल QSD • 30 टन', qsdCap2: 'डबल-एंडेड शियर बीम व केबल किट',
    viewSpecsBtn: 'पूरी जानकारी →', pmWaBtn: 'WhatsApp पर कोटेशन मांगें', pmCallBtn: 'कॉल करें +91 96903 52523',
    elEyebrow: 'डिजिटल टर्मिनल व वेइंग इलेक्ट्रॉनिक्स', elTitle: 'भरोसेमंद इंडिकेटर, जंक्शन बॉक्स और डिस्प्ले',
    e1T: 'AIT 7" स्मार्ट टच टर्मिनल', e1D: 'बिना PC चलने वाला रंगीन टच-स्क्रीन टर्मिनल — डायरेक्ट पर्ची प्रिंटिंग और USB बैकअप सहित।',
    e2T: 'SIT / S2IT डिजिटल वेइंग टर्मिनल', e2D: 'मजबूत मेटल बॉडी डुअल-डिस्प्ले टर्मिनल — चमकीली हरी LED डिजिट और बैकलिट LCD मेन्यू सहित।',
    e3T: 'JB-4/8 व JB-8/10 सर्ज प्रोटेक्शन जंक्शन बॉक्स', e3D: 'वोल्टेज स्पाइक और मानसून की नमी से डिजिटल लोड सेल को बचाने वाले सील्ड स्टेनलेस जंक्शन बॉक्स।',
    e4T: '1"–4" हाई-ब्राइटनेस LED जंबो डिस्प्ले', e4D: 'तेज धूप में भी ट्रक ड्राइवर और ऑपरेटर को साफ दिखने वाला बाहरी LED वजन डिस्प्ले।',
    hwEyebrow: 'स्मार्ट सुरक्षा व हार्डवेयर', hwTitle: 'एंटी-फ्रॉड ऑटोमेशन और केबिन इलेक्ट्रॉनिक्स',
    h1T: '4-कैमरा PoE IP CCTV', h1D: 'हर वजन पर्ची पर फ्रंट नंबर प्लेट, पिछला एक्सल, ऊपर का लोड और साइड टायर की फोटो।',
    h2T: '4G / 3G / 2G ऑटो-SMS अलर्ट', h2D: 'हर ट्रक तौल के तुरंत बाद ग्रॉस, टेयर और नेट वजन का SMS मालिक के मोबाइल पर।',
    h3T: 'SIT / S2IT / AIT 7" टच टर्मिनल', h3D: 'बिना PC चलने वाले स्मार्ट टर्मिनल, डायरेक्ट पर्ची प्रिंटिंग, USB बैकअप व जंबो LED सपोर्ट।',
    h4T: 'JB-4/8 और JB-8/10 सर्ज बॉक्स', h4D: 'वोल्टेज स्पाइक और मानसून की नमी से लोड सेल को बचाने वाले सील्ड जंक्शन बॉक्स।',
    cableBannerHtml: '<strong>स्टैंडर्ड वायरिंग व अपग्रेड विकल्प:</strong> हर धर्मकांटे के साथ स्टैंडर्ड हेवी-ड्यूटी शील्डेड केबल शामिल है। <span class="opt">एंटी-रैट SS स्टील आर्मर्ड केबल (वैकल्पिक अपग्रेड)</span> अतिरिक्त सुरक्षा के लिए उपलब्ध है।',
    cmpHeading: 'पिटलेस बनाम पिट-टाइप बनाम सेमी-RCC तुलना',
    ch1: 'विशेषता', ch2: 'पिटलेस स्टील', ch3: 'पिट-टाइप', ch4: 'सेमी-RCC',
    cr1c1: 'जगह की जरूरत', cr1c2: 'अधिक (रैंप सहित)', cr1c3: 'सबसे कम (जमीन बराबर)', cr1c4: 'खुला यार्ड',
    cr2c1: 'पानी भरने से सुरक्षा', cr2c2: 'उत्कृष्ट (ऊँचा डेक)', cr2c3: 'ड्रेनेज पंप जरूरी', cr2c4: 'उच्च (कंक्रीट डेक)',
    cr3c1: 'सिविल खर्च', cr3c2: 'कम फाउंडेशन खर्च', cr3c3: 'पिट दीवार का अधिक खर्च', cr3c4: 'संतुलित (लंबी उम्र)',
    cr4c1: 'किसके लिए बेस्ट', cr4c2: 'राइस मिल व हाईवे', cr4c3: 'मंडी व कम जगह', cr4c4: 'शुगर मिल व कोल्ड स्टोरेज',
    faqHeading: 'खरीदारों के सामान्य सवाल',
    fq1: 'क्या सरकारी बाट एवं माप स्टैम्पिंग की सुविधा मिलती है?',
    fa1: 'जी हाँ। पशुपति इण्टरप्राइजेज यूपी सरकार के लाइसेंस नं. UP/181527119RD002 के अंतर्गत कार्यरत है और कैलिब्रेशन व स्टैम्पिंग में पूरा सहयोग देता है।',
    fq2: 'क्या निर्माण से पहले सिविल फाउंडेशन ड्राइंग दी जाती है?',
    fa2: 'जी हाँ। पिटलेस, पिट-टाइप और सेमी-RCC धर्मकांटों के लिए प्रमाणित सिविल लेआउट ड्राइंग निर्माण शुरू होने से पहले दी जाती है।',
    fq3: 'वारंटी और AMC सपोर्ट कैसा रहता है?',
    fa3: 'सभी धर्मकांटों और स्व-निर्मित QSD लोड सेल पर वारंटी, बदायूँ मुख्यालय पर ओरिजिनल पार्ट्स और AMC सर्विस उपलब्ध रहती है।',
    fq4: 'उत्तर प्रदेश के किन जिलों में आपकी सेवा उपलब्ध है?',
    fa4: 'बदायूँ मुख्यालय से उझानी, सहसवान, बिसौली, दातागंज, वजीरगंज, ककराला, बरेली, मुरादाबाद, संभल, चन्दौसी, रामपुर, पीलीभीत, कासगंज, शाहजहाँपुर, अलीगढ़, एटा, फर्रुखाबाद व पैन-यूपी में सेवा उपलब्ध है।',
    projEyebrow: 'वास्तविक साइट पोर्टफोलियो', projTitle: 'यूपी में वास्तविक इंस्टॉलेशन और निर्माण',
    projLead: 'पशुपति इण्टरप्राइजेज द्वारा स्थापित असली स्टील डेक, पिट-टाइप निर्माण और RCC साइट फोटो। ज़ूम देखने के लिए टैप करें।',
    srvTitle: 'सेवा क्षेत्र — बदायूँ मुख्यालय व पैन-यूपी',
    aBudaun: 'बदायूँ HQ', aUjhani: 'उझानी', aSahaswan: 'सहसवान', aBisauli: 'बिसौली', aDataganj: 'दातागंज',
    aWazirganj: 'वजीरगंज', aKakrala: 'ककराला', aBareilly: 'बरेली', aMoradabad: 'मुरादाबाद', aSambhal: 'संभल',
    aChandausi: 'चन्दौसी', aRampur: 'रामपुर', aPilibhit: 'पीलीभीत', aKasganj: 'कासगंज',
    aShahjahanpur: 'शाहजहाँपुर', aAligarh: 'अलीगढ़', aEtah: 'एटा', aFarrukhabad: 'फर्रुखाबाद', aPanUp: 'व पैन-यूपी',
    cntEyebrow: 'सीधा संपर्क', cntTitle: 'टेक्निकल कंसल्टेशन मांगें',
    cntLead: 'धर्मकांटा इंजीनियरिंग जानकारी, लोड सेल आवश्यकता और आधिकारिक B2B कोटेशन के लिए सीधे बदायूँ मुख्यालय से जुड़ें।',
    govLbl: 'यूपी सरकार पंजीकरण', govVal: 'बाट एवं माप लाइसेंस नं. UP/181527119RD002',
    phLbl: 'सेल्स, टेक्निकल सपोर्ट व WhatsApp',
    hqLbl: 'मुख्यालय:', hqVal: 'बदायूँ, उत्तर प्रदेश, भारत',
    hrLbl: 'कार्य समय:', hrVal: 'सोमवार – शनिवार, सुबह 9:00 से शाम 7:00 बजे तक',
    waBtn: 'WhatsApp पर कोटेशन लें',
    formTitle: 'टेक्निकल कंसल्टेशन फॉर्म', formLead: '3 जरूरी जानकारी भरें — आपकी पूछताछ सीधे WhatsApp पर खुलेगी।',
    fNameLbl: 'नाम / फर्म का नाम *', fNamePh: 'उदा., श्री राम राइस मिल',
    fCityLbl: 'शहर *', fCityPh: 'उदा., बदायूँ / बरेली / मुरादाबाद',
    fTonLbl: 'आवश्यक क्षमता (टन) *',
    ft1: '30 टन – 60 टन धर्मकांटा', ft2: '80 टन – 100 टन धर्मकांटा', ft3: '120 टन – 200 टन धर्मकांटा',
    ft4: 'मॉडल QSD 30 टन डिजिटल लोड सेल', ft5: 'प्लेटफॉर्म व लैब कांटा (1 mg – 5 टन)', ft6: '4-कैमरा PoE व 4G SMS ऑटोमेशन',
    fSubmit: 'WhatsApp पर पूछताछ भेजें', fOk: 'पूछताछ तैयार है!', fOkLink: 'अगर WhatsApp नहीं खुला तो यहाँ क्लिक करें।',
    footDesc: 'बदायूँ व पैन-यूपी में 30T–200T हेवी-ड्यूटी इलेक्ट्रॉनिक धर्मकांटे, स्व-निर्मित मॉडल QSD 30 टन डिजिटल लोड सेल और 1 mg–5 टन कांटे।',
    footLic: 'यूपी सरकार लाइसेंस नं. UP/181527119RD002',
    footNavH: 'नेविगेशन', footCntH: 'सीधा संपर्क',
    footArea: 'बदायूँ HQ • उझानी • सहसवान • बिसौली • दातागंज • वजीरगंज • ककराला • बरेली • मुरादाबाद • संभल • चन्दौसी • रामपुर • पीलीभीत • कासगंज • शाहजहाँपुर • अलीगढ़ • एटा • फर्रुखाबाद व पैन-यूपी',
    footCopy: '© 2027 पशुपति इण्टरप्राइजेज, बदायूँ। यूपी सरकार लाइसेंस नं. UP/181527119RD002।',
    backTop: '↑ ऊपर जाएं', floatWa: 'व्हाट्सएप'
  };

  const HTML_KEYS = new Set(['topLic', 'heroTitle', 'cableBanner']);
  const EN = {};
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (HTML_KEYS.has(k)) { if (!EN[k + 'Html']) EN[k + 'Html'] = el.innerHTML; }
    else if (!EN[k]) { EN[k] = el.textContent.trim(); }
  });
  const EN_PH = {};
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    EN_PH[el.getAttribute('data-i18n-ph')] = el.getAttribute('placeholder') || '';
  });

  let currentLang = 'en';
  let lbIndex = 0;

  // Light / Dark theme toggle
  const themeToggle = document.getElementById('themeToggle');
  function syncTheme() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeToggle.setAttribute('aria-pressed', String(dark));
    themeToggle.setAttribute('title', dark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
  }
  syncTheme();
  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('pe_theme', next); } catch (e) {}
    syncTheme();
  });

  // Scroll progress, sticky shadow, scroll spy, reveal
  const scrollBar = document.getElementById('scrollBar');
  const siteHeader = document.getElementById('siteHeader');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY || 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollBar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0).toFixed(4) + ')';
      siteHeader.classList.toggle('scrolled', y > 16);
      ticking = false;
    });
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          document.querySelectorAll('[data-nav]').forEach(el => el.classList.toggle('active', el.getAttribute('data-nav') === en.target.id));
        }
      });
    }, { rootMargin: '-38% 0px -52% 0px' });
    ['home', 'products', 'technology', 'projects', 'contact'].forEach(id => {
      const s = document.getElementById(id); if (s) spy.observe(s);
    });
    const rev = new IntersectionObserver((entries, obs) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in-view'); obs.unobserve(en.target); } });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(el => rev.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in-view'));
  }

  // Mobile drawer
  const menuBtn = document.getElementById('menuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  menuBtn.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('[data-drawer]').forEach(a => a.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }));

  // Render Projects gallery (first 6 real site installation photos)
  function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    const zoomTxt = currentLang === 'hi' ? '⤢ ज़ूम' : '⤢ Zoom';
    grid.innerHTML = GALLERY.slice(0, 6).map((g, i) =>
      '<figure class="proj-card" data-lb-trigger="' + i + '">' +
        '<img src="' + g.img + '" alt="' + g.cap.en + '" width="' + g.w + '" height="' + g.h + '" loading="lazy" decoding="async" />' +
        '<span class="proj-badge">' + g.badge[currentLang] + '</span>' +
        '<figcaption class="proj-caption"><span>' + g.cap[currentLang] + '</span><span class="proj-zoom">' + zoomTxt + '</span></figcaption>' +
      '</figure>'
    ).join('');
  }

  // ------------------------------------------------------------------------
  // EXECUTIVE PRODUCT DETAILS MODAL DATA (ALL 9 ITEMS — FULL EN + HI)
  // ------------------------------------------------------------------------
  const PRODUCT_DETAILS = {
    pitless: {
      img: 'assets/hero-pitless-weighbridge.webp',
      badge: { en: 'Weighbridge • 30T – 200T', hi: 'धर्मकांटा • 30T – 200T' },
      title: { en: 'Pitless Steel Weighbridge', hi: 'पिटलेस स्टील धर्मकांटा' },
      summary: {
        en: 'Elevated above-ground modular steel weighbridge with sloped concrete approach ramps — built for rapid installation, zero monsoon waterlogging, and easiest maintenance.',
        hi: 'रैंप सहित जमीन से ऊपर बना मजबूत मॉड्यूलर स्टील धर्मकांटा — तेज स्थापना, बारिश में पानी भरने से पूरी सुरक्षा और सबसे आसान सर्विस।'
      },
      specs: [
        { k: { en: 'Capacity Range', hi: 'क्षमता रेंज' }, v: { en: '30 Ton – 200 Ton (7.5m to 18m × 3m)', hi: '30 टन – 200 टन (7.5m से 18m × 3m)' } },
        { k: { en: 'Structure / Material', hi: 'स्ट्रक्चर / मटेरियल' }, v: { en: 'Heavy ISMB steel main girders, anti-skid top plate & safety guide rails', hi: 'भारी ISMB स्टील गर्डर, एंटी-स्किड प्लेट व सेफ्टी गाइड रेलिंग' } },
        { k: { en: 'Compatible Electronics', hi: 'संगत इलेक्ट्रॉनिक्स' }, v: { en: 'Model QSD 30T Digital Load Cells, AIT 7" / SIT / S2IT, JB-4/8 or JB-8/10, LED Jumbo Display', hi: 'मॉडल QSD 30T डिजिटल लोड सेल, AIT 7" / SIT / S2IT, JB-4/8 व JB-8/10, LED जंबो डिस्प्ले' } },
        { k: { en: 'Ideal Applications', hi: 'उपयुक्त उद्योग' }, v: { en: 'Rice Mills, Stone Crushers, Brick Kilns, Cold Storages & Highway Yards', hi: 'राइस मिल, स्टोन क्रशर, ईंट भट्ठे, कोल्ड स्टोरेज व हाईवे यार्ड' } }
      ],
      note: {
        en: 'Standard heavy-duty shielded cable & surge box included. Anti-Rat SS Steel Armored Cable (Optional Upgrade) available on request.',
        hi: 'स्टैंडर्ड हेवी-ड्यूटी शील्डेड केबल व सर्ज बॉक्स शामिल है। एंटी-रैट SS स्टील आर्मर्ड केबल (वैकल्पिक अपग्रेड) उपलब्ध है।'
      }
    },
    pittype: {
      img: 'assets/pit-type-weighbridge.webp',
      badge: { en: 'Weighbridge • 30T – 200T', hi: 'धर्मकांटा • 30T – 200T' },
      title: { en: 'Pit-Type Weighbridge', hi: 'पिट-टाइप धर्मकांटा' },
      summary: {
        en: 'Flush ground-level weighbridge eliminating ramp space so vehicles can enter cleanly from any direction — engineered for compact mandis and urban factories.',
        hi: 'जमीन के बराबर स्तर वाला धर्मकांटा जिसमें रैंप की जगह नहीं लगती — कम जगह वाली मंडी और फैक्ट्री के लिए सर्वश्रेष्ठ।'
      },
      specs: [
        { k: { en: 'Capacity Range', hi: 'क्षमता रेंज' }, v: { en: '30 Ton – 200 Ton (Custom yard lengths)', hi: '30 टन – 200 टन (साइट अनुसार साइज)' } },
        { k: { en: 'Structure / Material', hi: 'स्ट्रक्चर / मटेरियल' }, v: { en: 'Flush heavy chequer-plate steel deck with perimeter coping & side manholes', hi: 'फ्लश हेवी चेकर-प्लेट स्टील डेक व साइड सर्विस मैनहोल' } },
        { k: { en: 'Compatible Electronics', hi: 'संगत इलेक्ट्रॉनिक्स' }, v: { en: 'Model QSD 30T IP68 Load Cells, AIT 7" / SIT / S2IT, JB-4/8 or JB-8/10, 4-Cam PoE CCTV', hi: 'मॉडल QSD 30T IP68 लोड सेल, AIT 7" / SIT / S2IT, JB-4/8 व JB-8/10, 4-कैमरा PoE CCTV' } },
        { k: { en: 'Ideal Applications', hi: 'उपयुक्त उद्योग' }, v: { en: 'Grain Mandis, Rice Mills, Sugar Mills, Urban Factories & Compact Yards', hi: 'अनाज मंडी, राइस मिल, शुगर मिल, शहरी फैक्ट्रियां व कॉम्पैक्ट यार्ड' } }
      ],
      note: {
        en: 'Standard heavy-duty shielded cable & surge box included. Anti-Rat SS Steel Armored Cable (Optional Upgrade) available on request.',
        hi: 'स्टैंडर्ड हेवी-ड्यूटी शील्डेड केबल व सर्ज बॉक्स शामिल है। एंटी-रैट SS स्टील आर्मर्ड केबल (वैकल्पिक अपग्रेड) उपलब्ध है।'
      }
    },
    rcc: {
      img: 'assets/semi-rcc-weighbridge.webp',
      badge: { en: 'Weighbridge • 30T – 200T', hi: 'धर्मकांटा • 30T – 200T' },
      title: { en: 'RCC / Semi-RCC Weighbridge', hi: 'RCC / सेमी-RCC धर्मकांटा' },
      summary: {
        en: 'Heavy steel side frames paired with a reinforced concrete top deck for exceptional rust immunity, wet-weather tyre grip, and decades of structural durability.',
        hi: 'मजबूत स्टील साइड फ्रेम और कंक्रीट टॉप डेक का संयोजन — जंग से बेहतर सुरक्षा, बारिश में मजबूत ग्रिप और लंबी उम्र।'
      },
      specs: [
        { k: { en: 'Capacity Range', hi: 'क्षमता रेंज' }, v: { en: '30 Ton – 200 Ton (Heavy multi-axle rated)', hi: '30 टन – 200 टन (मल्टी-एक्सल उपयुक्त)' } },
        { k: { en: 'Structure / Material', hi: 'स्ट्रक्चर / मटेरियल' }, v: { en: 'M30+ reinforced concrete deck with structural steel I-beams & side rails', hi: 'M30+ मजबूत कंक्रीट डेक, स्टील I-बीम व साइड रेलिंग' } },
        { k: { en: 'Compatible Electronics', hi: 'संगत इलेक्ट्रॉनिक्स' }, v: { en: 'Model QSD 30T Digital Load Cells, SIT / S2IT / AIT 7", JB-4/8 & JB-8/10, 4G Auto-SMS', hi: 'मॉडल QSD 30T डिजिटल लोड सेल, SIT / S2IT / AIT 7", JB-4/8 व JB-8/10, 4G ऑटो-SMS' } },
        { k: { en: 'Ideal Applications', hi: 'उपयुक्त उद्योग' }, v: { en: 'Sugar Mills, Cold Storages, Chemical/High-Moisture Plants & Brick Kilns', hi: 'शुगर मिल, कोल्ड स्टोरेज, नमी वाले प्लांट व ईंट भट्ठे' } }
      ],
      note: {
        en: 'Standard heavy-duty shielded cable & surge box included. Anti-Rat SS Steel Armored Cable (Optional Upgrade) available on request.',
        hi: 'स्टैंडर्ड हेवी-ड्यूटी शील्डेड केबल व सर्ज बॉक्स शामिल है। एंटी-रैट SS स्टील आर्मर्ड केबल (वैकल्पिक अपग्रेड) उपलब्ध है।'
      }
    },
    scales: {
      img: 'assets/platform-lab-scales.webp',
      badge: { en: 'Scales • 1 mg – 5 Ton', hi: 'कांटे • 1 mg – 5 टन' },
      title: { en: 'Platform & Lab Scales', hi: 'प्लेटफॉर्म व लैब कांटे' },
      summary: {
        en: 'Complete commercial and precision weighing range spanning rugged stainless-steel floor scales to analytical laboratory balances with Legal Metrology stamping support.',
        hi: 'मजबूत स्टेनलेस स्टील फ्लोर कांटों से लेकर उच्च-सटीकता लैब बैलेंस तक संपूर्ण रेंज — बाट एवं माप स्टैम्पिंग सपोर्ट सहित।'
      },
      specs: [
        { k: { en: 'Capacity Range', hi: 'क्षमता रेंज' }, v: { en: 'Lab: 1 mg readability • Platform: 100 kg – 5 Ton', hi: 'लैब: 1 mg सटीकता • प्लेटफॉर्म: 100 kg – 5 टन' } },
        { k: { en: 'Structure / Material', hi: 'स्ट्रक्चर / मटेरियल' }, v: { en: 'Brushed SS/MS industrial deck; glass draft shield on analytical balances', hi: 'ब्रश्ड SS/MS हेवी डेक; लैब बैलेंस पर ग्लास ड्राफ्ट शील्ड' } },
        { k: { en: 'Compatible Electronics', hi: 'संगत इलेक्ट्रॉनिक्स' }, v: { en: 'High-contrast LED indicators, rechargeable battery backup & RS-232 option', hi: 'हाई-कॉन्ट्रास्ट LED इंडिकेटर, बैटरी बैकअप व RS-232 विकल्प' } },
        { k: { en: 'Ideal Applications', hi: 'उपयुक्त उद्योग' }, v: { en: 'Rice Mills, Cold Storages, Mandis, Labs, Quality Control & Godowns', hi: 'राइस मिल, कोल्ड स्टोरेज, मंडी, लैब, क्वालिटी कंट्रोल व गोदाम' } }
      ],
      note: null
    },
    qsd: {
      img: 'assets/pe_loadcell_qsd_closeup.webp',
      badge: { en: 'Self-Manufactured • Load Cell', hi: 'स्व-निर्मित • लोड सेल' },
      title: { en: 'Model QSD 30 Ton Digital Load Cell', hi: 'मॉडल QSD 30 टन डिजिटल लोड सेल' },
      summary: {
        en: 'In-house manufactured and laser-engraved Pashupati Enterprises digital load cell built with brushed stainless steel double-ended shear beam engineering and cup-and-ball self-centering mount.',
        hi: 'पशुपति इण्टरप्राइजेज द्वारा स्वयं निर्मित व लेजर-ब्रांडेड स्टेनलेस स्टील डबल-एंडेड शियर बीम डिजिटल लोड सेल — कप-एंड-बॉल सेल्फ-सेंटरिंग माउंट सहित।'
      },
      specs: [
        { k: { en: 'Model & Capacity', hi: 'मॉडल व क्षमता' }, v: { en: 'Model QSD Digital • 30 Ton Rated Capacity', hi: 'मॉडल QSD डिजिटल • 30 टन क्षमता' } },
        { k: { en: 'Structure / Sealing', hi: 'स्ट्रक्चर / सुरक्षा' }, v: { en: 'Brushed stainless steel • IP68 waterproof hermetically sealed', hi: 'ब्रश्ड स्टेनलेस स्टील • IP68 वाटरप्रूफ सील्ड' } },
        { k: { en: 'Compatible Electronics', hi: 'संगत इलेक्ट्रॉनिक्स' }, v: { en: 'AIT 7", SIT / S2IT Terminals, JB-4/8 & JB-8/10 Surge Junction Boxes', hi: 'AIT 7", SIT / S2IT टर्मिनल, JB-4/8 व JB-8/10 सर्ज बॉक्स' } },
        { k: { en: 'Ideal Applications', hi: 'उपयुक्त उद्योग' }, v: { en: '30T–200T Pitless, Pit-Type, RCC/Semi-RCC Weighbridges & Retrofits', hi: '30T–200T पिटलेस, पिट-टाइप, RCC/सेमी-RCC धर्मकांटे व अपग्रेड' } }
      ],
      note: {
        en: 'Standard heavy-duty shielded cable included. Anti-Rat SS Steel Armored Cable (Optional Upgrade) is available for extra rodent & abrasion resistance.',
        hi: 'स्टैंडर्ड हेवी-ड्यूटी शील्डेड केबल शामिल है। अतिरिक्त सुरक्षा के लिए एंटी-रैट SS स्टील आर्मर्ड केबल (वैकल्पिक अपग्रेड) उपलब्ध है।'
      }
    },
    ait7: {
      img: 'assets/real_term_ait7.webp',
      badge: { en: 'Weighing Electronics • Terminal', hi: 'वेइंग इलेक्ट्रॉनिक्स • टर्मिनल' },
      title: { en: 'AIT 7" Smart Touch Terminal', hi: 'AIT 7" स्मार्ट टच टर्मिनल' },
      summary: {
        en: 'Standalone color touch-screen weighbridge controller allowing full vehicle weighment and slip printing completely without a desktop computer.',
        hi: 'बिना कंप्यूटर (PC) के पूरी ट्रक तौल और सीधी पर्ची प्रिंटिंग करने वाला रंगीन टच-स्क्रीन स्मार्ट धर्मकांटा टर्मिनल।'
      },
      specs: [
        { k: { en: 'Display / Interface', hi: 'डिस्प्ले / इंटरफेस' }, v: { en: '7" Color Touch Screen • Instant Gross/Tare/Net UI', hi: '7" रंगीन टच स्क्रीन • त्वरित ग्रॉस/टेयर/नेट UI' } },
        { k: { en: 'Enclosure / Power', hi: 'बॉडी / पावर' }, v: { en: 'Industrial charcoal ABS/metal housing with tilt stand & surge-safe SMPS', hi: 'मजबूत इंडस्ट्रियल बॉडी, टिल्ट स्टैंड व सर्ज-सेफ SMPS' } },
        { k: { en: 'Compatibility', hi: 'संगतता' }, v: { en: 'Model QSD Digital Load Cells, Thermal/Dot-Matrix Printer, USB, 4G SMS & Jumbo Display', hi: 'मॉडल QSD लोड सेल, प्रिंटर, USB, 4G SMS व जंबो डिस्प्ले' } },
        { k: { en: 'Ideal Applications', hi: 'उपयुक्त उद्योग' }, v: { en: 'Rice Mills, Cold Storages, Highway Dharamkanta & Factory Gates', hi: 'राइस मिल, कोल्ड स्टोरेज, हाईवे धर्मकांटा व फैक्ट्री गेट' } }
      ],
      note: null
    },
    sit: {
      img: 'assets/real_term_sit.webp',
      badge: { en: 'Weighing Electronics • Terminal', hi: 'वेइंग इलेक्ट्रॉनिक्स • टर्मिनल' },
      title: { en: 'SIT / S2IT Digital Weighing Terminal', hi: 'SIT / S2IT डिजिटल वेइंग टर्मिनल' },
      summary: {
        en: 'Heavy-duty metal-body intelligent weighbridge terminal combining high-visibility green LED weight digits with a backlit menu LCD and password-protected record memory.',
        hi: 'मजबूत मेटल बॉडी वाला स्मार्ट टर्मिनल — चमकीली हरी LED डिजिट, बैकलिट LCD मेन्यू और पासवर्ड-सुरक्षित रिकॉर्ड मेमोरी सहित।'
      },
      specs: [
        { k: { en: 'Display / Memory', hi: 'डिस्प्ले / मेमोरी' }, v: { en: 'Dual LED + Backlit LCD • High-capacity weighment record storage', hi: 'डुअल LED + बैकलिट LCD • अधिक तौल रिकॉर्ड स्टोरेज' } },
        { k: { en: 'Enclosure / Build', hi: 'बॉडी / निर्माण' }, v: { en: 'Powder-coated steel cabinet with built-in battery backup', hi: 'पाउडर-कोटेड स्टील बॉडी व इनबिल्ट बैटरी बैकअप' } },
        { k: { en: 'Compatibility', hi: 'संगतता' }, v: { en: 'Digital & Analog Load Cells (QSD 30T), Direct Printer, 4G SMS & Jumbo LED', hi: 'डिजिटल व एनालॉग लोड सेल (QSD 30T), प्रिंटर, 4G SMS व जंबो LED' } },
        { k: { en: 'Ideal Applications', hi: 'उपयुक्त उद्योग' }, v: { en: '24×7 Commercial Weighbridges, Sugar Mills, Mandis & Stone Crushers', hi: '24×7 कमर्शियल धर्मकांटे, शुगर मिल, मंडी व स्टोन क्रशर' } }
      ],
      note: null
    },
    jb: {
      img: 'assets/jb-surge-box.webp',
      badge: { en: 'Weighing Electronics • Protection', hi: 'वेइंग इलेक्ट्रॉनिक्स • सुरक्षा' },
      title: { en: 'JB-4/8 & JB-8/10 Surge Protection Junction Boxes', hi: 'JB-4/8 व JB-8/10 सर्ज प्रोटेक्शन जंक्शन बॉक्स' },
      summary: {
        en: 'IP68 weather-sealed stainless-steel load cell summing boxes equipped with surge-arresting PCB circuitry to protect weighbridge electronics during lightning and monsoon conditions.',
        hi: 'मानसून की नमी और बिजली के वोल्टेज स्पाइक से डिजिटल लोड सेल को बचाने वाले IP68 सील्ड स्टेनलेस स्टील जंक्शन बॉक्स।'
      },
      specs: [
        { k: { en: 'Models / Channels', hi: 'मॉडल / चैनल' }, v: { en: 'JB-4/8 (4 to 8 load cells) • JB-8/10 (8 to 10 load cells)', hi: 'JB-4/8 (4 से 8 लोड सेल) • JB-8/10 (8 से 10 लोड सेल)' } },
        { k: { en: 'Structure / Sealing', hi: 'स्ट्रक्चर / सुरक्षा' }, v: { en: 'Brushed stainless steel housing with metallic PG glands & gasket lid', hi: 'ब्रश्ड स्टेनलेस स्टील बॉक्स, मेटल PG ग्लैंड व गैस्केट ढक्कन' } },
        { k: { en: 'Compatibility', hi: 'संगतता' }, v: { en: 'Model QSD 30T Digital Load Cells & 30T–200T Multi-Cell Decks', hi: 'मॉडल QSD 30T डिजिटल लोड सेल व 30T–200T मल्टी-सेल डेक' } },
        { k: { en: 'Ideal Applications', hi: 'उपयुक्त उद्योग' }, v: { en: 'Outdoor Highway Yards, Crushers, Sugar Mills & Heavy-Rain Zones', hi: 'खुले हाईवे यार्ड, क्रशर, शुगर मिल व भारी बारिश क्षेत्र' } }
      ],
      note: {
        en: 'Standard heavy-duty shielded cable routing supported. Anti-Rat SS Steel Armored Cable (Optional Upgrade) compatible with PG glands.',
        hi: 'स्टैंडर्ड हेवी-ड्यूटी शील्डेड केबल के लिए उपयुक्त। एंटी-रैट SS स्टील आर्मर्ड केबल (वैकल्पिक अपग्रेड) भी PG ग्लैंड में फिट होती है।'
      }
    },
    jumbo: {
      img: 'assets/real_term_jumbo.webp',
      badge: { en: 'Weighing Electronics • Display', hi: 'वेइंग इलेक्ट्रॉनिक्स • डिस्प्ले' },
      title: { en: '1"–4" High-Brightness LED Jumbo Display', hi: '1"–4" हाई-ब्राइटनेस LED जंबो डिस्प्ले' },
      summary: {
        en: 'High-contrast external LED weight repeater allowing truck drivers, yard supervisors, and clients to verify live gross/tare weights clearly from a distance even in bright sunlight.',
        hi: 'तेज धूप में भी दूर से ट्रक ड्राइवर और यार्ड सुपरवाइजर को लाइव वजन साफ दिखाने वाला बाहरी हाई-ब्राइटनेस LED डिस्प्ले।'
      },
      specs: [
        { k: { en: 'Digit Sizes', hi: 'डिजिट साइज' }, v: { en: '1 inch, 2 inch, and 4 inch ultra-bright LED options', hi: '1 इंच, 2 इंच व 4 इंच हाई-ब्राइटनेस LED विकल्प' } },
        { k: { en: 'Structure / Build', hi: 'स्ट्रक्चर / निर्माण' }, v: { en: 'Rigid weather-resistant metal cabinet with wall/cabin mounting', hi: 'मजबूत वेदर-रेसिस्टेंट मेटल बॉडी, वॉल/केबिन माउंटिंग' } },
        { k: { en: 'Compatibility', hi: 'संगतता' }, v: { en: 'RS-232 serial sync with AIT 7", SIT / S2IT & PC weighing systems', hi: 'AIT 7", SIT / S2IT और PC वेइंग सिस्टम से RS-232 कनेक्टिविटी' } },
        { k: { en: 'Ideal Applications', hi: 'उपयुक्त उद्योग' }, v: { en: 'Public Weighbridges, Rice Mills, Highway Yards & Factory Gates', hi: 'पब्लिक धर्मकांटे, राइस मिल, हाईवे यार्ड व फैक्ट्री गेट' } }
      ],
      note: null
    }
  };

  // Product Details Modal logic
  const productModal = document.getElementById('productModal');
  const pmImg = document.getElementById('pmImg');
  const pmBadge = document.getElementById('pmBadge');
  const pmTitle = document.getElementById('pmTitle');
  const pmSummary = document.getElementById('pmSummary');
  const pmSpecs = document.getElementById('pmSpecs');
  const pmNote = document.getElementById('pmNote');
  const pmWa = document.getElementById('pmWa');
  let activeProductKey = null;

  function renderProductModal(key) {
    const item = PRODUCT_DETAILS[key];
    if (!item) return;
    activeProductKey = key;
    pmImg.src = item.img;
    pmImg.alt = item.title[currentLang];
    pmBadge.textContent = item.badge[currentLang];
    pmTitle.textContent = item.title[currentLang];
    pmSummary.textContent = item.summary[currentLang];
    pmSpecs.innerHTML = item.specs.map(s =>
      '<div class="pm-spec-row"><dt>' + s.k[currentLang] + '</dt><dd>' + s.v[currentLang] + '</dd></div>'
    ).join('');
    if (item.note) {
      pmNote.hidden = false;
      pmNote.textContent = item.note[currentLang];
    } else {
      pmNote.hidden = true;
      pmNote.textContent = '';
    }
    pmWa.href = WA_BASE + encodeURIComponent(
      'Hello Pashupati Enterprises, please share technical details and quotation for: ' + item.title.en + ' (Ref: ' + LIC_NO + ').'
    );
  }
  function openProductModal(key) {
    if (!PRODUCT_DETAILS[key]) return;
    renderProductModal(key);
    productModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeProductModal() {
    productModal.classList.remove('open');
    activeProductKey = null;
    if (!lightbox.classList.contains('open')) document.body.style.overflow = '';
  }

  document.addEventListener('click', e => {
    const openBtn = e.target.closest('[data-open-product]');
    if (openBtn) {
      e.preventDefault();
      e.stopPropagation();
      openProductModal(openBtn.getAttribute('data-open-product'));
      return;
    }
    // Let direct Call / WhatsApp anchors inside cards work without triggering modal
    if (e.target.closest('a')) return;
    const card = e.target.closest('[data-product]');
    if (card) openProductModal(card.getAttribute('data-product'));
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest && e.target.closest('[data-product]');
      if (card && !e.target.closest('a, button')) {
        e.preventDefault();
        openProductModal(card.getAttribute('data-product'));
      }
    }
  });
  document.getElementById('pmClose').addEventListener('click', closeProductModal);
  productModal.addEventListener('click', e => { if (e.target === productModal) closeProductModal(); });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbZoom = document.getElementById('lbZoom');
  function updateLb() {
    const g = GALLERY[lbIndex];
    lbImg.src = g.img; lbImg.alt = g.cap[currentLang]; lbImg.classList.remove('zoomed');
    lbZoom.textContent = currentLang === 'hi' ? 'ज़ूम 1.7×' : 'Zoom 1.7×';
    document.getElementById('lbCap').textContent = g.cap[currentLang] + '  (' + (lbIndex + 1) + '/' + GALLERY.length + ')';
    document.getElementById('lbWa').href = WA_BASE + encodeURIComponent('Hello Pashupati Enterprises, please share technical quote for: ' + g.cap.en + '.');
  }
  function openLb(i) { lbIndex = (i + GALLERY.length) % GALLERY.length; updateLb(); lightbox.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeLb() { lightbox.classList.remove('open'); document.body.style.overflow = ''; }
  document.addEventListener('click', e => {
    const trig = e.target.closest('[data-lb-trigger]');
    if (trig) openLb(parseInt(trig.getAttribute('data-lb-trigger'), 10));
  });
  document.getElementById('lbClose').addEventListener('click', closeLb);
  document.getElementById('lbPrev').addEventListener('click', () => { lbIndex = (lbIndex - 1 + GALLERY.length) % GALLERY.length; updateLb(); });
  document.getElementById('lbNext').addEventListener('click', () => { lbIndex = (lbIndex + 1) % GALLERY.length; updateLb(); });
  function toggleZoom() {
    const z = lbImg.classList.toggle('zoomed');
    lbZoom.textContent = z ? (currentLang === 'hi' ? 'सामान्य 1×' : 'Reset 1×') : (currentLang === 'hi' ? 'ज़ूम 1.7×' : 'Zoom 1.7×');
  }
  lbZoom.addEventListener('click', toggleZoom);
  lbImg.addEventListener('click', toggleZoom);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLb(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeProductModal(); closeLb(); }
    if (lightbox.classList.contains('open')) {
      if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % GALLERY.length; updateLb(); }
      if (e.key === 'ArrowLeft') { lbIndex = (lbIndex - 1 + GALLERY.length) % GALLERY.length; updateLb(); }
    }
  });

  // 3-Field Technical Consultation Form -> WhatsApp
  document.getElementById('consultForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const city = document.getElementById('cCity').value.trim();
    const tonnage = document.getElementById('cTonnage').value;
    const msg = 'Hello Pashupati Enterprises,\nName/Firm: ' + name + '\nCity: ' + city + '\nTonnage Needed: ' + tonnage + '\n(Ref: ' + LIC_NO + ')';
    const url = WA_BASE + encodeURIComponent(msg);
    document.getElementById('formWaLink').href = url;
    document.getElementById('formOk').classList.add('show');
    window.open(url, '_blank', 'noopener');
  });

  // EN / हिन्दी toggle
  function setLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.body.classList.toggle('lang-hi', lang === 'hi');
    document.getElementById('langToggle').textContent = lang === 'en' ? 'हिन्दी' : 'English';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (HTML_KEYS.has(k)) { const h = lang === 'hi' ? (HI[k + 'Html'] || EN[k + 'Html']) : EN[k + 'Html']; if (h) el.innerHTML = h; }
      else { const t = lang === 'hi' ? (HI[k] || EN[k]) : EN[k]; if (t !== undefined) el.textContent = t; }
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const k = el.getAttribute('data-i18n-ph');
      el.setAttribute('placeholder', lang === 'hi' ? (HI[k] || EN_PH[k]) : EN_PH[k]);
    });
    renderProjects();
    if (activeProductKey && productModal.classList.contains('open')) renderProductModal(activeProductKey);
  }
  document.getElementById('langToggle').addEventListener('click', () => setLang(currentLang === 'en' ? 'hi' : 'en'));
  document.getElementById('topBtn').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  renderProjects();
})();
