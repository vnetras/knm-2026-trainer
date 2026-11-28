// Authentic Dutch contextual SVG visuals rendered inside DUO Facet question cards
window.KNMVisuals = (function () {
  function wrap(inner, bg = "#f2f7fc") {
    return `<svg viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Situatie afbeelding">
      <rect width="360" height="190" rx="10" fill="${bg}"/>
      ${inner}
    </svg>`;
  }

  const scenes = {
    // Theme 1: Werk en inkomen
    werk_loonstrook: () => wrap(`
      <rect x="35" y="18" width="290" height="154" rx="8" fill="#fff" stroke="#b6c8db" stroke-width="2"/>
      <rect x="35" y="18" width="290" height="32" rx="8" fill="#154273"/>
      <text x="52" y="39" fill="#fff" font-size="13" font-weight="700">LOONSTROOK — MAANDOVERZICHT</text>
      <text x="52" y="72" fill="#1b2430" font-size="12" font-weight="700">Brutoloon:</text>
      <text x="240" y="72" fill="#1b2430" font-size="12" font-weight="700">€ 2.650,00</text>
      <text x="52" y="94" fill="#526274" font-size="11">Loonheffing / Belasting:</text>
      <text x="240" y="94" fill="#b21b1b" font-size="11">- € 412,00</text>
      <text x="52" y="114" fill="#526274" font-size="11">Pensioenpremie:</text>
      <text x="240" y="114" fill="#b21b1b" font-size="11">- € 98,00</text>
      <line x1="50" y1="128" x2="310" y2="128" stroke="#d4dce4" stroke-width="1.5"/>
      <text x="52" y="150" fill="#275937" font-size="14" font-weight="800">Nettoloon (op rekening):</text>
      <text x="235" y="150" fill="#275937" font-size="14" font-weight="800">€ 2.140,00</text>
    `),
    werk_contract: () => wrap(`
      <rect x="42" y="16" width="185" height="158" rx="6" fill="#fff" stroke="#9bb2c9" stroke-width="2"/>
      <rect x="42" y="16" width="185" height="28" rx="6" fill="#01689b"/>
      <text x="55" y="34" fill="#fff" font-size="11" font-weight="700">ARBEIDSCONTRACT</text>
      <line x1="56" y1="62" x2="210" y2="62" stroke="#cbd6e2" stroke-width="5" stroke-linecap="round"/>
      <line x1="56" y1="78" x2="195" y2="78" stroke="#cbd6e2" stroke-width="5" stroke-linecap="round"/>
      <text x="56" y="102" fill="#154273" font-size="10" font-weight="700">• Proeftijd / Uren / CAO</text>
      <text x="56" y="118" fill="#154273" font-size="10" font-weight="700">• Vakantiedagen &amp; loon</text>
      <text x="56" y="152" fill="#526274" font-size="10">Handtekening: ________</text>
      <circle cx="282" cy="70" r="24" fill="#154273"/>
      <circle cx="282" cy="64" r="9" fill="#f7d5b8"/>
      <path d="M266 86 C266 74, 298 74, 298 86" fill="#f7d5b8"/>
      <rect x="242" y="108" width="84" height="52" rx="8" fill="#e17000"/>
      <text x="255" y="131" fill="#fff" font-size="11" font-weight="800">UWV /</text>
      <text x="255" y="147" fill="#fff" font-size="11" font-weight="800">WERK.NL</text>
    `),
    // Theme 2: Omgangsvormen, waarden en normen
    normen_samen: () => wrap(`
      <circle cx="115" cy="72" r="22" fill="#154273"/>
      <circle cx="115" cy="65" r="9" fill="#f3c6a5"/>
      <path d="M98 88 C98 76, 132 76, 132 88" fill="#f3c6a5"/>
      <circle cx="245" cy="72" r="22" fill="#01689b"/>
      <circle cx="245" cy="65" r="9" fill="#d99b6c"/>
      <path d="M228 88 C228 76, 262 76, 262 88" fill="#d99b6c"/>
      <rect x="148" y="42" width="64" height="32" rx="10" fill="#fff" stroke="#01689b" stroke-width="2"/>
      <text x="160" y="62" fill="#154273" font-size="12" font-weight="800">Halló!</text>
      <rect x="52" y="116" width="256" height="52" rx="10" fill="#fff" stroke="#b6c8db" stroke-width="2"/>
      <text x="180" y="138" text-anchor="middle" fill="#154273" font-size="12" font-weight="800">Gelijkwaardigheid &amp; Vrijheid</text>
      <text x="180" y="156" text-anchor="middle" fill="#526274" font-size="11">Afspraken • Op tijd komen • Directheid • Respect</text>
    `, "#f4f8fc"),
    // Theme 3: Wonen
    wonen_huis: () => wrap(`
      <polygon points="180,22 92,82 268,82" fill="#ae1c28"/>
      <rect x="108" y="82" width="144" height="86" fill="#fff" stroke="#154273" stroke-width="2.5"/>
      <rect x="164" y="118" width="32" height="50" fill="#154273"/>
      <rect x="122" y="96" width="28" height="26" fill="#d9ebf7" stroke="#01689b" stroke-width="1.5"/>
      <rect x="210" y="96" width="28" height="26" fill="#d9ebf7" stroke="#01689b" stroke-width="1.5"/>
      <rect x="20" y="114" width="70" height="54" rx="6" fill="#275937"/>
      <text x="55" y="137" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">GFT /</text>
      <text x="55" y="152" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">AFVAL</text>
      <rect x="270" y="114" width="72" height="54" rx="6" fill="#e17000"/>
      <text x="306" y="137" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">HUUR &amp;</text>
      <text x="306" y="152" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">TOESLAG</text>
    `),
    // Theme 4: Gezondheid en gezondheidszorg
    zorg_huisarts: () => wrap(`
      <rect x="36" y="22" width="146" height="146" rx="10" fill="#fff" stroke="#01689b" stroke-width="2"/>
      <rect x="97" y="42" width="24" height="58" rx="4" fill="#b21b1b"/>
      <rect x="80" y="59" width="58" height="24" rx="4" fill="#b21b1b"/>
      <text x="109" y="128" text-anchor="middle" fill="#154273" font-size="13" font-weight="800">HUISARTS</text>
      <text x="109" y="146" text-anchor="middle" fill="#526274" font-size="10">Eerste aanspreekpunt</text>
      <rect x="202" y="22" width="124" height="66" rx="10" fill="#b21b1b"/>
      <text x="264" y="52" text-anchor="middle" fill="#fff" font-size="22" font-weight="900">112</text>
      <text x="264" y="72" text-anchor="middle" fill="#ffe1e1" font-size="10" font-weight="700">LEVENSGEVAAR</text>
      <rect x="202" y="102" width="124" height="66" rx="10" fill="#154273"/>
      <text x="264" y="128" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">HUISARTSENPOST</text>
      <text x="264" y="146" text-anchor="middle" fill="#cfe4f5" font-size="10">Avond / Nacht /</text>
      <text x="264" y="159" text-anchor="middle" fill="#cfe4f5" font-size="10">Weekend (spoed)</text>
    `, "#fdf6f6"),
    // Theme 5: Geschiedenis en geografie
    geschiedenis_nl: () => wrap(`
      <rect x="26" y="20" width="146" height="150" rx="10" fill="#fff" stroke="#b6c8db" stroke-width="2"/>
      <rect x="44" y="34" width="110" height="14" fill="#ae1c28"/>
      <rect x="44" y="48" width="110" height="14" fill="#ffffff" stroke="#d4dce4"/>
      <rect x="44" y="62" width="110" height="14" fill="#21468b"/>
      <text x="99" y="100" text-anchor="middle" fill="#154273" font-size="12" font-weight="800">NEDERLAND</text>
      <text x="99" y="118" text-anchor="middle" fill="#526274" font-size="10">12 Provincies</text>
      <text x="99" y="134" text-anchor="middle" fill="#526274" font-size="10">Hoofdstad: Amsterdam</text>
      <text x="99" y="150" text-anchor="middle" fill="#526274" font-size="10">Regering: Den Haag</text>
      <rect x="188" y="20" width="146" height="150" rx="10" fill="#154273"/>
      <text x="261" y="48" text-anchor="middle" fill="#ffb612" font-size="12" font-weight="800">TIJDLIJN</text>
      <text x="202" y="74" fill="#fff" font-size="11">• 1568–1648: 80-j. Oorlog</text>
      <text x="202" y="96" fill="#fff" font-size="11">• 1940–1945: WO II</text>
      <text x="202" y="118" fill="#ffe39b" font-size="11" font-weight="700">• Holocaust &amp; 4/5 mei</text>
      <text x="202" y="140" fill="#fff" font-size="11">• 1953: Watersnoodramp</text>
      <text x="202" y="160" fill="#cfe4f5" font-size="10">• EU &amp; Euro (2002)</text>
    `),
    // Theme 6: Instanties & DigiD
    instanties_digid: () => wrap(`
      <rect x="28" y="22" width="150" height="146" rx="10" fill="#fff" stroke="#e17000" stroke-width="2.5"/>
      <rect x="28" y="22" width="150" height="36" rx="8" fill="#e17000"/>
      <text x="103" y="46" text-anchor="middle" fill="#fff" font-size="16" font-weight="900">DigiD</text>
      <text x="103" y="84" text-anchor="middle" fill="#1b2430" font-size="11" font-weight="700">Digitale identiteit</text>
      <text x="103" y="104" text-anchor="middle" fill="#526274" font-size="10">• Strikt persoonlijk</text>
      <text x="103" y="121" text-anchor="middle" fill="#526274" font-size="10">• NOOIT delen!</text>
      <text x="103" y="138" text-anchor="middle" fill="#526274" font-size="10">• MijnOverheid.nl</text>
      <text x="103" y="155" text-anchor="middle" fill="#526274" font-size="10">• BSN-nummer</text>
      <rect x="194" y="22" width="138" height="42" rx="8" fill="#154273"/>
      <text x="263" y="48" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">GEMEENTE (BRP)</text>
      <rect x="194" y="74" width="138" height="42" rx="8" fill="#01689b"/>
      <text x="263" y="100" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">BELASTINGDIENST</text>
      <rect x="194" y="126" width="138" height="42" rx="8" fill="#275937"/>
      <text x="263" y="152" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">IND / DUO / SVB</text>
    `),
    // Theme 7: Staatsinrichting en rechtsstaat
    staat_rechtsstaat: () => wrap(`
      <rect x="28" y="20" width="152" height="150" rx="10" fill="#fff" stroke="#154273" stroke-width="2"/>
      <text x="104" y="44" text-anchor="middle" fill="#154273" font-size="12" font-weight="800">GRONDWET — ART. 1</text>
      <line x1="46" y1="54" x2="162" y2="54" stroke="#e17000" stroke-width="2.5"/>
      <text x="104" y="76" text-anchor="middle" fill="#1b2430" font-size="10.5" font-weight="700">Iedereen is gelijk</text>
      <text x="104" y="94" text-anchor="middle" fill="#1b2430" font-size="10.5" font-weight="700">voor de wet.</text>
      <text x="104" y="118" text-anchor="middle" fill="#b21b1b" font-size="10.5" font-weight="800">Discriminatie is</text>
      <text x="104" y="134" text-anchor="middle" fill="#b21b1b" font-size="10.5" font-weight="800">verboden!</text>
      <text x="104" y="156" text-anchor="middle" fill="#526274" font-size="9.5">Wet boven religie/cultuur</text>
      <rect x="196" y="20" width="136" height="150" rx="10" fill="#154273"/>
      <text x="264" y="45" text-anchor="middle" fill="#ffb612" font-size="11.5" font-weight="800">DEMOCRATIE</text>
      <text x="208" y="72" fill="#fff" font-size="10.5">• Tweede Kamer (150)</text>
      <text x="208" y="92" fill="#fff" font-size="10.5">• Eerste Kamer (75)</text>
      <text x="208" y="112" fill="#fff" font-size="10.5">• Kabinet &amp; Koning</text>
      <text x="208" y="132" fill="#fff" font-size="10.5">• Onafhankelijke rechter</text>
      <text x="208" y="154" fill="#ffe39b" font-size="10.5" font-weight="700">• Zelfbeschikkingsrecht</text>
    `),
    // Theme 8: Onderwijs en opvoeding
    onderwijs_school: () => wrap(`
      <rect x="26" y="20" width="308" height="150" rx="10" fill="#fff" stroke="#01689b" stroke-width="2"/>
      <text x="180" y="42" text-anchor="middle" fill="#154273" font-size="12.5" font-weight="800">NEDERLANDS ONDERWIJSSYSTEEM</text>
      <rect x="44" y="54" width="272" height="26" rx="5" fill="#d9ebf7"/>
      <text x="180" y="71" text-anchor="middle" fill="#154273" font-size="11" font-weight="700">Basisschool (4–12 jaar • Leerplicht vanaf 5 jaar)</text>
      <rect x="44" y="90" width="84" height="28" rx="5" fill="#e17000"/>
      <text x="86" y="108" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">VMBO (4 jr)</text>
      <rect x="138" y="90" width="84" height="28" rx="5" fill="#01689b"/>
      <text x="180" y="108" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">HAVO (5 jr)</text>
      <rect x="232" y="90" width="84" height="28" rx="5" fill="#154273"/>
      <text x="274" y="108" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">VWO (6 jr)</text>
      <rect x="44" y="128" width="84" height="26" rx="5" fill="#fff4e5" stroke="#e17000"/>
      <text x="86" y="145" text-anchor="middle" fill="#9e4b00" font-size="11" font-weight="800">MBO</text>
      <rect x="138" y="128" width="84" height="26" rx="5" fill="#e5f0f7" stroke="#01689b"/>
      <text x="180" y="145" text-anchor="middle" fill="#01689b" font-size="11" font-weight="800">HBO</text>
      <rect x="232" y="128" width="84" height="26" rx="5" fill="#e6f4ea" stroke="#275937"/>
      <text x="274" y="145" text-anchor="middle" fill="#275937" font-size="11" font-weight="800">WO (Univ.)</text>
    `),
  };

  const themeFallback = {
    1: "werk_loonstrook",
    2: "normen_samen",
    3: "wonen_huis",
    4: "zorg_huisarts",
    5: "geschiedenis_nl",
    6: "instanties_digid",
    7: "staat_rechtsstaat",
    8: "onderwijs_school",
  };

  function render(visualKey, themeId) {
    const key = scenes[visualKey] ? visualKey : (themeFallback[themeId] || "staat_rechtsstaat");
    return scenes[key]();
  }

  return { render };
})();
