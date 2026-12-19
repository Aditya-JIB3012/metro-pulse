const STYLES = {
  light: "https://tiles.openfreemap.org/styles/positron",
  dark: "https://tiles.openfreemap.org/styles/dark",
};

const I18N = {
  en: {
    search: "Search",
    searchPlaceholder: "Search station, line, or destination…",
    scheduled: "SCHEDULED",
    trains: "trains",
    lines: "Lines",
    layers: "Layers",
    sources: "ⓘ Sources",
    cityBengaluru: "Bengaluru",
    cityChennai: "Chennai",
    cityDelhi: "Delhi",
    cityHyderabad: "Hyderabad",
    cityJaipur: "Jaipur",
    cityKochi: "Kochi",
    cityKolkata: "Kolkata",
    cityMumbai: "Mumbai",
    simTitle: "Schedule Simulation",
    simNote: "Positions are simulated from official GTFS timetables (no public live GPS feed exists).",
    serviceDay: "Service Day",
    speed: "Speed",
    timeOfDay: "Time of Day",
    resetLive: "Reset to Current IST Time",
    metroLines: "Metro Lines",
    allNone: "All / None",
    mapLayers: "Map Layers",
    layerTrains: "Metro trains (simulated)",
    layerLines: "Metro lines",
    layerStations: "Stations",
    layerLabels: "Station names",
    layerDepots: "Depots",
    aboutTitle: "About MetroPulse",
    aboutIntro: "<strong>Schedule-Simulated Tracker:</strong> Indian metro networks do not publish public real-time train GPS or signaling feeds. Train positions, speeds, and countdowns here are computed in real time from official GTFS schedules.",
    dataSourcesHeading: "Data Sources",
    srcBengaluru: "Bengaluru (Namma Metro):",
    srcDelhi: "Delhi (DMRC):",
    srcDelhiDesc: "Open Transit Data Delhi / DMRC GTFS",
    srcKochiMumbai: "Chennai, Hyderabad, Jaipur, Kochi, Kolkata & Mumbai:",
    srcBasemap: "Base Map:",
    welcomeTitle: "Welcome to MetroPulse",
    welcomeSubtitle: "Bengaluru · Chennai · Delhi · Hyderabad · Jaipur · Kochi · Kolkata · Mumbai",
    welcomeIntro: "Explore India's metro networks on an interactive map with real-time schedule-simulated train movements, station countdowns, and depot locations.",
    wFeat1Title: "Moving Trains & Arrows",
    wFeat1Desc: "Colored markers with directional arrows show where trains are right now from official GTFS timetables. Click any train to view its stops or follow it.",
    wFeat2Title: "Stations, Countdowns & Depots",
    wFeat2Desc: "Click any station (or use Search) for next 60-minute departures and walking distance. Square D markers show metro depots.",
    wFeat3Title: "Time Travel & Speed",
    wFeat3Desc: "Tap ⏱ 1× at the top to scrub to any time of day, switch service days, or watch trains move at 10× / 60× speed.",
    wFeat4Title: "Cities, Filters & Languages",
    wFeat4Desc: "Switch cities at the top-left, filter routes in Lines, toggle map overlays in Layers, or switch to regional languages & dark mode.",
    welcomeCta: "Explore Map",
  },
  kn: {
    search: "ಹುಡುಕಿ",
    searchPlaceholder: "ನಿಲ್ದಾಣ, ಮಾರ್ಗ ಅಥವಾ ಗಮ್ಯಸ್ಥಾನ ಹುಡುಕಿ…",
    scheduled: "ನಿಗದಿತ",
    trains: "ರೈಲುಗಳು",
    lines: "ಮಾರ್ಗಗಳು",
    layers: "ಪದರಗಳು",
    sources: "ⓘ ಮೂಲಗಳು",
    cityBengaluru: "ಬೆಂಗಳೂರು",
    cityChennai: "ಚೆನ್ನೈ",
    cityDelhi: "ದೆಹಲಿ",
    cityHyderabad: "ಹೈದರಾಬಾದ್",
    cityJaipur: "ಜೈಪುರ",
    cityKochi: "ಕೊಚ್ಚಿ",
    cityKolkata: "ಕೋಲ್ಕತ್ತಾ",
    cityMumbai: "ಮುಂಬೈ",
    simTitle: "ವೇಳಾಪಟ್ಟಿ ಸಿಮ್ಯುಲೇಶನ್",
    simNote: "ರೈಲುಗಳ ಸ್ಥಾನಗಳನ್ನು ಅಧಿಕೃತ GTFS ವೇಳಾಪಟ್ಟಿಯಿಂದ ಲೆಕ್ಕಹಾಕಲಾಗಿದೆ (ಲೈವ್ GPS ಫೀಡ್ ಲಭ್ಯವಿಲ್ಲ).",
    serviceDay: "ಸೇವಾ ದಿನ",
    speed: "ವೇಗ",
    timeOfDay: "ದಿನದ ಸಮಯ",
    resetLive: "ಪ್ರಸ್ತುತ IST ಸಮಯಕ್ಕೆ ಮರುಹೊಂದಿಸಿ",
    metroLines: "ಮೆಟ್ರೋ ಮಾರ್ಗಗಳು",
    allNone: "ಎಲ್ಲಾ / ಯಾವುದೂ ಇಲ್ಲ",
    mapLayers: "ನಕ್ಷೆ ಪದರಗಳು",
    layerTrains: "ಮೆಟ್ರೋ ರೈಲುಗಳು (ನಿಗದಿತ)",
    layerLines: "ಮೆಟ್ರೋ ಮಾರ್ಗಗಳು",
    layerStations: "ನಿಲ್ದಾಣಗಳು",
    layerLabels: "ನಿಲ್ದಾಣಗಳ ಹೆಸರು",
    layerDepots: "ಡಿಪೋಗಳು",
    aboutTitle: "MetroPulse ಬಗ್ಗೆ",
    aboutIntro: "<strong>ವೇಳಾಪಟ್ಟಿ-ಆಧಾರಿತ ಟ್ರ್ಯಾಕರ್:</strong> ಭಾರತೀಯ ಮೆಟ್ರೋ ಜಾಲಗಳು ಸಾರ್ವಜನಿಕ ಲೈವ್ ರೈಲು GPS ಫೀಡ್ ಅನ್ನು ಪ್ರಕಟಿಸುವುದಿಲ್ಲ. ಇಲ್ಲಿ ತೋರಿಸುವ ರೈಲುಗಳ ಸ್ಥಾನ, ವೇಗ ಮತ್ತು ಸಮಯವನ್ನು ಅಧಿಕೃತ GTFS ವೇಳಾಪಟ್ಟಿಯಿಂದ ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತದೆ.",
    dataSourcesHeading: "ದತ್ತಾಂಶ ಮೂಲಗಳು",
    srcBengaluru: "ಬೆಂಗಳೂರು (ನಮ್ಮ ಮೆಟ್ರೋ):",
    srcDelhi: "ದೆಹಲಿ (DMRC):",
    srcDelhiDesc: "ಓಪನ್ ಟ್ರಾನ್ಸಿಟ್ ಡೇಟಾ ದೆಹಲಿ / DMRC GTFS",
    srcKochiMumbai: "ಚೆನ್ನೈ, ಹೈದರಾಬಾದ್, ಜೈಪುರ, ಕೊಚ್ಚಿ, ಕೋಲ್ಕತ್ತಾ & ಮುಂಬೈ:",
    srcBasemap: "ಮೂಲ ನಕ್ಷೆ:",
    welcomeTitle: "MetroPulse ಗೆ ಸ್ವಾಗತ",
    welcomeSubtitle: "ಬೆಂಗಳೂರು · ಚೆನ್ನೈ · ದೆಹಲಿ · ಹೈದರಾಬಾದ್ · ಜೈಪುರ · ಕೊಚ್ಚಿ · ಕೋಲ್ಕತ್ತಾ · ಮುಂಬೈ",
    welcomeIntro: "ಅಧಿಕೃತ GTFS ವೇಳಾಪಟ್ಟಿಯ ಆಧಾರದ ಮೇಲೆ ರೈಲುಗಳ ಸಂಚಾರ, ನಿಲ್ದಾಣದ ನಿರ್ಗಮನ ಸಮಯ ಮತ್ತು ಡಿಪೋಗಳ ಸ್ಥಳಗಳನ್ನು ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ.",
    wFeat1Title: "ಚಲಿಸುವ ರೈಲುಗಳು ಮತ್ತು ದಿಕ್ಕಿನ ಬಾಣಗಳು",
    wFeat1Desc: "ಬಣ್ಣದ ಗುರುತುಗಳು ಮತ್ತು ಬಾಣಗಳು ರೈಲುಗಳು ಈಗ ಎಲ್ಲಿವೆ ಎಂಬುದನ್ನು ತೋರಿಸುತ್ತವೆ. ನಿಲುಗಡೆಗಳನ್ನು ನೋಡಲು ಯಾವುದೇ ರೈಲನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ.",
    wFeat2Title: "ನಿಲ್ದಾಣಗಳು, ಸಮಯ ಮತ್ತು ಡಿಪೋಗಳು",
    wFeat2Desc: "ಮುಂದಿನ 60 ನಿಮಿಷಗಳ ರೈಲು ಸಮಯವನ್ನು ನೋಡಲು ನಿಲ್ದಾಣವನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ. ಚೌಕದ D ಗುರುತುಗಳು ಮೆಟ್ರೋ ಡಿಪೋಗಳನ್ನು ತೋರಿಸುತ್ತವೆ.",
    wFeat3Title: "ಸಮಯ ಮತ್ತು ವೇಗ ನಿಯಂತ್ರಣ",
    wFeat3Desc: "ದಿನದ ಯಾವುದೇ ಸಮಯವನ್ನು ನೋಡಲು ಅಥವಾ 10× / 60× ವೇಗದಲ್ಲಿ ರೈಲುಗಳನ್ನು ನೋಡಲು ⏱ 1× ಒತ್ತಿರಿ.",
    wFeat4Title: "ನಗರಗಳು, ಫಿಲ್ಟರ್‌ಗಳು ಮತ್ತು ಭಾಷೆ",
    wFeat4Desc: "ಮೇಲ್ಭಾಗದಲ್ಲಿ ನಗರಗಳನ್ನು ಬದಲಾಯಿಸಿ, Lines ನಲ್ಲಿ ಮಾರ್ಗಗಳನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ, ಅಥವಾ ಡಾರ್ಕ್ ಮೋಡ್ ಬಳಸಿ.",
    welcomeCta: "ನಕ್ಷೆ ನೋಡಿ",
  },
  hi: {
    search: "खोजें",
    searchPlaceholder: "स्टेशन, लाइन या गंतव्य खोजें…",
    scheduled: "निर्धारित",
    trains: "ट्रेनें",
    lines: "लाइनें",
    layers: "लेयर्स",
    sources: "ⓘ स्रोत",
    cityBengaluru: "बेंगलुरु",
    cityChennai: "चेन्नई",
    cityDelhi: "दिल्ली",
    cityHyderabad: "हैदराबाद",
    cityJaipur: "जयपुर",
    cityKochi: "कोच्चि",
    cityKolkata: "कोलकाता",
    cityMumbai: "मुंबई",
    simTitle: "समय-सारिणी सिमुलेशन",
    simNote: "ट्रेनों की स्थिति आधिकारिक GTFS समय-सारिणी से अनुमानित है (सार्वजनिक लाइव GPS उपलब्ध नहीं है)।",
    serviceDay: "सेवा दिवस",
    speed: "गति",
    timeOfDay: "दिन का समय",
    resetLive: "वर्तमान IST समय पर रीसेट करें",
    metroLines: "मेट्रो लाइनें",
    allNone: "सभी / कोई नहीं",
    mapLayers: "मैप लेयर्स",
    layerTrains: "मेट्रो ट्रेनें (निर्धारित)",
    layerLines: "मेट्रो लाइनें",
    layerStations: "स्टेशन",
    layerLabels: "स्टेशन के नाम",
    layerDepots: "डिपो",
    aboutTitle: "MetroPulse के बारे में",
    aboutIntro: "<strong>समय-सारिणी आधारित ट्रैकर:</strong> भारतीय मेट्रो नेटवर्क सार्वजनिक लाइव ट्रेन GPS डेटा जारी नहीं करते। यहाँ दिखने वाली ट्रेन स्थिति, गति और समय आधिकारिक GTFS समय-सारिणी से गणना किए जाते हैं।",
    dataSourcesHeading: "डेटा स्रोत",
    srcBengaluru: "बेंगलुरु (नम्मा मेट्रो):",
    srcDelhi: "दिल्ली (DMRC):",
    srcDelhiDesc: "ओपन ट्रांज़िट डेटा दिल्ली / DMRC GTFS",
    srcKochiMumbai: "चेन्नई, हैदराबाद, जयपुर, कोच्चि, कोलकाता और मुंबई:",
    srcBasemap: "बेस मैप:",
    welcomeTitle: "MetroPulse में आपका स्वागत है",
    welcomeSubtitle: "बेंगलुरु · चेन्नई · दिल्ली · हैदराबाद · जयपुर · कोच्चि · कोलकाता · मुंबई",
    welcomeIntro: "आधिकारिक GTFS समय-सारिणी के आधार पर ट्रेनों की रीयल-टाइम स्थिति, स्टेशन काउंटडाउन और डिपो की जानकारी इंटरैक्टिव मैप पर देखें।",
    wFeat1Title: "चलती ट्रेनें और दिशा तीर",
    wFeat1Desc: "तीर वाले रंगीन मार्कर दिखाते हैं कि ट्रेनें अभी कहाँ और किस दिशा में जा रही हैं। स्टॉप देखने के लिए किसी भी ट्रेन पर क्लिक करें।",
    wFeat2Title: "स्टेशन, समय और डिपो",
    wFeat2Desc: "अगले 60 मिनट की ट्रेनें देखने के लिए किसी भी स्टेशन पर क्लिक करें (या खोजें)। चौकोर D आइकन मेट्रो डिपो दिखाते हैं।",
    wFeat3Title: "समय और गति नियंत्रण",
    wFeat3Desc: "दिन का कोई भी समय देखने या 10× / 60× गति से ट्रेनों को चलते देखने के लिए ऊपर ⏱ 1× पर टैप करें।",
    wFeat4Title: "शहर, फ़िल्टर और भाषाएँ",
    wFeat4Desc: "ऊपर बाईं ओर शहर बदलें, Lines से रूट चुनें, Layers से मैप बदलें, या हिंदी व डार्क मोड चालू करें।",
    welcomeCta: "मैप देखें",
  },
  ml: {
    search: "തിരയുക",
    searchPlaceholder: "സ്റ്റേഷൻ, ലൈൻ അല്ലെങ്കിൽ ലക്ഷ്യസ്ഥാനം തിരയുക…",
    scheduled: "ഷെഡ്യൂൾ",
    trains: "ട്രെയിനുകൾ",
    lines: "ലൈനുകൾ",
    layers: "ലെയറുകൾ",
    sources: "ⓘ ഉറവിടങ്ങൾ",
    cityBengaluru: "ബെംഗളൂരു",
    cityChennai: "ചെന്നൈ",
    cityDelhi: "ഡൽഹി",
    cityHyderabad: "ഹൈദരാബാദ്",
    cityJaipur: "ജയ്പൂർ",
    cityKochi: "കൊച്ചി",
    cityKolkata: "കൊൽക്കത്ത",
    cityMumbai: "മുംബൈ",
    simTitle: "ടൈംടേബിൾ സിമുലേഷൻ",
    simNote: "ഔദ്യോഗിക GTFS സമയക്രമത്തിൽ നിന്നാണ് ട്രെയിനുകളുടെ സ്ഥാനം കണക്കാക്കുന്നത് (തത്സമയ GPS ഫീഡ് ലഭ്യമല്ല).",
    serviceDay: "സർവീസ് ദിവസം",
    speed: "വേഗത",
    timeOfDay: "സമയം",
    resetLive: "നിലവിലെ IST സമയത്തേക്ക് മാറ്റുക",
    metroLines: "മെട്രോ ലൈനുകൾ",
    allNone: "എല്ലാം / ഒന്നുമില്ല",
    mapLayers: "മാപ്പ് ലെയറുകൾ",
    layerTrains: "മെട്രോ ട്രെയിനുകൾ (ഷെഡ്യൂൾ)",
    layerLines: "മെട്രോ ലൈനുകൾ",
    layerStations: "സ്റ്റേഷനുകൾ",
    layerLabels: "സ്റ്റേഷനുകളുടെ പേര്",
    layerDepots: "ഡിപ്പോകൾ",
    aboutTitle: "MetroPulse-നെക്കുറിച്ച്",
    aboutIntro: "<strong>ടൈംടേബിൾ അധിഷ്ഠിത ട്രാക്കർ:</strong> ഇന്ത്യൻ മെട്രോ ശൃംഖലകൾ പൊതുവായ ലൈവ് ട്രെയിൻ GPS വിവരങ്ങൾ നൽകുന്നില്ല. ഇവിടെ കാണുന്ന ട്രെയിൻ സ്ഥാനങ്ങളും സമയവും ഔദ്യോഗിക GTFS ഷെഡ്യൂളിൽ നിന്നാണ് കണക്കാക്കുന്നത്.",
    dataSourcesHeading: "ഡാറ്റാ ഉറവിടങ്ങൾ",
    srcBengaluru: "ബെംഗളൂരു (നമ്മ മെട്രോ):",
    srcDelhi: "ഡൽഹി (DMRC):",
    srcDelhiDesc: "ഓപ്പൺ ട്രാൻസിറ്റ് ഡാറ്റ ഡൽഹി / DMRC GTFS",
    srcKochiMumbai: "ചെന്നൈ, ഹൈദരാബാദ്, ജയ്പൂർ, കൊച്ചി, കൊൽക്കത്ത & മുംബൈ:",
    srcBasemap: "അടിസ്ഥാന മാപ്പ്:",
    welcomeTitle: "MetroPulse-ലേക്ക് സ്വാഗതം",
    welcomeSubtitle: "ബെംഗളൂരു · ചെന്നൈ · ഡൽഹി · ഹൈദരാബാദ് · ജയ്പൂർ · കൊച്ചി · കൊൽക്കത്ത · മുംബൈ",
    welcomeIntro: "ഔദ്യോഗിക GTFS സമയക്രമം അടിസ്ഥാനമാക്കി ട്രെയിനുകളുടെ നീക്കം, സ്റ്റേഷൻ സമയങ്ങൾ, ഡിപ്പോകൾ എന്നിവ മാപ്പിൽ തത്സമയം കാണുക.",
    wFeat1Title: "നീങ്ങുന്ന ട്രെയിനുകളും ദിശാസൂചിയും",
    wFeat1Desc: "അടയാളങ്ങളിലെ അമ്പടയാളങ്ങൾ ട്രെയിനുകൾ ഇപ്പോൾ എവിടെയാണെന്നും ഏത് ദിശയിലേക്കാണെന്നും കാണിക്കുന്നു. സ്റ്റോപ്പുകൾ കാണാൻ ട്രെയിനിൽ ക്ലിക്ക് ചെയ്യുക.",
    wFeat2Title: "സ്റ്റേഷനുകൾ, സമയങ്ങൾ, ഡിപ്പോകൾ",
    wFeat2Desc: "അടുത്ത 60 മിനിറ്റിലെ ട്രെയിനുകൾ കാണാൻ സ്റ്റേഷനിൽ ക്ലിക്ക് ചെയ്യുക. ചതുരാകൃതിയിലുള്ള D അടയാളങ്ങൾ ഡിപ്പോകളെ കാണിക്കുന്നു.",
    wFeat3Title: "സമയവും വേഗതയും",
    wFeat3Desc: "ദിവസത്തിലെ ഏത് സമയവും കാണാനോ 10× / 60× വേഗതയിൽ കാണാനോ മുകളിൽ ⏱ 1× അമർത്തുക.",
    wFeat4Title: "നഗരങ്ങൾ, ഫിൽട്ടറുകൾ, ഭാഷ",
    wFeat4Desc: "മുകളിൽ ഇടതുവശത്ത് നഗരം മാറ്റുക, Lines വഴി റൂട്ടുകൾ തിരഞ്ഞെടുക്കുക, അല്ലെങ്കിൽ മലയാളം & ഡാർക്ക് മോഡ് ഉപയോഗിക്കുക.",
    welcomeCta: "മാപ്പ് തുറക്കുക",
  },
  mr: {
    search: "शोधा",
    searchPlaceholder: "स्थानक, मार्ग किंवा गंतव्य शोधा…",
    scheduled: "नियोजित",
    trains: "गाड्या",
    lines: "मार्ग",
    layers: "थरांचे स्तर",
    sources: "ⓘ स्रोत",
    cityBengaluru: "बेंगळुरू",
    cityChennai: "चेन्नई",
    cityDelhi: "दिल्ली",
    cityHyderabad: "हैदराबाद",
    cityJaipur: "जयपूर",
    cityKochi: "कोची",
    cityKolkata: "कोलकाता",
    cityMumbai: "मुंबई",
    simTitle: "वेळापत्रक सिम्युलेशन",
    simNote: "गाड्यांची स्थिती अधिकृत GTFS वेळापत्रकावरून मोजली जाते (थेट GPS फीड उपलब्ध नाही).",
    serviceDay: "सेवा दिवस",
    speed: "वेग",
    timeOfDay: "दिवसाची वेळ",
    resetLive: "सध्याच्या IST वेळेवर रीसेट करा",
    metroLines: "मेट्रो मार्ग",
    allNone: "सर्व / काहीही नाही",
    mapLayers: "नकाशा स्तर",
    layerTrains: "मेट्रो गाड्या (नियोजित)",
    layerLines: "मेट्रो मार्ग",
    layerStations: "स्थानके",
    layerLabels: "स्थानकांची नावे",
    layerDepots: "डेपो",
    aboutTitle: "MetroPulse बद्दल",
    aboutIntro: "<strong>वेळापत्रकावर आधारित ट्रॅकर:</strong> भारतीय मेट्रो नेटवर्क सार्वजनिक थेट ट्रेन GPS डेटा देत नाहीत. येथे दिसणारी ट्रेनची स्थिती, वेग आणि वेळा अधिकृत GTFS वेळापत्रकावरून मोजल्या जातात.",
    dataSourcesHeading: "डेटा स्रोत",
    srcBengaluru: "बेंगळुरू (नम्मा मेट्रो):",
    srcDelhi: "दिल्ली (DMRC):",
    srcDelhiDesc: "ओपन ट्रान्झिट डेटा दिल्ली / DMRC GTFS",
    srcKochiMumbai: "चेन्नई, हैदराबाद, जयपूर, कोची, कोलकाता आणि मुंबई:",
    srcBasemap: "बेस मॅप:",
    welcomeTitle: "MetroPulse मध्ये स्वागत आहे",
    welcomeSubtitle: "बेंगळुरू · चेन्नई · दिल्ली · हैदराबाद · जयपूर · कोची · कोलकाता · मुंबई",
    welcomeIntro: "अधिकृत GTFS वेळापत्रकानुसार गाड्यांची हालचाल, स्थानकांवरील वेळा आणि डेपोची माहिती नकाशावर पहा.",
    wFeat1Title: "धावणाऱ्या गाड्या आणि दिशा बाण",
    wFeat1Desc: "बाण असलेले रंगीत आयकॉन गाड्या सध्या कुठे व कोणत्या दिशेने जात आहेत ते दाखवतात. थांबे पाहण्यासाठी कोणत्याही गाडीवर क्लिक करा.",
    wFeat2Title: "स्थानके, वेळा आणि डेपो",
    wFeat2Desc: "पुढील ६० मिनिटांच्या गाड्या पाहण्यासाठी कोणत्याही स्थानकावर क्लिक करा. चौकोनी D चिन्हे मेट्रो डेपो दाखवतात.",
    wFeat3Title: "वेळ आणि वेग नियंत्रण",
    wFeat3Desc: "दिवसाची कोणतीही वेळ पाहण्यासाठी किंवा 10× / 60× वेगाने गाड्या पाहण्यासाठी वर ⏱ 1× वर टॅप करा.",
    wFeat4Title: "शहरे, फिल्टर आणि भाषा",
    wFeat4Desc: "वर डावीकडे शहर बदला, Lines मधून मार्ग निवडा, किंवा मराठी व डार्क मोड वापरा.",
    welcomeCta: "नकाशा पहा",
  },
  ta: {
    search: "தேடு",
    searchPlaceholder: "நிலையம், வழித்தடம் அல்லது இலக்கைத் தேடு…",
    scheduled: "அட்டவணை",
    trains: "ரயில்கள்",
    lines: "வழித்தடங்கள்",
    layers: "அடுக்குகள்",
    sources: "ⓘ ஆதாரங்கள்",
    cityBengaluru: "பெங்களூரு",
    cityChennai: "சென்னை",
    cityDelhi: "டெல்லி",
    cityHyderabad: "ஹைதராபாத்",
    cityJaipur: "ஜெய்ப்பூர்",
    cityKochi: "கொச்சி",
    cityKolkata: "கொல்கத்தா",
    cityMumbai: "மும்பை",
    simTitle: "அட்டவணை உருவகப்படுத்துதல்",
    simNote: "அதிகாரப்பூர்வ GTFS நேர அட்டவணையிலிருந்து ரயில் நிலைகள் கணக்கிடப்படுகின்றன (பொது நேரடி GPS தரவு இல்லை).",
    serviceDay: "சேவை நாள்",
    speed: "வேகம்",
    timeOfDay: "நேரம்",
    resetLive: "தற்போதைய IST நேரத்திற்கு மீட்டமை",
    metroLines: "மெட்ரோ வழித்தடங்கள்",
    allNone: "அனைத்தும் / எதுவுமில்லை",
    mapLayers: "வரைபட அடுக்குகள்",
    layerTrains: "மெட்ரோ ரயில்கள் (திட்டமிட்டது)",
    layerLines: "மெட்ரோ வழித்தடங்கள்",
    layerStations: "நிலையங்கள்",
    layerLabels: "நிலையப் பெயர்கள்",
    layerDepots: "டிப்போக்கள்",
    aboutTitle: "MetroPulse பற்றி",
    aboutIntro: "<strong>அட்டவணை அடிப்படையிலான டிராக்கர்:</strong> இந்திய மெட்ரோ நிறுவனங்கள் பொது நேரடி ரயில் GPS தரவை வெளியிடுவதில்லை. இங்கு காட்டப்படும் ரயில் நிலைகள், வேகம் மற்றும் நேரங்கள் அதிகாரப்பூர்வ GTFS அட்டவணையிலிருந்து கணக்கிடப்படுகின்றன.",
    dataSourcesHeading: "தரவு ஆதாரங்கள்",
    srcBengaluru: "பெங்களூரு (நம்ம மெட்ரோ):",
    srcDelhi: "டெல்லி (DMRC):",
    srcDelhiDesc: "ஓபன் டிரான்சிட் டேட்டா டெல்லி / DMRC GTFS",
    srcKochiMumbai: "சென்னை, ஹைதராபாத், ஜெய்ப்பூர், கொச்சி, கொல்கத்தா & மும்பை:",
    srcBasemap: "அடிப்படை வரைபடம்:",
    welcomeTitle: "MetroPulse-க்கு வரவேற்கிறோம்",
    welcomeSubtitle: "பெங்களூரு · சென்னை · டெல்லி · ஹைதராபாத் · ஜெய்ப்பூர் · கொச்சி · கொல்கத்தா · மும்பை",
    welcomeIntro: "அதிகாரப்பூர்வ GTFS நேர அட்டவணையின் அடிப்படையில் ரயில்களின் இயக்கம், நிலைய நேரங்கள் மற்றும் டிப்போக்களை வரைபடத்தில் காணுங்கள்.",
    wFeat1Title: "இயங்கும் ரயில்கள் & திசை அம்புகள்",
    wFeat1Desc: "அம்புக்குறிகளுடன் கூடிய வண்ணக் குறியீடுகள் ரயில்கள் இப்போது எங்கே உள்ளன என்பதைக் காட்டுகின்றன. நிறுத்தங்களைக் காண ரயிலை கிளிக் செய்யவும்.",
    wFeat2Title: "நிலையங்கள், நேரங்கள் & டிப்போக்கள்",
    wFeat2Desc: "அடுத்த 60 நிமிட ரயில் நேரங்களைக் காண நிலையத்தை கிளிக் செய்யவும். சதுர D குறியீடுகள் மெட்ரோ டிப்போக்களைக் காட்டுகின்றன.",
    wFeat3Title: "நேரம் & வேகக் கட்டுப்பாடு",
    wFeat3Desc: "நாளின் எந்த நேரத்தையும் காண அல்லது 10× / 60× வேகத்தில் ரயில்களைப் பார்க்க மேலே ⏱ 1× என்பதைத் தட்டவும்.",
    wFeat4Title: "நகரங்கள், வடிகட்டிகள் & மொழிகள்",
    wFeat4Desc: "மேல் இடதுபுறத்தில் நகரத்தை மாற்றவும், Lines-இல் வழித்தடங்களைத் தேர்ந்தெடுக்கவும், அல்லது தமிழ் & டார்க் மோடைப் பயன்படுத்தவும்.",
    welcomeCta: "வரைபடத்தைப் பார்",
  },
  te: {
    search: "శోధించండి",
    searchPlaceholder: "స్టేషన్, లైన్ లేదా గమ్యాన్ని శోధించండి…",
    scheduled: "షెడ్యూల్డ్",
    trains: "రైళ్లు",
    lines: "లైన్లు",
    layers: "లేయర్లు",
    sources: "ⓘ వనరులు",
    cityBengaluru: "బెంగళూరు",
    cityChennai: "చెన్నై",
    cityDelhi: "ఢిల్లీ",
    cityHyderabad: "హైదరాబాద్",
    cityJaipur: "జైపూర్",
    cityKochi: "కొచ్చి",
    cityKolkata: "కోల్‌కతా",
    cityMumbai: "ముంబై",
    simTitle: "షెడ్యూల్ సిమ్యులేషన్",
    simNote: "అధికారిక GTFS టైమ్‌టేబుల్ ఆధారంగా రైళ్ల స్థానాలు అంచనా వేయబడ్డాయి (ప్రత్యక్ష GPS ఫీడ్ అందుబాటులో లేదు).",
    serviceDay: "సేవా దినం",
    speed: "వేగం",
    timeOfDay: "సమయం",
    resetLive: "ప్రస్తుత IST సమయానికి రీసెట్ చేయండి",
    metroLines: "మెట్రో లైన్లు",
    allNone: "అన్నీ / ఏవీ లేవు",
    mapLayers: "మ్యాప్ లేయర్లు",
    layerTrains: "మెట్రో రైళ్లు (షెడ్యూల్డ్)",
    layerLines: "మెట్రో లైన్లు",
    layerStations: "స్టేషన్లు",
    layerLabels: "స్టేషన్ పేర్లు",
    layerDepots: "డిపోలు",
    aboutTitle: "MetroPulse గురించి",
    aboutIntro: "<strong>షెడ్యూల్ ఆధారిత ట్రాకర్:</strong> భారతీయ మెట్రో నెట్‌వర్క్‌లు పబ్లిక్ లైవ్ రైలు GPS డేటాను అందించవు. ఇక్కడ చూపే రైళ్ల స్థానాలు, వేగం మరియు సమయాలు అధికారిక GTFS టైమ్‌టేబుల్ నుండి లెక్కించబడతాయి.",
    dataSourcesHeading: "డేటా వనరులు",
    srcBengaluru: "బెంగళూరు (నమ్మ మెట్రో):",
    srcDelhi: "ఢిల్లీ (DMRC):",
    srcDelhiDesc: "ఓపెన్ ట్రాన్సిట్ డేటా ఢిల్లీ / DMRC GTFS",
    srcKochiMumbai: "చెన్నై, హైదరాబాద్, జైపూర్, కొచ్చి, కోల్‌కతా & ముంబై:",
    srcBasemap: "బేస్ మ్యాప్:",
    welcomeTitle: "MetroPulse కు స్వాగతం",
    welcomeSubtitle: "బెంగళూరు · చెన్నై · ఢిల్లీ · హైదరాబాద్ · జైపూర్ · కొచ్చి · కోల్‌కతా · ముంబై",
    welcomeIntro: "అధికారిక GTFS సమయపట్టిక ఆధారంగా రైళ్ల కదలికలు, స్టేషన్ సమయాలు మరియు డిపో స్థానాలను మ్యాప్‌లో చూడండి.",
    wFeat1Title: "కదులుతున్న రైళ్లు & దిశ బాణాలు",
    wFeat1Desc: "బాణాలతో కూడిన రంగు గుర్తులు రైళ్లు ప్రస్తుతం ఎక్కడ ఉన్నాయో చూపుతాయి. స్టాప్‌లను చూడటానికి ఏదైనా రైలుపై క్లిక్ చేయండి.",
    wFeat2Title: "స్టేషన్లు, సమయాలు & డిపోలు",
    wFeat2Desc: "తదుపరి 60 నిమిషాల రైళ్ల కోసం స్టేషన్‌పై క్లిక్ చేయండి. చతురస్రపు D గుర్తులు మెట్రో డిపోలను చూపుతాయి.",
    wFeat3Title: "సమయం & వేగ నియంత్రణ",
    wFeat3Desc: "రోజులో ఏ సమయాన్నైనా చూడటానికి లేదా 10× / 60× వేగంతో రైళ్లను చూడటానికి పైన ⏱ 1× పై నొక్కండి.",
    wFeat4Title: "నగరాలు, ఫిల్టర్లు & భాషలు",
    wFeat4Desc: "పైన ఎడమవైపు నగరాన్ని మార్చండి, Lines లో రూట్లను ఫిల్టర్ చేయండి లేదా తెలుగు & డార్క్ మోడ్ ఉపయోగించండి.",
    welcomeCta: "మ్యాప్ చూడండి",
  },
  bn: {
    search: "খুঁজুন",
    searchPlaceholder: "স্টেশন, লাইন বা গন্তব্য খুঁজুন…",
    scheduled: "নির্ধারিত",
    trains: "ট্রেন",
    lines: "লাইন",
    layers: "লেয়ার",
    sources: "ⓘ উৎস",
    cityBengaluru: "বেঙ্গালুরু",
    cityChennai: "চেন্নাই",
    cityDelhi: "দিল্লি",
    cityHyderabad: "হায়দরাবাদ",
    cityJaipur: "জয়পুর",
    cityKochi: "কোচি",
    cityKolkata: "কলকাতা",
    cityMumbai: "মুম্বাই",
    simTitle: "সময়সূচী সিমুলেশন",
    simNote: "অফিসিয়াল GTFS সময়সূচী থেকে ট্রেনের অবস্থান হিসাব করা হয়েছে (কোনো পাবলিক লাইভ GPS ফিড নেই)।",
    serviceDay: "পরিষেবা দিন",
    speed: "গতি",
    timeOfDay: "সময়",
    resetLive: "বর্তমান IST সময়ে রিসেট করুন",
    metroLines: "মেট্রো লাইন",
    allNone: "সব / কোনোটিই নয়",
    mapLayers: "মানচিত্র লেয়ার",
    layerTrains: "মেট্রো ট্রেন (নির্ধারিত)",
    layerLines: "মেট্রো লাইন",
    layerStations: "স্টেশন",
    layerLabels: "স্টেশনের নাম",
    layerDepots: "ডিপো",
    aboutTitle: "MetroPulse সম্পর্কে",
    aboutIntro: "<strong>সময়সূচী-ভিত্তিক ট্র্যাকার:</strong> ভারতীয় মেট্রো নেটওয়ার্কগুলো পাবলিক লাইভ ট্রেন GPS তথ্য প্রকাশ করে না। এখানে ট্রেনের অবস্থান, গতি এবং সময় অফিসিয়াল GTFS সময়সূচী থেকে গণনা করা হয়।",
    dataSourcesHeading: "তথ্যের উৎস",
    srcBengaluru: "বেঙ্গালুরু (নাম্মা মেট্রো):",
    srcDelhi: "দিল্লি (DMRC):",
    srcDelhiDesc: "ওপেন ট্রানজিট ডেটা দিল্লি / DMRC GTFS",
    srcKochiMumbai: "চেন্নাই, হায়দরাবাদ, জয়পুর, কোচি, কলকাতা ও মুম্বাই:",
    srcBasemap: "বেস ম্যাপ:",
    welcomeTitle: "MetroPulse-এ স্বাগতম",
    welcomeSubtitle: "বেঙ্গালুরু · চেন্নাই · দিল্লি · হায়দরাবাদ · জয়পুর · কোচি · কলকাতা · মুম্বাই",
    welcomeIntro: "অফিসিয়াল GTFS সময়সূচী অনুযায়ী ট্রেনের চলাচল, স্টেশনের সময় এবং ডিপোর অবস্থান মানচিত্রে দেখুন।",
    wFeat1Title: "চলমান ট্রেন ও দিকনির্দেশক তীর",
    wFeat1Desc: "তীরসহ রঙিন চিহ্নগুলো দেখায় ট্রেন এখন কোথায় ও কোন দিকে যাচ্ছে। স্টপেজ দেখতে যেকোনো ট্রেনে ক্লিক করুন।",
    wFeat2Title: "স্টেশন, সময়সূচী ও ডিপো",
    wFeat2Desc: "পরবর্তী ৬০ মিনিটের ট্রেন দেখতে স্টেশনে ক্লিক করুন। বর্গাকার D চিহ্ন মেট্রো ডিপো নির্দেশ করে।",
    wFeat3Title: "সময় ও গতি নিয়ন্ত্রণ",
    wFeat3Desc: "দিনের যেকোনো সময় দেখতে বা 10× / 60× গতিতে ট্রেন দেখতে উপরে ⏱ 1×-এ ট্যাপ করুন।",
    wFeat4Title: "শহর, ফিল্টার ও ভাষা",
    wFeat4Desc: "উপরে বাম দিকে শহর পরিবর্তন করুন, Lines থেকে রুট ফিল্টার করুন, অথবা বাংলা ও ডার্ক মোড ব্যবহার করুন।",
    welcomeCta: "মানচিত্র দেখুন",
  },
};

const CITIES = {
  bengaluru: {
    id: "bengaluru",
    name: "Namma Metro",
    subtitle: "Bengaluru Metro Rail",
    langCode: "kn",
    langLabel: "En / ಕ",
    dataUrl: "data/metro-data.json",
    center: [77.5946, 12.9716],
    zoom: 11.4,
    quickChips: ["Majestic", "Indiranagar", "RV Road", "Silk Board", "Whitefield"],
    serviceDays: [
      { value: "auto", label: "Auto (Today)" },
      { value: "weekday", label: "Weekday (Tue–Sat)" },
      { value: "monday", label: "Monday" },
      { value: "sunday", label: "Sunday" },
    ],
    getAutoService: (day) => (day === 0 ? "sunday" : day === 1 ? "monday" : "weekday"),
  },
  delhi: {
    id: "delhi",
    name: "Delhi Metro",
    subtitle: "DMRC · Delhi NCR",
    langCode: "hi",
    langLabel: "En / हिं",
    dataUrl: "data/delhi-metro-data.json",
    center: [77.2167, 28.6448],
    zoom: 10.8,
    quickChips: ["Rajiv Chowk", "Kashmere Gate", "Hauz Khas", "New Delhi", "Botanical Garden"],
    serviceDays: [
      { value: "auto", label: "Auto (Today)" },
      { value: "weekday", label: "Daily Schedule (Mon–Sun)" },
    ],
    getAutoService: () => "weekday",
  },
  kochi: {
    id: "kochi",
    name: "Kochi Metro",
    subtitle: "KMRL · Kochi",
    langCode: "ml",
    langLabel: "En / മ",
    dataUrl: "data/kochi-metro-data.json",
    center: [76.3100, 10.0150],
    zoom: 11.6,
    quickChips: ["Aluva", "Edapally", "MG Road", "Vyttila", "Tripunithura"],
    serviceDays: [
      { value: "auto", label: "Auto (Today)" },
      { value: "MF", label: "Weekday (Mon–Fri)" },
      { value: "SA", label: "Saturday" },
      { value: "SU", label: "Sunday" },
    ],
    getAutoService: (day) => (day === 0 ? "SU" : day === 6 ? "SA" : "MF"),
  },
  mumbai: {
    id: "mumbai",
    name: "Mumbai Metro",
    subtitle: "MMOPL · MMMOCL · MMRCL",
    langCode: "mr",
    langLabel: "En / म",
    dataUrl: "data/mumbai-metro-data.json",
    center: [72.8650, 19.1050],
    zoom: 11.2,
    quickChips: ["Ghatkopar", "Andheri", "Dadar", "BKC", "Versova"],
    serviceDays: [
      { value: "auto", label: "Auto (Today)" },
      { value: "MF", label: "Weekday (Mon–Fri)" },
      { value: "SA", label: "Saturday" },
      { value: "SU", label: "Sunday" },
    ],
    getAutoService: (day) => (day === 0 ? "SU" : day === 6 ? "SA" : "MF"),
  },
  chennai: {
    id: "chennai",
    i18nKey: "cityChennai",
    name: "Chennai Metro",
    subtitle: "CMRL · Chennai",
    langCode: "ta",
    langLabel: "En / த",
    dataUrl: "data/chennai-metro-data.json",
    center: [80.2400, 13.0600],
    zoom: 11.5,
    quickChips: ["Chennai Central Metro", "Alandur", "Guindy", "Airport", "Washermenpet"],
    serviceDays: [
      { value: "auto", label: "Auto (Today)" },
      { value: "Regular", label: "Daily (Mon–Sun)" },
    ],
    getAutoService: () => "Regular",
  },
  hyderabad: {
    id: "hyderabad",
    i18nKey: "cityHyderabad",
    name: "Hyderabad Metro",
    subtitle: "L&T HMR · Hyderabad",
    langCode: "te",
    langLabel: "En / తె",
    dataUrl: "data/hyderabad-metro-data.json",
    center: [78.4600, 17.4200],
    zoom: 11.4,
    quickChips: ["Ameerpet", "MG Bus Station", "Miyapur", "LB Nagar", "Raidurg"],
    serviceDays: [
      { value: "auto", label: "Auto (Today)" },
      { value: "MF", label: "Weekday (Mon–Fri)" },
      { value: "SA", label: "Saturday" },
      { value: "SU", label: "Sunday" },
    ],
    getAutoService: (day) => (day === 0 ? "SU" : day === 6 ? "SA" : "MF"),
  },
  kolkata: {
    id: "kolkata",
    i18nKey: "cityKolkata",
    name: "Kolkata Metro",
    subtitle: "KMRCL · Kolkata",
    langCode: "bn",
    langLabel: "En / বা",
    dataUrl: "data/kolkata-metro-data.json",
    center: [88.3639, 22.5726],
    zoom: 11.3,
    quickChips: ["Esplanade", "Howrah", "Park Street", "Salt Lake Sector V", "Dakshineswar"],
    serviceDays: [
      { value: "auto", label: "Auto (Today)" },
      { value: "MWEE", label: "Weekday (Mon–Fri)" },
      { value: "MSAT", label: "Saturday" },
      { value: "MSUN", label: "Sunday" },
    ],
    getAutoService: (day) => (day === 0 ? "MSUN" : day === 6 ? "MSAT" : "MWEE"),
  },
  jaipur: {
    id: "jaipur",
    i18nKey: "cityJaipur",
    name: "Jaipur Metro",
    subtitle: "JMRC · Jaipur",
    langCode: "hi",
    langLabel: "En / हिं",
    dataUrl: "data/jaipur-metro-data.json",
    center: [75.7900, 26.9050],
    zoom: 12.0,
    quickChips: ["Mansarovar", "Sindhi Camp", "Chandpole", "Chhoti Chaupar", "Badi Chaupar"],
    serviceDays: [
      { value: "auto", label: "Auto (Today)" },
      { value: "MF", label: "Weekday (Mon–Fri)" },
      { value: "SA", label: "Saturday" },
      { value: "SU", label: "Sunday" },
    ],
    getAutoService: (day) => (day === 0 ? "SU" : day === 6 ? "SA" : "MF"),
  },
};

const cityCache = {};
const urlCity = new URLSearchParams(window.location.search).get("city");
let currentCityId = CITIES[urlCity] ? urlCity : "bengaluru";
let userManuallySelectedCity = Boolean(CITIES[urlCity]);
let metroData = null;
let map = null;
let lang = "en";
let isDark = false;
let activeLines = new Set();

// Simulation clock state (seconds since midnight IST)
let simMode = "live"; // 'live' | 'scrub'
let simSpeed = 1;
let simSec = getISTSeconds();
let lastTickMs = performance.now();
let selectedService = "auto";
let selectedTrainId = null;
let selectedStationId = null;
let followTrainId = null;
let userLocation = null;
let preFocusView = null;
let activeRoutePlan = null;
let routeFromId = null;
let routeToId = null;
let panelMode = "search"; // 'search' | 'route'
let lineOffsetsSec = {};
try {
  lineOffsetsSec = JSON.parse(localStorage.getItem("metropulse_line_offsets") || "{}") || {};
} catch (_) {
  lineOffsetsSec = {};
}

function getLineOffsetSec(routeId) {
  return Number(lineOffsetsSec[`${currentCityId}:${routeId}`] || 0);
}

function setLineOffsetSec(routeId, secOffset) {
  const key = `${currentCityId}:${routeId}`;
  const clamped = Math.max(-600, Math.min(600, Math.round(secOffset)));
  if (clamped === 0) delete lineOffsetsSec[key];
  else lineOffsetsSec[key] = clamped;
  try {
    localStorage.setItem("metropulse_line_offsets", JSON.stringify(lineOffsetsSec));
  } catch (_) {}
  tickSimulation(true);
}

function getISTSeconds() {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const ist = new Date(utcMs + 5.5 * 3600000);
  return ist.getHours() * 3600 + ist.getMinutes() * 60 + ist.getSeconds();
}

function getEffectiveServiceDay() {
  if (selectedService !== "auto") return selectedService;
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const ist = new Date(utcMs + 5.5 * 3600000);
  const autoSvc = CITIES[currentCityId].getAutoService(ist.getDay());
  if (metroData?.trips?.length && !metroData.trips.some((t) => t.s === autoSvc)) {
    const counts = {};
    for (const t of metroData.trips) counts[t.s] = (counts[t.s] || 0) + 1;
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || autoSvc;
  }
  return autoSvc;
}

function formatClock(sec) {
  const s = ((Math.floor(sec) % 86400) + 86400) % 86400;
  const hh = String(Math.floor(s / 3600)).padStart(2, "0");
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

function formatHHMM(sec) {
  const s = ((Math.floor(sec) % 86400) + 86400) % 86400;
  const hh = String(Math.floor(s / 3600)).padStart(2, "0");
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  return `${hh}:${mm}`;
}

function haversineKm(lon1, lat1, lon2, lat2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function segBearing(p1, p2) {
  const latMid = ((p1[1] + p2[1]) / 2) * (Math.PI / 180);
  const dx = (p2[0] - p1[0]) * Math.cos(latMid);
  const dy = p2[1] - p1[1];
  return (Math.atan2(dx, dy) * 180) / Math.PI;
}

function interpolateShape(shapePts, targetDist) {
  if (!shapePts || shapePts.length === 0) return null;
  if (shapePts.length === 1) {
    return { lon: shapePts[0][0], lat: shapePts[0][1], bearing: 0 };
  }
  if (targetDist <= shapePts[0][2]) {
    return { lon: shapePts[0][0], lat: shapePts[0][1], bearing: segBearing(shapePts[0], shapePts[1]) };
  }
  const last = shapePts[shapePts.length - 1];
  if (targetDist >= last[2]) {
    return { lon: last[0], lat: last[1], bearing: segBearing(shapePts[shapePts.length - 2], last) };
  }

  // Binary search for segment
  let lo = 0;
  let hi = shapePts.length - 1;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (shapePts[mid][2] <= targetDist) lo = mid;
    else hi = mid;
  }

  const p1 = shapePts[lo];
  const p2 = shapePts[hi];
  const span = p2[2] - p1[2];
  const t = span > 0 ? (targetDist - p1[2]) / span : 0;
  const lon = p1[0] + t * (p2[0] - p1[0]);
  const lat = p1[1] + t * (p2[1] - p1[1]);
  return { lon, lat, bearing: segBearing(p1, p2) };
}

function computeActiveTrains(sec) {
  if (!metroData) return [];
  const svc = getEffectiveServiceDay();
  const active = [];

  for (const trip of metroData.trips) {
    if (trip.s !== svc) continue;
    if (!activeLines.has(trip.r)) continue;

    const lineSec = sec + getLineOffsetSec(trip.r);
    let evalSec = lineSec;
    if (lineSec >= trip.start && lineSec <= trip.end) {
      evalSec = lineSec;
    } else if (trip.end >= 86400 && lineSec + 86400 >= trip.start && lineSec + 86400 <= trip.end) {
      evalSec = lineSec + 86400;
    } else {
      continue;
    }

    const st = trip.st;
    let posDist = st[0][3];
    let status = "In transit";
    let speedKmh = 0;
    let prevStationId = st[0][0];
    let nextStationId = st[st.length - 1][0];
    let nextArrSec = st[st.length - 1][1];

    for (let i = 0; i < st.length; i++) {
      const [sid, arr, dep, dist] = st[i];
      if (evalSec >= arr && evalSec <= dep) {
        posDist = dist;
        status = `At ${metroData.stations[sid]?.name || sid}`;
        prevStationId = sid;
        nextStationId = i + 1 < st.length ? st[i + 1][0] : sid;
        nextArrSec = i + 1 < st.length ? st[i + 1][1] : arr;
        speedKmh = 0;
        break;
      }
      if (i + 1 < st.length && evalSec > dep && evalSec < st[i + 1][1]) {
        const [nsid, narr, , ndist] = st[i + 1];
        const dt = narr - dep;
        const frac = dt > 0 ? (evalSec - dep) / dt : 0;
        const smooth = frac * frac * (3 - 2 * frac);
        const eased = 0.35 * frac + 0.65 * smooth;
        const velScale = 0.35 + 0.65 * (6 * frac * (1 - frac));
        posDist = dist + eased * (ndist - dist);
        prevStationId = sid;
        nextStationId = nsid;
        nextArrSec = narr - getLineOffsetSec(trip.r);
        const dd = ndist - dist;
        speedKmh = dt > 0 ? Math.round(((dd / (dt / 3600)) * velScale) * 10) / 10 : 35;
        status = `To ${metroData.stations[nsid]?.name || nsid}`;
        break;
      }
    }

    const pt = interpolateShape(metroData.shapes[trip.sh], posDist);
    if (!pt) continue;

    const route = metroData.routes[trip.r];
    active.push({
      trip,
      lon: pt.lon,
      lat: pt.lat,
      bearing: pt.bearing,
      color: route?.color || "#666",
      status,
      speedKmh,
      prevStationId,
      nextStationId,
      nextArrSec,
    });
  }
  return active;
}

function buildLinesGeoJSON() {
  // Keep one longest shape per (route_id, undirected endpoint pair) so branches
  // like Blue Line -> Vaishali and Green Line -> Kirti Nagar all render.
  const bestShapes = {};
  for (const trip of metroData.trips) {
    if (!activeLines.has(trip.r)) continue;
    const pts = metroData.shapes[trip.sh];
    if (!pts || pts.length < 2 || trip.st.length < 2) continue;
    const firstSt = trip.st[0][0];
    const lastSt = trip.st[trip.st.length - 1][0];
    const pairKey = firstSt < lastSt ? `${trip.r}|${firstSt}|${lastSt}` : `${trip.r}|${lastSt}|${firstSt}`;
    const len = pts[pts.length - 1][2] || pts.length;
    if (!bestShapes[pairKey] || len > bestShapes[pairKey].len) {
      bestShapes[pairKey] = { routeId: trip.r, len, pts };
    }
  }

  const features = [];
  for (const { routeId, pts } of Object.values(bestShapes)) {
    features.push({
      type: "Feature",
      properties: {
        route_id: routeId,
        color: metroData.routes[routeId]?.color || "#666",
        name: metroData.routes[routeId]?.short_name || routeId,
      },
      geometry: {
        type: "LineString",
        coordinates: pts.map((p) => [p[0], p[1]]),
      },
    });
  }
  return { type: "FeatureCollection", features };
}

const SPRITE_LOCAL_CITIES = new Set(["kochi", "hyderabad", "chennai", "kolkata"]);

function getTripHeadsign(trip) {
  if (!trip) return "";
  if (lang !== "en" && trip.st && trip.st.length) {
    const termId = trip.st[trip.st.length - 1][0];
    const termSt = metroData.stations[termId];
    if (termSt && termSt.name_local) return termSt.name_local;
  }
  return trip.h;
}

function getStationName(st, forMapCanvas = false) {
  if (!st) return "";
  // OpenFreeMap's Noto Sans Regular glyph PBFs do not render Malayalam/Telugu/Tamil on the WebGL canvas
  if (forMapCanvas && SPRITE_LOCAL_CITIES.has(currentCityId)) return st.name;
  return lang !== "en" && st.name_local ? st.name_local : st.name;
}

function getDepotName(d, forMapCanvas = false) {
  if (!d) return "";
  if (forMapCanvas && SPRITE_LOCAL_CITIES.has(currentCityId)) return d.name;
  return lang !== "en" && d.name_local ? d.name_local : d.name;
}

function createTextLabelImage(text, dark) {
  const scale = 2;
  const font = "600 11px -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Nirmala UI', 'Noto Sans Malayalam', 'Noto Sans Telugu', 'Noto Sans Tamil', 'Noto Sans Bengali', sans-serif";
  const c = document.createElement("canvas");
  const ctx = c.getContext("2d");
  ctx.font = font;
  const w = Math.ceil(ctx.measureText(text).width) + 10;
  const h = 20;
  c.width = w * scale;
  c.height = h * scale;
  ctx.scale(scale, scale);
  ctx.font = font;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = dark ? "#18181b" : "#ffffff";
  ctx.strokeText(text, w / 2, h / 2);
  ctx.fillStyle = dark ? "#f4f4f5" : "#1f2937";
  ctx.fillText(text, w / 2, h / 2);
  return { width: c.width, height: c.height, data: ctx.getImageData(0, 0, c.width, c.height).data };
}

function syncLocalLabelSprites() {
  if (!map || !SPRITE_LOCAL_CITIES.has(currentCityId) || lang === "en" || !metroData) return;
  for (const st of Object.values(metroData.stations)) {
    if (!st.name_local) continue;
    const imgId = `loc_st_${currentCityId}_${st.id}_${isDark ? "d" : "l"}`;
    if (!map.hasImage(imgId)) {
      map.addImage(imgId, createTextLabelImage(st.name_local, isDark), { pixelRatio: 2 });
    }
  }
  for (const d of metroData.depots || []) {
    if (!d.name_local) continue;
    const imgId = `loc_dp_${currentCityId}_${d.id}_${isDark ? "d" : "l"}`;
    if (!map.hasImage(imgId)) {
      map.addImage(imgId, createTextLabelImage(d.name_local, isDark), { pixelRatio: 2 });
    }
  }
}

function buildStationsGeoJSON() {
  syncLocalLabelSprites();
  const useLocalSprites = SPRITE_LOCAL_CITIES.has(currentCityId) && lang !== "en";
  const features = [];
  for (const st of Object.values(metroData.stations)) {
    const visibleLines = st.lines.filter((l) => activeLines.has(l));
    if (visibleLines.length === 0) continue;
    const primaryColor = metroData.routes[visibleLines[0]]?.color || "#333";
    features.push({
      type: "Feature",
      properties: {
        id: st.id,
        name: useLocalSprites ? "" : getStationName(st, true),
        ml_icon: useLocalSprites && st.name_local ? `loc_st_${currentCityId}_${st.id}_${isDark ? "d" : "l"}` : "",
        color: primaryColor,
        interchange: st.lines.length > 1 ? 1 : 0,
        selected: st.id === selectedStationId ? 1 : 0,
      },
      geometry: {
        type: "Point",
        coordinates: [st.lon, st.lat],
      },
    });
  }
  return { type: "FeatureCollection", features };
}

function buildDepotsGeoJSON() {
  syncLocalLabelSprites();
  const useLocalSprites = SPRITE_LOCAL_CITIES.has(currentCityId) && lang !== "en";
  const features = [];
  for (const d of metroData.depots || []) {
    if (!activeLines.has(d.line)) continue;
    const route = metroData.routes[d.line];
    features.push({
      type: "Feature",
      properties: {
        id: d.id,
        name: useLocalSprites ? "" : getDepotName(d, true),
        ml_icon: useLocalSprites && d.name_local ? `loc_dp_${currentCityId}_${d.id}_${isDark ? "d" : "l"}` : "",
        line: d.line,
        color: route?.color || "#334155",
      },
      geometry: {
        type: "Point",
        coordinates: [d.lon, d.lat],
      },
    });
  }
  return { type: "FeatureCollection", features };
}

function ensureDepotIcon() {
  if (!map || map.hasImage("depot-square")) return;
  const size = 24;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(2, 2, size - 4, size - 4, 5);
  ctx.fill();
  const imgData = ctx.getImageData(0, 0, size, size);
  map.addImage("depot-square", imgData, { sdf: true });
}

function buildTrainsGeoJSON(trains) {
  return {
    type: "FeatureCollection",
    features: trains.map((t) => ({
      type: "Feature",
      properties: {
        id: t.trip.id,
        route_id: t.trip.r,
        headsign: t.trip.h,
        color: t.color,
        bearing: Math.round(t.bearing),
        selected: t.trip.id === selectedTrainId ? 1 : 0,
      },
      geometry: {
        type: "Point",
        coordinates: [t.lon, t.lat],
      },
    })),
  };
}

function ensureTrainArrowIcon() {
  if (!map || map.hasImage("train-arrow")) return;
  const size = 24;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "rgba(17, 24, 39, 0.75)";
  ctx.lineWidth = 2;
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(12, 4);
  ctx.lineTo(19, 18);
  ctx.lineTo(12, 14.5);
  ctx.lineTo(5, 18);
  ctx.closePath();
  ctx.stroke();
  ctx.fill();
  map.addImage("train-arrow", ctx.getImageData(0, 0, size, size), { pixelRatio: 2 });
}

function setupMetroLayers() {
  if (!metroData || !map) return;

  if (!map.getSource("metro-lines")) {
    map.addSource("metro-lines", {
      type: "geojson",
      data: buildLinesGeoJSON(),
    });
    map.addLayer({
      id: "metro-lines-casing",
      type: "line",
      source: "metro-lines",
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": isDark ? "#111827" : "#ffffff",
        "line-width": ["interpolate", ["linear"], ["zoom"], 10, 4, 15, 8],
        "line-opacity": 0.85,
      },
    });
    map.addLayer({
      id: "metro-lines-layer",
      type: "line",
      source: "metro-lines",
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": ["get", "color"],
        "line-width": ["interpolate", ["linear"], ["zoom"], 10, 2.5, 15, 5.5],
        "line-opacity": 0.92,
      },
    });
  }

  if (!map.getSource("metro-stations")) {
    map.addSource("metro-stations", {
      type: "geojson",
      data: buildStationsGeoJSON(),
    });
    map.addLayer({
      id: "metro-stations-circle",
      type: "circle",
      source: "metro-stations",
      paint: {
        "circle-radius": [
          "case",
          ["==", ["get", "interchange"], 1], 6.5,
          4.5,
        ],
        "circle-color": "#ffffff",
        "circle-stroke-width": [
          "case",
          ["==", ["get", "interchange"], 1], 3,
          2,
        ],
        "circle-stroke-color": [
          "case",
          ["==", ["get", "interchange"], 1], "#111827",
          ["get", "color"],
        ],
      },
    });
    map.addLayer({
      id: "metro-stations-label",
      type: "symbol",
      source: "metro-stations",
      minzoom: 12,
      layout: {
        "text-field": ["get", "name"],
        "text-font": ["Noto Sans Regular"],
        "text-size": 11,
        "text-offset": [0, 1.15],
        "text-anchor": "top",
        "text-optional": true,
        "icon-image": ["get", "ml_icon"],
        "icon-offset": [0, 16],
        "icon-anchor": "top",
        "icon-optional": true,
      },
      paint: {
        "text-color": isDark ? "#f4f4f5" : "#1f2937",
        "text-halo-color": isDark ? "#18181b" : "#ffffff",
        "text-halo-width": 1.5,
      },
    });
  }

  if (!map.getSource("metro-depots")) {
    ensureDepotIcon();
    map.addSource("metro-depots", {
      type: "geojson",
      data: buildDepotsGeoJSON(),
    });
    map.addLayer({
      id: "metro-depots-icon",
      type: "symbol",
      source: "metro-depots",
      layout: {
        "icon-image": "depot-square",
        "icon-size": ["interpolate", ["linear"], ["zoom"], 10, 0.85, 14, 1.15],
        "icon-allow-overlap": true,
        "text-field": "D",
        "text-font": ["Noto Sans Regular"],
        "text-size": 10,
        "text-allow-overlap": true,
      },
      paint: {
        "icon-color": ["get", "color"],
        "icon-halo-color": isDark ? "#18181b" : "#ffffff",
        "icon-halo-width": 1.5,
        "text-color": "#ffffff",
      },
    });
    map.addLayer({
      id: "metro-depots-label",
      type: "symbol",
      source: "metro-depots",
      minzoom: 11.2,
      layout: {
        "text-field": ["get", "name"],
        "text-font": ["Noto Sans Regular"],
        "text-size": 10.5,
        "text-offset": [0, 1.3],
        "text-anchor": "top",
        "text-optional": true,
        "icon-image": ["get", "ml_icon"],
        "icon-offset": [0, 18],
        "icon-anchor": "top",
        "icon-optional": true,
      },
      paint: {
        "text-color": isDark ? "#e4e4e7" : "#374151",
        "text-halo-color": isDark ? "#18181b" : "#ffffff",
        "text-halo-width": 1.5,
      },
    });
  }

  if (!map.getSource("metro-trains")) {
    ensureTrainArrowIcon();
    map.addSource("metro-trains", {
      type: "geojson",
      data: { type: "FeatureCollection", features: [] },
    });
    map.addLayer({
      id: "metro-trains-halo",
      type: "circle",
      source: "metro-trains",
      filter: ["==", ["get", "selected"], 1],
      paint: {
        "circle-radius": 14,
        "circle-color": "rgba(249, 115, 22, 0.25)",
        "circle-stroke-width": 2,
        "circle-stroke-color": "#f97316",
      },
    });
    map.addLayer({
      id: "metro-trains-dot",
      type: "circle",
      source: "metro-trains",
      paint: {
        "circle-radius": ["interpolate", ["linear"], ["zoom"], 10, 7, 15, 10.5],
        "circle-color": ["get", "color"],
        "circle-stroke-width": 2,
        "circle-stroke-color": "#ffffff",
      },
    });
    map.addLayer({
      id: "metro-trains-arrow",
      type: "symbol",
      source: "metro-trains",
      layout: {
        "icon-image": "train-arrow",
        "icon-rotate": ["get", "bearing"],
        "icon-rotation-alignment": "map",
        "icon-allow-overlap": true,
        "icon-ignore-placement": true,
        "icon-size": ["interpolate", ["linear"], ["zoom"], 10, 0.9, 15, 1.35],
      },
    });
  }

  if (!map.getSource("walk-line")) {
    map.addSource("walk-line", {
      type: "geojson",
      data: { type: "FeatureCollection", features: [] },
    });
    map.addLayer({
      id: "walk-line-layer",
      type: "line",
      source: "walk-line",
      paint: {
        "line-color": "#2563eb",
        "line-width": 2.5,
        "line-dasharray": [2, 2],
      },
    });
  }

  if (!map.getSource("route-highlight-lines")) {
    map.addSource("route-highlight-lines", {
      type: "geojson",
      data: { type: "FeatureCollection", features: [] },
    });
    map.addLayer(
      {
        id: "route-highlight-casing",
        type: "line",
        source: "route-highlight-lines",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": isDark ? "#09090b" : "#ffffff",
          "line-width": ["interpolate", ["linear"], ["zoom"], 10, 7, 15, 11],
          "line-opacity": 0.95,
        },
      },
      "metro-trains-halo"
    );
    map.addLayer(
      {
        id: "route-highlight-line",
        type: "line",
        source: "route-highlight-lines",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": ["get", "color"],
          "line-width": ["interpolate", ["linear"], ["zoom"], 10, 4.5, 15, 7.5],
          "line-opacity": 1,
        },
      },
      "metro-trains-halo"
    );
  }

  if (!map.getSource("route-highlight-stations")) {
    map.addSource("route-highlight-stations", {
      type: "geojson",
      data: { type: "FeatureCollection", features: [] },
    });
    map.addLayer(
      {
        id: "route-highlight-stations-circle",
        type: "circle",
        source: "route-highlight-stations",
        paint: {
          "circle-radius": [
            "match",
            ["get", "role"],
            "origin", 8,
            "dest", 8,
            "interchange", 7.5,
            5,
          ],
          "circle-color": [
            "match",
            ["get", "role"],
            "origin", "#10b981",
            "dest", "#ef4444",
            "#ffffff",
          ],
          "circle-stroke-width": [
            "match",
            ["get", "role"],
            "origin", 3,
            "dest", 3,
            "interchange", 3,
            2.2,
          ],
          "circle-stroke-color": [
            "match",
            ["get", "role"],
            "origin", "#ffffff",
            "dest", "#ffffff",
            "interchange", "#111827",
            ["get", "color"],
          ],
        },
      },
      "metro-trains-halo"
    );
    map.addLayer({
      id: "route-highlight-stations-label",
      type: "symbol",
      source: "route-highlight-stations",
      layout: {
        "text-field": ["get", "name"],
        "text-font": ["Noto Sans Regular"],
        "text-size": ["match", ["get", "role"], "origin", 12, "dest", 12, "interchange", 11.5, 10.5],
        "text-offset": [0, 1.25],
        "text-anchor": "top",
        "text-optional": true,
      },
      paint: {
        "text-color": isDark ? "#fafafa" : "#111827",
        "text-halo-color": isDark ? "#18181b" : "#ffffff",
        "text-halo-width": 1.8,
      },
    });
  }

  if (!map.getSource("user-location")) {
    map.addSource("user-location", {
      type: "geojson",
      data: buildUserLocationGeoJSON(),
    });
    map.addLayer({
      id: "user-location-halo",
      type: "circle",
      source: "user-location",
      paint: {
        "circle-radius": 18,
        "circle-color": "rgba(37, 99, 235, 0.22)",
        "circle-stroke-width": 1.5,
        "circle-stroke-color": "rgba(37, 99, 235, 0.45)",
      },
    });
    map.addLayer({
      id: "user-location-dot",
      type: "circle",
      source: "user-location",
      paint: {
        "circle-radius": 7.5,
        "circle-color": "#2563eb",
        "circle-stroke-width": 2.5,
        "circle-stroke-color": "#ffffff",
      },
    });
  }

  applyLayerVisibility();
  bindMapInteractions();
}

let interactionsBound = false;
function bindMapInteractions() {
  if (interactionsBound) return;
  interactionsBound = true;

  map.on("click", "metro-trains-dot", (e) => {
    const feat = e.features?.[0];
    if (!feat) return;
    openTrainPanel(feat.properties.id);
  });

  map.on("click", "metro-trains-arrow", (e) => {
    const feat = e.features?.[0];
    if (!feat) return;
    openTrainPanel(feat.properties.id);
  });

  map.on("click", "metro-stations-circle", (e) => {
    const feat = e.features?.[0];
    if (!feat) return;
    openStationPanel(feat.properties.id);
  });

  map.on("click", "metro-depots-icon", (e) => {
    const feat = e.features?.[0];
    if (!feat) return;
    openDepotPanel(feat.properties.id);
  });

  map.on("click", (e) => {
    const hits = map.queryRenderedFeatures(e.point, {
      layers: ["metro-trains-dot", "metro-trains-arrow", "metro-stations-circle", "metro-depots-icon"],
    });
    if (hits.length === 0 && (selectedStationId || selectedTrainId || followTrainId)) {
      clearSelection(true);
      document.getElementById("sidePanel").classList.add("hidden");
      document.getElementById("panelBody").scrollTop = 0;
    }
  });

  for (const layerId of ["metro-trains-dot", "metro-trains-arrow", "metro-stations-circle", "metro-depots-icon"]) {
    map.on("mouseenter", layerId, () => {
      map.getCanvas().style.cursor = "pointer";
    });
    map.on("mouseleave", layerId, () => {
      map.getCanvas().style.cursor = "";
    });
  }
}

function applyLayerVisibility() {
  const showTrains = document.getElementById("layerTrains").checked ? "visible" : "none";
  const showLines = document.getElementById("layerLines").checked ? "visible" : "none";
  const showStations = document.getElementById("layerStations").checked ? "visible" : "none";
  const showLabels = document.getElementById("layerLabels").checked ? "visible" : "none";
  const showDepots = document.getElementById("layerDepots")?.checked ? "visible" : "none";

  const setVis = (id, v) => {
    if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", v);
  };
  setVis("metro-trains-dot", showTrains);
  setVis("metro-trains-arrow", showTrains);
  setVis("metro-trains-halo", showTrains);
  setVis("metro-lines-layer", showLines);
  setVis("metro-lines-casing", showLines);
  setVis("metro-stations-circle", showStations);
  setVis("metro-stations-label", showLabels);
  setVis("metro-depots-icon", showDepots);
  setVis("metro-depots-label", showDepots);
}

function renderLineFilterPills(trains) {
  const counts = {};
  for (const t of trains) {
    counts[t.trip.r] = (counts[t.trip.r] || 0) + 1;
  }
  const container = document.getElementById("lineFilters");
  container.innerHTML = "";
  for (const route of Object.values(metroData.routes)) {
    const row = document.createElement("label");
    row.className = "line-check-row";
    const isOn = activeLines.has(route.id);
    row.innerHTML = `
      <span class="line-check-left">
        <input type="checkbox" ${isOn ? "checked" : ""} />
        <span class="line-dot" style="background:${route.color}"></span>
        <span>${route.short_name}</span>
      </span>
      <span class="line-count">${counts[route.id] || 0}</span>
    `;
    const cb = row.querySelector("input");
    cb.onchange = () => {
      if (cb.checked) activeLines.add(route.id);
      else activeLines.delete(route.id);
      map.getSource("metro-lines")?.setData(buildLinesGeoJSON());
      map.getSource("metro-stations")?.setData(buildStationsGeoJSON());
      map.getSource("metro-depots")?.setData(buildDepotsGeoJSON());
      tickSimulation(true);
    };
    container.appendChild(row);
  }
}

function buildUserLocationGeoJSON() {
  if (!userLocation) return { type: "FeatureCollection", features: [] };
  return {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        geometry: { type: "Point", coordinates: userLocation },
      },
    ],
  };
}

function savePreFocusView() {
  if (!preFocusView && map) {
    preFocusView = { center: map.getCenter().toArray(), zoom: map.getZoom() };
  }
}

const STATION_ALIASES = {
  "e city": "electronic city",
  ecity: "electronic city",
  "silk board": "central silk board",
  "city railway": "krantivira sangolli rayanna",
  "ksr railway": "krantivira sangolli rayanna",
  majestic: "nadaprabhu kempegowda",
  cp: "rajiv chowk",
  "connaught place": "rajiv chowk",
  vt: "chhatrapati shivaji",
  csmt: "chhatrapati shivaji",
};

function normalizeStationText(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/\b(metro|station|stn|line|depot)\b/g, " ")
    .replace(/[^a-z0-9\u0900-\u0fff\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stationEditDistance(a, b) {
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;
  const dp = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const tmp = dp[j];
      dp[j] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[j], dp[j - 1]);
      prev = tmp;
    }
  }
  return dp[n];
}

function stationFuzzyScore(query, candidate) {
  const q = normalizeStationText(query);
  const c = normalizeStationText(candidate);
  if (!q || !c) return 0;
  if (c === q) return 100;
  if (c.startsWith(q)) return 90 - Math.min(20, c.length - q.length) * 0.2;
  if (c.includes(q)) return 75 - Math.min(20, c.length - q.length) * 0.2;

  const qTokens = q.split(" ").filter(Boolean);
  const cTokens = c.split(" ").filter(Boolean);
  if (!qTokens.length || !cTokens.length) return 0;

  let qi = 0;
  let ci = 0;
  while (qi < qTokens.length && ci < cTokens.length) {
    const qt = qTokens[qi];
    if (qt.length >= 2 && ci + qt.length <= cTokens.length) {
      let init = "";
      for (let k = 0; k < qt.length; k++) init += cTokens[ci + k][0];
      if (init === qt) {
        qi += 1;
        ci += qt.length;
        continue;
      }
    }
    if (cTokens[ci].startsWith(qt) || cTokens[ci].includes(qt)) {
      qi += 1;
      ci += 1;
      continue;
    }
    ci += 1;
  }
  if (qi === qTokens.length) return qTokens.length >= 2 ? 92 : 88;

  const maxLen = Math.max(q.length, c.length);
  const fullSim = maxLen > 0 ? 1 - stationEditDistance(q, c) / maxLen : 0;
  let tokenSimSum = 0;
  for (const qt of qTokens) {
    let bestTok = 0;
    for (const ct of cTokens) {
      const ml = Math.max(qt.length, ct.length);
      const sim = ml > 0 ? 1 - stationEditDistance(qt, ct) / ml : 0;
      if (sim > bestTok) bestTok = sim;
    }
    tokenSimSum += bestTok;
  }
  const avgTokSim = tokenSimSum / qTokens.length;
  return Math.max(fullSim * 85, avgTokSim * 80);
}

function findStationSuggestions(query, limit = 8) {
  if (!metroData || !query) return [];
  const qNorm = normalizeStationText(query);
  const resolved = STATION_ALIASES[qNorm] || query;
  const scored = [];
  for (const st of Object.values(metroData.stations)) {
    const s1 = stationFuzzyScore(resolved, st.name);
    const s2 = st.name_local ? stationFuzzyScore(resolved, st.name_local) : 0;
    const s3 = st.id && st.id.toLowerCase() === qNorm ? 95 : 0;
    const score = Math.max(s1, s2, s3);
    if (score >= 42) scored.push({ st, score });
  }
  scored.sort((a, b) => b.score - a.score || b.st.lines.length - a.st.lines.length);
  return scored.slice(0, limit).map((x) => x.st);
}

function getStationShortForm(st) {
  if (!st || !st.name) return "";
  const lower = st.name.toLowerCase();
  if (lower.includes("krantivira sangolli rayanna")) return "KSR";
  if (lower.includes("pattandur agrahara") || st.id === "ITPL") return "ITPL";
  if (lower.includes("rajiv chowk")) return "CP";
  if (lower.includes("chhatrapati shivaji")) return "CSMT";
  if (lower.includes("central silk board")) return "Silk Board";

  const words = st.name.replace(/[.,()]/g, " ").trim().split(/\s+/);
  if (
    words.length === 3 &&
    /^(road|nagar|market)$/i.test(words[2]) &&
    words[0].length >= 3 &&
    words[1].length >= 3
  ) {
    return `${words[0][0].toUpperCase()}${words[1][0].toUpperCase()} ${words[2]}`;
  }
  return "";
}

function findStationMatch(query) {
  if (!metroData || !query) return null;
  const qNorm = normalizeStationText(query);
  const resolved = STATION_ALIASES[qNorm] || query;
  let best = null;
  let bestScore = 0;
  for (const st of Object.values(metroData.stations)) {
    const s1 = stationFuzzyScore(resolved, st.name);
    const s2 = st.name_local ? stationFuzzyScore(resolved, st.name_local) : 0;
    const s3 = st.id && st.id.toLowerCase() === qNorm ? 95 : 0;
    const score = Math.max(s1, s2, s3);
    if (score > bestScore) {
      bestScore = score;
      best = st;
    }
  }
  return bestScore >= 55 ? best : null;
}

function clearRouteHighlight() {
  activeRoutePlan = null;
  document.getElementById("sidePanel")?.classList.remove("route-active");
  applyRouteHighlightState();
  document.getElementById("routeClearBtn")?.classList.add("hidden");
}

function applyRouteHighlightState() {
  if (!map) return;
  const hasRoute = Boolean(activeRoutePlan);
  if (map.getLayer("metro-lines-layer")) {
    map.setPaintProperty("metro-lines-layer", "line-opacity", hasRoute ? 0.14 : 0.92);
    map.setPaintProperty("metro-lines-casing", "line-opacity", hasRoute ? 0.12 : 0.85);
  }
  if (map.getLayer("metro-stations-circle")) {
    map.setPaintProperty("metro-stations-circle", "circle-opacity", hasRoute ? 0.18 : 1);
    map.setPaintProperty("metro-stations-circle", "circle-stroke-opacity", hasRoute ? 0.18 : 1);
  }
  if (map.getLayer("metro-stations-label")) {
    map.setPaintProperty("metro-stations-label", "text-opacity", hasRoute ? 0.15 : 1);
  }
  if (map.getLayer("metro-depots-icon")) {
    map.setPaintProperty("metro-depots-icon", "icon-opacity", hasRoute ? 0.18 : 1);
    map.setPaintProperty("metro-depots-icon", "text-opacity", hasRoute ? 0.18 : 1);
  }
  if (map.getLayer("metro-depots-label")) {
    map.setPaintProperty("metro-depots-label", "text-opacity", hasRoute ? 0.15 : 1);
    map.setPaintProperty("metro-depots-label", "icon-opacity", hasRoute ? 0.15 : 1);
  }
  if (map.getLayer("metro-trains-dot")) {
    map.setPaintProperty("metro-trains-dot", "circle-opacity", hasRoute ? 0.2 : 1);
    map.setPaintProperty("metro-trains-dot", "circle-stroke-opacity", hasRoute ? 0.2 : 1);
  }
  if (map.getLayer("metro-trains-arrow")) {
    map.setPaintProperty("metro-trains-arrow", "icon-opacity", hasRoute ? 0.2 : 1);
  }
  if (!hasRoute) {
    map.getSource("route-highlight-lines")?.setData({ type: "FeatureCollection", features: [] });
    map.getSource("route-highlight-stations")?.setData({ type: "FeatureCollection", features: [] });
  }
}

function planMetroRoute(fromId, toId) {
  if (!metroData || !fromId || !toId || fromId === toId) return null;
  const edges = new Map();
  const stationRoutes = new Map();

  function addEdge(u, v, cost, meta) {
    if (!edges.has(u)) edges.set(u, []);
    edges.get(u).push({ to: v, cost, meta });
  }

  const seenHop = new Map();
  for (const trip of metroData.trips) {
    const rId = trip.r;
    for (let i = 0; i < trip.st.length; i++) {
      const sid = trip.st[i][0];
      if (!stationRoutes.has(sid)) stationRoutes.set(sid, new Set());
      stationRoutes.get(sid).add(rId);

      if (i + 1 < trip.st.length) {
        const nextSid = trip.st[i + 1][0];
        const dtSec = Math.max(60, (trip.st[i + 1][1] || trip.st[i][2] + 120) - trip.st[i][2]);
        const hopKey = `${sid}->${nextSid}|${rId}`;
        const prevMin = seenHop.get(hopKey);
        const minCost = dtSec / 60;
        if (prevMin === undefined || minCost < prevMin) {
          seenHop.set(hopKey, minCost);
        }
      }
    }
  }

  for (const [hopKey, mins] of seenHop.entries()) {
    const [pair, rId] = hopKey.split("|");
    const [a, b] = pair.split("->");
    addEdge(`${a}|${rId}`, `${b}|${rId}`, mins, { type: "ride", routeId: rId, mins });
  }

  const TRANSFER_PENALTY = 5;
  for (const [sid, rSet] of stationRoutes.entries()) {
    const rArr = Array.from(rSet);
    if (rArr.length < 2) continue;
    for (let i = 0; i < rArr.length; i++) {
      for (let j = 0; j < rArr.length; j++) {
        if (i === j) continue;
        addEdge(`${sid}|${rArr[i]}`, `${sid}|${rArr[j]}`, TRANSFER_PENALTY, {
          type: "transfer",
          stationId: sid,
          fromRoute: rArr[i],
          toRoute: rArr[j],
        });
      }
    }
  }

  const dist = new Map();
  const prev = new Map();
  const queue = [];
  const startRoutes = Array.from(stationRoutes.get(fromId) || []);
  if (!startRoutes.length) return null;

  for (const rId of startRoutes) {
    const node = `${fromId}|${rId}`;
    dist.set(node, 0);
    queue.push({ node, cost: 0 });
  }

  let bestEndNode = null;
  while (queue.length > 0) {
    queue.sort((a, b) => a.cost - b.cost);
    const { node, cost } = queue.shift();
    if (cost > (dist.get(node) ?? Infinity)) continue;
    const [sid] = node.split("|");
    if (sid === toId) {
      bestEndNode = node;
      break;
    }
    for (const edge of edges.get(node) || []) {
      const nextCost = cost + edge.cost;
      if (nextCost < (dist.get(edge.to) ?? Infinity)) {
        dist.set(edge.to, nextCost);
        prev.set(edge.to, { from: node, meta: edge.meta });
        queue.push({ node: edge.to, cost: nextCost });
      }
    }
  }

  if (!bestEndNode) return null;

  const steps = [];
  let cur = bestEndNode;
  while (prev.has(cur)) {
    const p = prev.get(cur);
    steps.push({ to: cur, from: p.from, meta: p.meta });
    cur = p.from;
  }
  steps.reverse();

  const segments = [];
  let currentSeg = null;
  let totalRideMin = 0;
  let transfers = 0;

  for (const step of steps) {
    if (step.meta.type === "ride") {
      const [fromSid] = step.from.split("|");
      const [toSid] = step.to.split("|");
      totalRideMin += step.meta.mins;
      if (!currentSeg || currentSeg.routeId !== step.meta.routeId) {
        if (currentSeg) segments.push(currentSeg);
        currentSeg = {
          routeId: step.meta.routeId,
          stations: [fromSid, toSid],
          minutes: step.meta.mins,
        };
      } else {
        currentSeg.stations.push(toSid);
        currentSeg.minutes += step.meta.mins;
      }
    } else if (step.meta.type === "transfer") {
      transfers += 1;
    }
  }
  if (currentSeg) segments.push(currentSeg);

  const totalStops = segments.reduce((acc, s) => acc + s.stations.length - 1, 0);
  const estMinutes = Math.round(totalRideMin + transfers * 4);
  return { fromId, toId, segments, totalStops, transfers, estMinutes };
}

function closestShapeIdx(pts, lon, lat) {
  let bestIdx = 0;
  let bestD = Infinity;
  for (let i = 0; i < pts.length; i++) {
    const dx = pts[i][0] - lon;
    const dy = pts[i][1] - lat;
    const d = dx * dx + dy * dy;
    if (d < bestD) {
      bestD = d;
      bestIdx = i;
    }
  }
  return bestIdx;
}

function sliceSegmentCoords(routeId, stationIds) {
  const firstSt = metroData.stations[stationIds[0]];
  const lastSt = metroData.stations[stationIds[stationIds.length - 1]];
  if (firstSt && lastSt) {
    for (const trip of metroData.trips) {
      if (trip.r !== routeId || !trip.sh || !metroData.shapes[trip.sh]) continue;
      let iA = -1;
      let iB = -1;
      for (let i = 0; i < trip.st.length; i++) {
        if (trip.st[i][0] === stationIds[0] && iA === -1) iA = i;
        if (trip.st[i][0] === stationIds[stationIds.length - 1] && iA !== -1) {
          iB = i;
          break;
        }
      }
      if (iA !== -1 && iB !== -1 && iB > iA) {
        const pts = metroData.shapes[trip.sh];
        const idxA = closestShapeIdx(pts, firstSt.lon, firstSt.lat);
        const idxB = closestShapeIdx(pts, lastSt.lon, lastSt.lat);
        if (idxB > idxA) {
          return pts.slice(idxA, idxB + 1).map((p) => [p[0], p[1]]);
        }
      }
    }
  }
  return stationIds
    .map((sid) => metroData.stations[sid])
    .filter(Boolean)
    .map((st) => [st.lon, st.lat]);
}

function buildRouteHighlightGeoJSON(plan) {
  const lineFeatures = [];
  const stationFeatures = [];
  const seenStations = new Set();

  for (let sIdx = 0; sIdx < plan.segments.length; sIdx++) {
    const seg = plan.segments[sIdx];
    const r = metroData.routes[seg.routeId];
    const coords = sliceSegmentCoords(seg.routeId, seg.stations);
    if (coords.length >= 2) {
      lineFeatures.push({
        type: "Feature",
        properties: { routeId: seg.routeId, color: r?.color || "#8C2877" },
        geometry: { type: "LineString", coordinates: coords },
      });
    }

    for (let i = 0; i < seg.stations.length; i++) {
      const sid = seg.stations[i];
      const st = metroData.stations[sid];
      if (!st) continue;
      let role = "stop";
      if (sIdx === 0 && i === 0) role = "origin";
      else if (sIdx === plan.segments.length - 1 && i === seg.stations.length - 1) role = "dest";
      else if (i === 0 || (i === seg.stations.length - 1 && sIdx < plan.segments.length - 1)) role = "interchange";

      if (seenStations.has(sid) && role === "stop") continue;
      seenStations.add(sid);
      stationFeatures.push({
        type: "Feature",
        properties: {
          id: sid,
          name: getStationName(st),
          color: r?.color || "#8C2877",
          role,
        },
        geometry: { type: "Point", coordinates: [st.lon, st.lat] },
      });
    }
  }

  return {
    lines: { type: "FeatureCollection", features: lineFeatures },
    stations: { type: "FeatureCollection", features: stationFeatures },
  };
}

function setPanelMode(mode) {
  panelMode = mode;
  const isRoute = mode === "route";
  document.getElementById("tabSearchMode")?.classList.toggle("active", !isRoute);
  document.getElementById("tabSearchMode")?.setAttribute("aria-selected", String(!isRoute));
  document.getElementById("tabRouteMode")?.classList.toggle("active", isRoute);
  document.getElementById("tabRouteMode")?.setAttribute("aria-selected", String(isRoute));
  document.getElementById("searchModePane")?.classList.toggle("hidden", isRoute);
  document.getElementById("routeModePane")?.classList.toggle("hidden", !isRoute);
}

function showRouteOnMap(fromId, toId) {
  const plan = planMetroRoute(fromId, toId);
  if (!plan) return null;

  clearSelection(false);
  savePreFocusView();

  routeFromId = fromId;
  routeToId = toId;
  activeRoutePlan = plan;

  const fromSt = metroData.stations[fromId];
  const toSt = metroData.stations[toId];
  const fromInput = document.getElementById("routeFromInput");
  const toInput = document.getElementById("routeToInput");
  if (fromInput && fromSt) fromInput.value = getStationName(fromSt);
  if (toInput && toSt) toInput.value = getStationName(toSt);
  syncInputClearBtn("routeFromInput", "routeFromClearBtn");
  syncInputClearBtn("routeToInput", "routeToClearBtn");
  document.getElementById("routeFromSuggest")?.classList.add("hidden");
  document.getElementById("routeToSuggest")?.classList.add("hidden");
  document.getElementById("routeClearBtn")?.classList.remove("hidden");

  const sidePanelEl = document.getElementById("sidePanel");
  sidePanelEl.classList.remove("hidden");
  sidePanelEl.classList.add("route-active");
  document.getElementById("searchBoxWrap").classList.remove("hidden");
  setPanelMode("route");
  document.getElementById("panelTitle").textContent = "Metro Route";
  document.getElementById("panelSubtitle").textContent = `${getStationName(fromSt)} → ${getStationName(toSt)}`;

  const gj = buildRouteHighlightGeoJSON(plan);
  if (map) {
    map.getSource("route-highlight-lines")?.setData(gj.lines);
    map.getSource("route-highlight-stations")?.setData(gj.stations);
    applyRouteHighlightState();

    const bounds = new maplibregl.LngLatBounds();
    for (const f of gj.stations.features) {
      bounds.extend(f.geometry.coordinates);
    }
    if (!bounds.isEmpty()) {
      const isMobile = window.innerWidth <= 640;
      map.fitBounds(bounds, {
        padding: {
          top: isMobile ? 96 : 80,
          bottom: isMobile ? Math.round(window.innerHeight * 0.46) : 80,
          left: isMobile ? 32 : 390,
          right: isMobile ? 32 : 50,
        },
        maxZoom: 14.5,
        duration: 800,
      });
    }
  }

  const segsHtml = plan.segments
    .map((seg, idx) => {
      const r = metroData.routes[seg.routeId];
      const sA = metroData.stations[seg.stations[0]];
      const sB = metroData.stations[seg.stations[seg.stations.length - 1]];
      const stopsCount = seg.stations.length - 1;
      const prefix = idx === 0 ? "Board" : "Transfer to";
      return `
        <div class="route-seg-card">
          <div class="route-seg-bar" style="background:${r?.color || "#888"}"></div>
          <div class="route-seg-body">
            <div class="route-seg-header">${prefix} ${r?.short_name || seg.routeId} Line · ~${Math.max(1, Math.round(seg.minutes))} min</div>
            <div class="route-seg-stops">
              <strong style="cursor:pointer;text-decoration:underline" data-station-id="${sA.id}">${getStationName(sA)}</strong> → 
              <strong style="cursor:pointer;text-decoration:underline" data-station-id="${sB.id}">${getStationName(sB)}</strong>
              (${stopsCount} stop${stopsCount === 1 ? "" : "s"})
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  const body = document.getElementById("panelBody");
  body.innerHTML = `
    <div class="route-summary-card">
      <div class="route-summary-title">${getStationName(fromSt)} → ${getStationName(toSt)}</div>
      <div class="route-summary-meta">~<strong>${plan.estMinutes} min</strong> · ${plan.totalStops} stops · ${plan.transfers} transfer${plan.transfers === 1 ? "" : "s"}</div>
    </div>
    ${segsHtml}
    <div style="display:flex;gap:6px;margin-top:4px">
      <button id="editRouteInputsBtn" class="secondary-btn" type="button" style="flex:1">Edit From / To</button>
      <button id="clearRouteHighlightBtn" class="secondary-btn" type="button" style="flex:1">Clear Route</button>
    </div>
  `;
  body.scrollTop = 0;
  body.querySelector("#editRouteInputsBtn").onclick = () => {
    sidePanelEl.classList.remove("route-active");
    document.getElementById("routeFromInput")?.focus();
  };
  body.querySelector("#clearRouteHighlightBtn").onclick = () => {
    clearRouteHighlight();
    renderRouteHelperPrompt();
  };
  body.querySelectorAll("[data-station-id]").forEach((el) => {
    el.onclick = () => openStationPanel(el.dataset.stationId);
  });

  return plan;
}

function renderRouteHelperPrompt() {
  const body = document.getElementById("panelBody");
  if (!body) return;
  body.innerHTML = `<p class="popover-note">Select a <strong>From</strong> and <strong>To</strong> station above, then tap <strong>Find Route</strong> to highlight the shortest path on the map.</p>`;
}

function clearSelection(restoreView = false) {
  const hadStation = selectedStationId !== null;
  const hadTrain = selectedTrainId !== null;
  const hadRoute = activeRoutePlan !== null;
  selectedTrainId = null;
  selectedStationId = null;
  followTrainId = null;
  if (hadRoute) clearRouteHighlight();
  if (hadStation) map?.getSource("metro-stations")?.setData(buildStationsGeoJSON());
  if (hadTrain) tickSimulation(true);
  map?.getSource("walk-line")?.setData({ type: "FeatureCollection", features: [] });
  if (restoreView && preFocusView && map) {
    map.flyTo({ center: preFocusView.center, zoom: preFocusView.zoom, duration: 700 });
    preFocusView = null;
  }
}

function syncInputClearBtn(inputId, btnId) {
  const inp = document.getElementById(inputId);
  const btn = document.getElementById(btnId);
  if (inp && btn) btn.classList.toggle("hidden", !inp.value.trim());
}

function resetRouteInputs() {
  routeFromId = null;
  routeToId = null;
  const fInp = document.getElementById("routeFromInput");
  const tInp = document.getElementById("routeToInput");
  if (fInp) fInp.value = "";
  if (tInp) tInp.value = "";
  document.getElementById("routeFromSuggest")?.classList.add("hidden");
  document.getElementById("routeToSuggest")?.classList.add("hidden");
  syncInputClearBtn("routeFromInput", "routeFromClearBtn");
  syncInputClearBtn("routeToInput", "routeToClearBtn");
}

function openSearchPanel(initialQuery = "", mode = "search") {
  const city = CITIES[currentCityId];
  clearSelection();
  resetRouteInputs();
  document.getElementById("sidePanel").classList.remove("hidden");
  document.getElementById("searchBoxWrap").classList.remove("hidden");
  setPanelMode(mode);
  document.getElementById("panelTitle").textContent = city.name;
  document.getElementById("panelSubtitle").textContent = `${Object.keys(metroData.stations).length} stations · ${Object.keys(metroData.routes).length} lines`;
  document.getElementById("panelBody").scrollTop = 0;
  if (mode === "route") {
    renderRouteHelperPrompt();
    document.getElementById("routeFromInput")?.focus();
  } else {
    const input = document.getElementById("searchInput");
    input.value = initialQuery;
    syncInputClearBtn("searchInput", "searchClearBtn");
    renderSearchResults(initialQuery);
    input.focus();
  }
}

function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  const body = document.getElementById("panelBody");
  let html = "";

  // Lines matching
  const matchedRoutes = Object.values(metroData.routes).filter(
    (r) =>
      !q ||
      r.short_name.toLowerCase().includes(q) ||
      r.long_name.toLowerCase().includes(q)
  );
  if (matchedRoutes.length) {
    html += `<div class="section-label">Metro Lines</div>`;
    for (const r of matchedRoutes) {
      html += `
        <div class="list-item" data-route-id="${r.id}">
          <div class="list-item-top">
            <span>${r.short_name} Line</span>
            <span class="line-badge" style="background:${r.color};color:${r.text_color}">${r.id}</span>
          </div>
          <div class="list-item-sub">${r.long_name}</div>
        </div>
      `;
    }
  }

  // Stations matching
  const matchedStations = q
    ? findStationSuggestions(query, 25)
    : Object.values(metroData.stations)
        .sort((a, b) => b.lines.length - a.lines.length || a.name.localeCompare(b.name))
        .slice(0, 25);

  if (matchedStations.length) {
    html += `<div class="section-label">Stations (${matchedStations.length})</div>`;
    for (const st of matchedStations) {
      const badges = st.lines
        .map((lid) => {
          const r = metroData.routes[lid];
          return `<span class="line-badge" style="background:${r.color};color:${r.text_color}">${r.short_name}</span>`;
        })
        .join("");
      const shortForm = getStationShortForm(st);
      const shortHtml = shortForm ? ` <span class="station-short-tag">(${shortForm})</span>` : "";
      html += `
        <div class="list-item" data-station-id="${st.id}">
          <div class="list-item-top">
            <span>${getStationName(st)}${shortHtml}</span>
            ${st.wheelchair ? `<span title="Wheelchair accessible">♿</span>` : ""}
          </div>
          <div class="badge-row">${badges}</div>
        </div>
      `;
    }
  }

  const matchedDepots = (metroData.depots || []).filter(
    (d) => !q || d.name.toLowerCase().includes(q) || (d.name_local && d.name_local.toLowerCase().includes(q)) || "depot".includes(q)
  );
  if (matchedDepots.length) {
    html += `<div class="section-label">Depots (${matchedDepots.length})</div>`;
    for (const d of matchedDepots) {
      const r = metroData.routes[d.line];
      html += `
        <div class="list-item" data-depot-id="${d.id}">
          <div class="list-item-top">
            <span>${getDepotName(d)}</span>
            <span class="line-badge" style="background:${r.color};color:${r.text_color}">${r.short_name}</span>
          </div>
          <div class="list-item-sub">${d.desc}</div>
        </div>
      `;
    }
  }

  if (!html) {
    html = `<p class="popover-note">No stations or lines found for "${query}".</p>`;
  }

  body.innerHTML = html;
  body.querySelectorAll("[data-station-id]").forEach((el) => {
    el.onclick = () => openStationPanel(el.dataset.stationId);
  });
  body.querySelectorAll("[data-route-id]").forEach((el) => {
    el.onclick = () => openLinePanel(el.dataset.routeId);
  });
  body.querySelectorAll("[data-depot-id]").forEach((el) => {
    el.onclick = () => openDepotPanel(el.dataset.depotId);
  });
}

function openStationPanel(stationId, activeTabLine = null) {
  const st = metroData.stations[stationId];
  if (!st) return;
  selectedStationId = stationId;
  selectedTrainId = null;
  followTrainId = null;
  savePreFocusView();
  map.flyTo({ center: [st.lon, st.lat], zoom: Math.max(map.getZoom(), 14) });

  document.getElementById("sidePanel").classList.remove("hidden");
  document.getElementById("searchBoxWrap").classList.add("hidden");
  document.getElementById("panelTitle").textContent = getStationName(st);
  document.getElementById("panelSubtitle").textContent = st.lines.length > 1 ? "Interchange Station" : "Metro Station";

  const svc = getEffectiveServiceDay();
  const upcoming = [];
  for (const trip of metroData.trips) {
    if (trip.s !== svc) continue;
    const off = getLineOffsetSec(trip.r);
    for (let i = 0; i < trip.st.length - 1; i++) {
      const [sid, , rawDep] = trip.st[i];
      if (sid !== stationId) continue;
      const dep = rawDep - off;
      if (dep >= simSec && dep <= simSec + 3600) {
        upcoming.push({ trip, dep });
        break;
      }
      if (simSec < 7200 && dep >= 86400 && dep - 86400 >= simSec && dep - 86400 <= simSec + 3600) {
        upcoming.push({ trip, dep: dep - 86400 });
        break;
      }
    }
  }
  upcoming.sort((a, b) => a.dep - b.dep);

  const isInterchange = st.lines.length > 1;
  const currentTab = isInterchange ? (activeTabLine || st.lines[0]) : "ALL";

  const badges = isInterchange
    ? st.lines
        .map((lid) => {
          const r = metroData.routes[lid];
          const isActive = currentTab === lid;
          return `<button type="button" class="line-badge ${isActive ? "active" : "inactive"}" data-tab-line="${lid}" style="background:${r.color};color:${r.text_color}">${r.short_name} Line</button>`;
        })
        .join("") +
      `<button type="button" class="line-badge ${currentTab === "ALL" ? "active" : "inactive"}" data-tab-line="ALL" style="background:var(--text-primary);color:var(--bg-surface)">All</button>`
    : st.lines
        .map((lid) => {
          const r = metroData.routes[lid];
          return `<span class="line-badge" style="background:${r.color};color:${r.text_color}">${r.short_name} Line</span>`;
        })
        .join(" ");

  let walkHtml = "";
  if (userLocation) {
    const km = haversineKm(userLocation[0], userLocation[1], st.lon, st.lat);
    const mins = Math.max(1, Math.round((km / 4.5) * 60));
    walkHtml = `<div class="eta-row"><span>🚶 Distance from you</span><strong>${km.toFixed(2)} km (~${mins} min walk)</strong></div>`;
    map.getSource("walk-line")?.setData({
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          geometry: { type: "LineString", coordinates: [userLocation, [st.lon, st.lat]] },
        },
      ],
    });
  }

  const filteredUpcoming = currentTab === "ALL" ? upcoming : upcoming.filter((u) => u.trip.r === currentTab);

  let depsHtml = "";
  if (filteredUpcoming.length === 0) {
    depsHtml = `<p class="popover-note">No scheduled departures in the next 60 minutes (${svc} schedule).</p>`;
  } else {
    depsHtml = filteredUpcoming
      .slice(0, 14)
      .map(({ trip, dep }) => {
        const r = metroData.routes[trip.r];
        const waitMin = Math.max(0, Math.round((dep - simSec) / 60));
        return `
          <div class="eta-row" style="cursor:pointer" data-trip-id="${trip.id}">
            <div>
              <span class="line-dot" style="display:inline-block;background:${r.color};margin-right:6px"></span>
              <strong>→ ${getTripHeadsign(trip)}</strong>
            </div>
            <div>
              <span class="eta-time">${waitMin === 0 ? "Now" : `${waitMin} min`}</span>
              <span class="eta-clock">${formatHHMM(dep)}</span>
            </div>
          </div>
        `;
      })
      .join("");
  }

  const calLines = (currentTab === "ALL" ? st.lines : [currentTab]).filter((lid) => metroData.routes[lid]);
  const calHtml = calLines
    .map((lid) => {
      const r = metroData.routes[lid];
      const offMin = Math.round(getLineOffsetSec(lid) / 60);
      const offLabel = offMin === 0 ? "On schedule" : offMin > 0 ? `+${offMin}m faster` : `${offMin}m slower`;
      return `
        <div class="eta-row" style="gap:6px">
          <span style="font-size:12px"><span class="line-dot" style="display:inline-block;background:${r.color};margin-right:5px"></span><strong>${r.short_name}</strong>: ${offLabel}</span>
          <span style="display:inline-flex;gap:4px">
            <button type="button" class="bot-chip-inline" data-cal-line="${lid}" data-cal-delta="-60">−1m</button>
            <button type="button" class="bot-chip-inline" data-cal-line="${lid}" data-cal-delta="60">+1m</button>
            ${offMin !== 0 ? `<button type="button" class="bot-chip-inline" data-cal-reset="${lid}">Reset</button>` : ""}
          </span>
        </div>
      `;
    })
    .join("");

  const body = document.getElementById("panelBody");
  body.innerHTML = `
    <div class="badge-row" style="margin-bottom:10px">${badges}</div>
    ${walkHtml}
    <div class="section-label">Next Scheduled Departures (60 min)</div>
    ${depsHtml}
    <div class="section-label" style="margin-top:10px">Live Timing Calibration</div>
    ${calHtml}
  `;
  body.scrollTop = 0;

  body.querySelectorAll("[data-tab-line]").forEach((btn) => {
    btn.onclick = () => openStationPanel(stationId, btn.dataset.tabLine);
  });
  body.querySelectorAll("[data-trip-id]").forEach((el) => {
    el.onclick = () => openTrainPanel(el.dataset.tripId);
  });
  body.querySelectorAll("[data-cal-line]").forEach((btn) => {
    btn.onclick = () => {
      const lid = btn.dataset.calLine;
      const delta = Number(btn.dataset.calDelta);
      setLineOffsetSec(lid, getLineOffsetSec(lid) + delta);
      openStationPanel(stationId, activeTabLine);
    };
  });
  body.querySelectorAll("[data-cal-reset]").forEach((btn) => {
    btn.onclick = () => {
      setLineOffsetSec(btn.dataset.calReset, 0);
      openStationPanel(stationId, activeTabLine);
    };
  });
}

function openLinePanel(routeId) {
  const r = metroData.routes[routeId];
  if (!r) return;
  document.getElementById("sidePanel").classList.remove("hidden");
  document.getElementById("searchBoxWrap").classList.add("hidden");
  document.getElementById("panelTitle").textContent = `${r.short_name} Line`;
  document.getElementById("panelSubtitle").textContent = r.long_name;

  const svc = getEffectiveServiceDay();
  const sampleTrip = metroData.trips.find((t) => t.r === routeId && t.s === svc && t.d === 0) ||
    metroData.trips.find((t) => t.r === routeId);
  const dailyTrips = metroData.trips.filter((t) => t.r === routeId && t.s === svc).length;

  let stopsHtml = "";
  if (sampleTrip) {
    stopsHtml = sampleTrip.st
      .map(([sid], idx) => {
        const st = metroData.stations[sid];
        return `
          <div class="list-item" data-station-id="${sid}">
            <div class="list-item-top">
              <span>${idx + 1}. ${getStationName(st) || sid}</span>
              ${st?.lines.length > 1 ? `<span class="line-count">Interchange</span>` : ""}
            </div>
          </div>
        `;
      })
      .join("");
  }

  const body = document.getElementById("panelBody");
  body.innerHTML = `
    <div class="eta-row"><span>Service Day (${svc})</span><strong>${dailyTrips} scheduled trips</strong></div>
    <div class="section-label">Stations (${sampleTrip?.st.length || 0})</div>
    ${stopsHtml}
  `;
  body.scrollTop = 0;
  body.querySelectorAll("[data-station-id]").forEach((el) => {
    el.onclick = () => openStationPanel(el.dataset.stationId);
  });
}

function openDepotPanel(depotId) {
  const depot = (metroData.depots || []).find((d) => d.id === depotId);
  if (!depot) return;
  clearSelection();
  savePreFocusView();
  map.flyTo({ center: [depot.lon, depot.lat], zoom: Math.max(map.getZoom(), 13.8) });

  const r = metroData.routes[depot.line];
  document.getElementById("sidePanel").classList.remove("hidden");
  document.getElementById("searchBoxWrap").classList.add("hidden");
  document.getElementById("panelTitle").textContent = getDepotName(depot);
  document.getElementById("panelSubtitle").textContent = "Metro Maintenance & Stabling Depot";

  let nearest = null;
  let bestKm = Infinity;
  for (const st of Object.values(metroData.stations)) {
    const km = haversineKm(depot.lon, depot.lat, st.lon, st.lat);
    if (km < bestKm) {
      bestKm = km;
      nearest = st;
    }
  }

  const body = document.getElementById("panelBody");
  body.innerHTML = `
    <div class="badge-row" style="margin-bottom:10px">
      <span class="line-badge" style="background:${r.color};color:${r.text_color}">${r.short_name} Line</span>
    </div>
    <p class="popover-note" style="font-size:13px;color:var(--text-secondary)">${depot.desc}</p>
    ${nearest ? `
      <div class="section-label">Nearest Station</div>
      <div class="list-item" data-station-id="${nearest.id}">
        <div class="list-item-top">
          <span>${getStationName(nearest)}</span>
          <span class="eta-clock">${bestKm.toFixed(2)} km</span>
        </div>
      </div>
    ` : ""}
  `;
  body.scrollTop = 0;
  body.querySelectorAll("[data-station-id]").forEach((el) => {
    el.onclick = () => openStationPanel(el.dataset.stationId);
  });
}

function openTrainPanel(tripId) {
  const trains = computeActiveTrains(simSec);
  const match = trains.find((t) => t.trip.id === tripId);
  const trip = match?.trip || metroData.trips.find((t) => t.id === tripId);
  if (!trip) return;

  const hadStation = selectedStationId !== null;
  selectedTrainId = tripId;
  selectedStationId = null;
  if (hadStation) map?.getSource("metro-stations")?.setData(buildStationsGeoJSON());
  const r = metroData.routes[trip.r];

  if (match) {
    savePreFocusView();
    map.flyTo({ center: [match.lon, match.lat], zoom: Math.max(map.getZoom(), 13.5) });
  }

  document.getElementById("sidePanel").classList.remove("hidden");
  document.getElementById("searchBoxWrap").classList.add("hidden");
  document.getElementById("panelTitle").textContent = `${r.short_name} Line → ${getTripHeadsign(trip)}`;
  document.getElementById("panelSubtitle").textContent = match
    ? `${match.status} · ~${match.speedKmh} km/h (scheduled)`
    : `Scheduled trip ${trip.id}`;

  const evalSec = trip.end >= 86400 && simSec < 7200 ? simSec + 86400 : simSec;
  const stopsHtml = trip.st
    .map(([sid, arr]) => {
      const st = metroData.stations[sid];
      const passed = arr < evalSec;
      return `
        <div class="eta-row" style="opacity:${passed ? 0.5 : 1};cursor:pointer" data-station-id="${sid}">
          <span>${getStationName(st) || sid}</span>
          <span class="eta-time">${formatHHMM(arr)}</span>
        </div>
      `;
    })
    .join("");

  const body = document.getElementById("panelBody");
  body.innerHTML = `
    <button id="followTrainBtn" class="secondary-btn full-width" style="margin-bottom:10px">
      ${followTrainId === tripId ? "Following this train (click to stop)" : "Follow this train on map"}
    </button>
    <div class="section-label">Scheduled Stops</div>
    ${stopsHtml}
  `;
  body.scrollTop = 0;

  document.getElementById("followTrainBtn").onclick = () => {
    followTrainId = followTrainId === tripId ? null : tripId;
    if (followTrainId) {
      document.getElementById("sidePanel").classList.add("hidden");
  document.getElementById("panelBody").scrollTop = 0;
      tickSimulation(true);
    } else {
      openTrainPanel(tripId);
    }
  };
  body.querySelectorAll("[data-station-id]").forEach((el) => {
    el.onclick = () => openStationPanel(el.dataset.stationId);
  });
}

function tickSimulation(forceRender = false) {
  const nowMs = performance.now();
  const dtSec = (nowMs - lastTickMs) / 1000;
  lastTickMs = nowMs;

  if (simMode === "live" && simSpeed === 1) {
    simSec = getISTSeconds();
  } else {
    simSec = (simSec + dtSec * simSpeed) % 86400;
  }

  document.getElementById("simClock").textContent = formatClock(simSec);
  if (simMode === "scrub") {
    document.getElementById("scrubTimeLabel").textContent = formatHHMM(simSec);
  }

  const trains = computeActiveTrains(simSec);
  document.getElementById("activeTrainCount").textContent = trains.length;

  if (map?.getSource("metro-trains")) {
    map.getSource("metro-trains").setData(buildTrainsGeoJSON(trains));
  }

  if (followTrainId) {
    const ft = trains.find((t) => t.trip.id === followTrainId);
    if (ft) map.panTo([ft.lon, ft.lat], { duration: 400 });
  }

  if (forceRender || Math.floor(simSec) % 5 === 0) {
    renderLineFilterPills(trains);
  }
}

function applyBasemapLanguage() {
  if (!map) return;
  const style = map.getStyle();
  if (!style || !style.layers) return;

  const city = CITIES[currentCityId];
  const targetCode = lang === "en" ? "en" : city.langCode;

  let expr;
  if (targetCode === "en" || targetCode === "ml" || targetCode === "te" || targetCode === "ta") {
    // OpenFreeMap's Noto Sans Regular glyph PBFs lack usable Malayalam/Telugu/Tamil glyphs,
    // which causes basemap labels with those tags to render blank on the WebGL canvas.
    expr = ["coalesce", ["get", "name:en"], ["get", "name_en"], ["get", "name"]];
  } else if (targetCode === "mr") {
    // OpenFreeMap planet schema includes name:hi (Devanagari) but not name:mr
    expr = ["coalesce", ["get", "name:mr"], ["get", "name:hi"], ["get", "name:en"], ["get", "name_en"], ["get", "name"]];
  } else {
    expr = ["coalesce", ["get", `name:${targetCode}`], ["get", "name:en"], ["get", "name_en"], ["get", "name"]];
  }

  for (const layer of style.layers) {
    if (
      layer.type === "symbol" &&
      !layer.id.startsWith("metro-") &&
      !layer.id.includes("shield") &&
      layer.layout &&
      layer.layout["text-field"] !== undefined
    ) {
      try {
        map.setLayoutProperty(layer.id, "text-field", expr);
        if (targetCode !== "en") {
          map.setLayoutProperty(layer.id, "text-font", ["Noto Sans Regular"]);
        }
      } catch (_) {}
    }
  }
}

function updateI18n() {
  const city = CITIES[currentCityId];
  const activeLang = lang === "en" ? "en" : city.langCode;
  const dict = I18N[activeLang] || I18N.en;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (!dict[key]) return;
    if (key === "aboutIntro") el.innerHTML = dict[key];
    else el.textContent = dict[key];
  });
  const searchInput = document.getElementById("searchInput");
  if (searchInput && dict.searchPlaceholder) {
    searchInput.placeholder = dict.searchPlaceholder;
  }
  document.getElementById("linesToggleBtn").textContent = dict.lines;
  document.getElementById("layersToggleBtn").textContent = dict.layers;
  document.getElementById("aboutBtn").textContent = dict.sources;
  document.getElementById("langToggleBtn").textContent = city.langLabel;
  updateCityDropdownUI();

  if (map && metroData) {
    map.getSource("metro-stations")?.setData(buildStationsGeoJSON());
    map.getSource("metro-depots")?.setData(buildDepotsGeoJSON());
    applyBasemapLanguage();
  }
  if (selectedStationId) openStationPanel(selectedStationId);
  else if (selectedTrainId) openTrainPanel(selectedTrainId);
  else if (!document.getElementById("sidePanel").classList.contains("hidden") && !document.getElementById("searchBoxWrap").classList.contains("hidden")) {
    renderSearchResults(document.getElementById("searchInput").value);
  }
}

function renderQuickChips() {
  const wrap = document.getElementById("quickChips");
  wrap.innerHTML = "";
  const chips = CITIES[currentCityId].quickChips || [];
  const fInp = document.getElementById("routeFromInput");
  const tInp = document.getElementById("routeToInput");
  if (fInp && chips[0]) fInp.placeholder = `From station (e.g. ${chips[0]})…`;
  if (tInp && chips[1]) tInp.placeholder = `To station (e.g. ${chips[1]})…`;
  for (const q of chips) {
    const btn = document.createElement("button");
    btn.className = "chip";
    btn.dataset.query = q;
    btn.textContent = q;
    btn.onclick = () => {
      document.getElementById("searchInput").value = q;
      syncInputClearBtn("searchInput", "searchClearBtn");
      renderSearchResults(q);
    };
    wrap.appendChild(btn);
  }
}

function renderServiceOptions() {
  const sel = document.getElementById("serviceSelect");
  sel.innerHTML = "";
  for (const opt of CITIES[currentCityId].serviceDays) {
    const o = document.createElement("option");
    o.value = opt.value;
    o.textContent = opt.label;
    sel.appendChild(o);
  }
  selectedService = "auto";
  sel.value = "auto";
}

async function loadCityData(cityId) {
  if (!cityCache[cityId]) {
    const resp = await fetch(CITIES[cityId].dataUrl);
    if (!resp.ok) throw new Error(`Failed to load ${cityId} data (${resp.status})`);
    cityCache[cityId] = await resp.json();
  }
  return cityCache[cityId];
}

function updateCityDropdownUI() {
  const btn = document.getElementById("cityDropdownBtn");
  const label = document.getElementById("cityDropdownLabel");
  if (!btn || !label) return;
  btn.dataset.city = currentCityId;
  const key = "city" + currentCityId.charAt(0).toUpperCase() + currentCityId.slice(1);
  label.dataset.i18n = key;
  const activeLang = lang === "en" ? "en" : CITIES[currentCityId].langCode;
  const dict = I18N[activeLang] || I18N.en;
  label.textContent = dict[key] || I18N.en[key] || currentCityId;
  document.querySelectorAll(".city-option").forEach((opt) => {
    const isSel = opt.dataset.city === currentCityId;
    opt.classList.toggle("active", isSel);
    opt.setAttribute("aria-selected", isSel ? "true" : "false");
  });
}

function closeCityDropdown() {
  const menu = document.getElementById("cityDropdownMenu");
  const btn = document.getElementById("cityDropdownBtn");
  if (menu) menu.classList.add("hidden");
  if (btn) btn.setAttribute("aria-expanded", "false");
}

async function switchCity(cityId, { isAutoDetect = false } = {}) {
  if (!CITIES[cityId]) return;
  const nextData = await loadCityData(cityId);

  if (!isAutoDetect) userManuallySelectedCity = true;
  currentCityId = cityId;
  metroData = nextData;
  activeLines = new Set(Object.keys(metroData.routes));
  updateCityDropdownUI();
  closeCityDropdown();

  const url = new URL(window.location.href);
  url.searchParams.set("city", cityId);
  window.history.replaceState({}, "", url);

  selectedTrainId = null;
  selectedStationId = null;
  followTrainId = null;
  preFocusView = null;
  routeFromId = null;
  routeToId = null;
  clearRouteHighlight();
  if (document.getElementById("routeFromInput")) document.getElementById("routeFromInput").value = "";
  if (document.getElementById("routeToInput")) document.getElementById("routeToInput").value = "";
  document.getElementById("sidePanel").classList.add("hidden");
  document.getElementById("panelBody").scrollTop = 0;

  renderQuickChips();
  renderServiceOptions();
  updateI18n();

  if (map) {
    map.getSource("metro-lines")?.setData(buildLinesGeoJSON());
    map.getSource("metro-stations")?.setData(buildStationsGeoJSON());
    map.getSource("metro-depots")?.setData(buildDepotsGeoJSON());
    map.getSource("walk-line")?.setData({ type: "FeatureCollection", features: [] });
    map.flyTo({ center: CITIES[cityId].center, zoom: CITIES[cityId].zoom, duration: 900 });
    tickSimulation(true);
  }
}

async function init() {
  metroData = await loadCityData(currentCityId);
  activeLines = new Set(Object.keys(metroData.routes));
  updateCityDropdownUI();
  document.getElementById("cityDropdownBtn").onclick = (e) => {
    e.stopPropagation();
    const menu = document.getElementById("cityDropdownMenu");
    const btn = document.getElementById("cityDropdownBtn");
    const willOpen = menu.classList.contains("hidden");
    menu.classList.toggle("hidden", !willOpen);
    btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
  };
  document.querySelectorAll(".city-option").forEach((opt) => {
    opt.onclick = () => switchCity(opt.dataset.city);
  });
  renderQuickChips();
  renderServiceOptions();
  updateI18n();

  map = new maplibregl.Map({
    container: "map",
    style: STYLES.light,
    center: CITIES[currentCityId].center,
    zoom: CITIES[currentCityId].zoom,
    attributionControl: false,
  });
  map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");

  map.on("load", () => {
    setupMetroLayers();
    applyBasemapLanguage();
    tickSimulation(true);
    setInterval(() => tickSimulation(false), 1000);
    detectNearestCity();
  });

  map.on("styledata", () => {
    if (metroData && !map.getSource("metro-lines")) {
      setupMetroLayers();
      tickSimulation(true);
    }
    applyBasemapLanguage();
  });

  // UI Event Bindings
  document.getElementById("searchToggleBtn").onclick = () => openSearchPanel("");
  document.getElementById("closePanelBtn").onclick = () => {
    document.getElementById("sidePanel").classList.add("hidden");
    document.getElementById("panelBody").scrollTop = 0;
    clearSelection(true);
  };
  document.getElementById("searchInput").addEventListener("input", (e) => {
    syncInputClearBtn("searchInput", "searchClearBtn");
    renderSearchResults(e.target.value);
  });
  document.getElementById("searchClearBtn").onclick = () => {
    const inp = document.getElementById("searchInput");
    inp.value = "";
    syncInputClearBtn("searchInput", "searchClearBtn");
    renderSearchResults("");
    inp.focus();
  };
  document.getElementById("tabSearchMode").onclick = () => {
    setPanelMode("search");
    renderSearchResults(document.getElementById("searchInput").value);
  };
  document.getElementById("tabRouteMode").onclick = () => {
    setPanelMode("route");
    if (!activeRoutePlan) renderRouteHelperPrompt();
  };

  function bindRouteAutocomplete(inputId, suggestId, clearBtnId, onPick) {
    const inp = document.getElementById(inputId);
    const box = document.getElementById(suggestId);
    const clr = document.getElementById(clearBtnId);
    if (!inp || !box) return;
    if (clr) {
      clr.onclick = () => {
        inp.value = "";
        onPick(null);
        box.classList.add("hidden");
        syncInputClearBtn(inputId, clearBtnId);
        inp.focus();
      };
    }
    inp.addEventListener("input", () => {
      syncInputClearBtn(inputId, clearBtnId);
      onPick(null);
      const q = inp.value.trim();
      if (!q || !metroData) {
        box.classList.add("hidden");
        return;
      }
      const matches = findStationSuggestions(q, 8);
      if (!matches.length) {
        box.classList.add("hidden");
        return;
      }
      box.innerHTML = matches
        .map((st) => {
          const dots = st.lines.map((lid) => `<span class="line-dot" style="display:inline-block;background:${metroData.routes[lid]?.color || "#888"}"></span>`).join(" ");
          const shortForm = getStationShortForm(st);
          const shortHtml = shortForm ? ` <span class="station-short-tag">(${shortForm})</span>` : "";
          return `<button type="button" class="route-suggest-item" data-sid="${st.id}"><span>${getStationName(st)}${shortHtml}</span><span>${dots}</span></button>`;
        })
        .join("");
      box.classList.remove("hidden");
      box.querySelectorAll(".route-suggest-item").forEach((btn) => {
        btn.onclick = () => {
          const st = metroData.stations[btn.dataset.sid];
          if (st) {
            inp.value = getStationName(st);
            onPick(st.id);
            syncInputClearBtn(inputId, clearBtnId);
          }
          box.classList.add("hidden");
        };
      });
    });
  }

  bindRouteAutocomplete("routeFromInput", "routeFromSuggest", "routeFromClearBtn", (id) => {
    routeFromId = id;
  });
  bindRouteAutocomplete("routeToInput", "routeToSuggest", "routeToClearBtn", (id) => {
    routeToId = id;
  });

  document.getElementById("routeSwapBtn").onclick = () => {
    const fInp = document.getElementById("routeFromInput");
    const tInp = document.getElementById("routeToInput");
    const tmpVal = fInp.value;
    fInp.value = tInp.value;
    tInp.value = tmpVal;
    syncInputClearBtn("routeFromInput", "routeFromClearBtn");
    syncInputClearBtn("routeToInput", "routeToClearBtn");
    const tmpId = routeFromId;
    routeFromId = routeToId;
    routeToId = tmpId;
    if (routeFromId && routeToId && routeFromId !== routeToId) {
      showRouteOnMap(routeFromId, routeToId);
    }
  };

  function triggerRouteSearch() {
    const fText = document.getElementById("routeFromInput").value.trim();
    const tText = document.getElementById("routeToInput").value.trim();
    const fSt = routeFromId ? metroData.stations[routeFromId] : findStationMatch(fText);
    const tSt = routeToId ? metroData.stations[routeToId] : findStationMatch(tText);
    const fId = fSt?.id;
    const tId = tSt?.id;
    const body = document.getElementById("panelBody");
    if (!fId) {
      const sugs = findStationSuggestions(fText, 3);
      if (sugs.length) {
        const btns = sugs
          .map((s) => `<button type="button" class="bot-chip-inline" data-pick-from="${s.id}">${getStationName(s)}</button>`)
          .join(" ");
        body.innerHTML = `<p class="popover-note">Couldn't find "<strong>${fText}</strong>". Did you mean:</p><div class="bot-pills-wrap">${btns}</div>`;
        body.querySelectorAll("[data-pick-from]").forEach((b) => {
          b.onclick = () => {
            routeFromId = b.dataset.pickFrom;
            document.getElementById("routeFromInput").value = getStationName(metroData.stations[routeFromId]);
            triggerRouteSearch();
          };
        });
      } else {
        body.innerHTML = `<p class="popover-note">Please select a valid <strong>From</strong> station.</p>`;
      }
      return;
    }
    if (!tId) {
      const sugs = findStationSuggestions(tText, 3);
      if (sugs.length) {
        const btns = sugs
          .map((s) => `<button type="button" class="bot-chip-inline" data-pick-to="${s.id}">${getStationName(s)}</button>`)
          .join(" ");
        body.innerHTML = `<p class="popover-note">Couldn't find "<strong>${tText}</strong>". Did you mean:</p><div class="bot-pills-wrap">${btns}</div>`;
        body.querySelectorAll("[data-pick-to]").forEach((b) => {
          b.onclick = () => {
            routeToId = b.dataset.pickTo;
            document.getElementById("routeToInput").value = getStationName(metroData.stations[routeToId]);
            triggerRouteSearch();
          };
        });
      } else {
        body.innerHTML = `<p class="popover-note">Please select a valid <strong>To</strong> station.</p>`;
      }
      return;
    }
    if (fId === tId) {
      body.innerHTML = `<p class="popover-note">Origin and destination stations are the same.</p>`;
      return;
    }
    if (!showRouteOnMap(fId, tId)) {
      body.innerHTML = `<p class="popover-note">No connected metro route found between those stations.</p>`;
    }
  }

  document.getElementById("routeFindBtn").onclick = triggerRouteSearch;
  document.getElementById("routeToInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      triggerRouteSearch();
    }
  });
  document.getElementById("routeClearBtn").onclick = () => {
    clearRouteHighlight();
    renderRouteHelperPrompt();
  };
  document.querySelectorAll("#quickChips .chip").forEach((chip) => {
    chip.onclick = () => {
      document.getElementById("searchInput").value = chip.dataset.query;
      renderSearchResults(chip.dataset.query);
    };
  });

  const popovers = [
    { id: "timePopover", btnId: "timeControlsToggle" },
    { id: "linesPopover", btnId: "linesToggleBtn" },
    { id: "layersPopover", btnId: "layersToggleBtn" },
  ];

  function closeAllPopovers(exceptId = null) {
    for (const { id } of popovers) {
      if (id !== exceptId) document.getElementById(id).classList.add("hidden");
    }
  }

  document.getElementById("timeControlsToggle").onclick = () => {
    closeAllPopovers("timePopover");
    document.getElementById("timePopover").classList.toggle("hidden");
  };
  document.getElementById("linesToggleBtn").onclick = () => {
    closeAllPopovers("linesPopover");
    document.getElementById("linesPopover").classList.toggle("hidden");
  };
  document.getElementById("layersToggleBtn").onclick = () => {
    closeAllPopovers("layersPopover");
    document.getElementById("layersPopover").classList.toggle("hidden");
  };

  document.querySelectorAll(".popover-close-btn").forEach((btn) => {
    btn.onclick = () => document.getElementById(btn.dataset.close)?.classList.add("hidden");
  });

  document.addEventListener("pointerdown", (e) => {
    for (const { id, btnId } of popovers) {
      const pop = document.getElementById(id);
      const btn = document.getElementById(btnId);
      if (!pop.classList.contains("hidden") && !pop.contains(e.target) && !btn.contains(e.target)) {
        pop.classList.add("hidden");
      }
    }
    const dd = document.getElementById("cityDropdown");
    if (dd && !dd.contains(e.target)) {
      closeCityDropdown();
    }
    const sidePanel = document.getElementById("sidePanel");
    const searchBtn = document.getElementById("searchToggleBtn");
    const chatDrawer = document.getElementById("chatDrawer");
    const chatBtn = document.getElementById("chatToggleBtn");
    if (
      sidePanel &&
      !sidePanel.classList.contains("hidden") &&
      !sidePanel.contains(e.target) &&
      !searchBtn?.contains(e.target) &&
      !chatDrawer?.contains(e.target) &&
      !chatBtn?.contains(e.target)
    ) {
      sidePanel.classList.add("hidden");
      document.getElementById("panelBody").scrollTop = 0;
      clearSelection(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllPopovers();
      closeCityDropdown();
      document.getElementById("aboutModal").classList.add("hidden");
      dismissWelcome();
      clearSelection(true);
      document.getElementById("sidePanel").classList.add("hidden");
  document.getElementById("panelBody").scrollTop = 0;
    }
  });

  function dismissWelcome() {
    document.getElementById("welcomeModal").classList.add("hidden");
    detectNearestCity();
  }

  document.getElementById("helpBtn").onclick = () => {
    document.getElementById("welcomeModal").classList.remove("hidden");
  };
  document.getElementById("closeWelcomeBtn").onclick = dismissWelcome;
  document.getElementById("startExploringBtn").onclick = dismissWelcome;
  document.getElementById("welcomeModal").addEventListener("click", (e) => {
    if (e.target.id === "welcomeModal") dismissWelcome();
  });

  document.getElementById("welcomeModal").classList.remove("hidden");

  document.getElementById("aboutModal").addEventListener("click", (e) => {
    if (e.target.id === "aboutModal") {
      document.getElementById("aboutModal").classList.add("hidden");
    }
  });
  document.getElementById("toggleAllLinesBtn").onclick = () => {
    const allIds = Object.keys(metroData.routes);
    if (activeLines.size === allIds.length) activeLines.clear();
    else activeLines = new Set(allIds);
    map.getSource("metro-lines")?.setData(buildLinesGeoJSON());
    map.getSource("metro-stations")?.setData(buildStationsGeoJSON());
    map.getSource("metro-depots")?.setData(buildDepotsGeoJSON());
    tickSimulation(true);
  };

  document.getElementById("serviceSelect").onchange = (e) => {
    selectedService = e.target.value;
    tickSimulation(true);
  };

  document.querySelectorAll("#speedBtns button").forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll("#speedBtns button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      simSpeed = Number(btn.dataset.speed);
      if (simSpeed > 1) simMode = "scrub";
      document.getElementById("speedBadge").textContent = `${simSpeed}×`;
    };
  });

  document.getElementById("timeScrubber").addEventListener("input", (e) => {
    simMode = "scrub";
    simSec = Number(e.target.value);
    document.getElementById("scrubTimeLabel").textContent = formatHHMM(simSec);
    tickSimulation(true);
  });

  document.getElementById("resetLiveBtn").onclick = () => {
    simMode = "live";
    simSpeed = 1;
    simSec = getISTSeconds();
    document.getElementById("speedBadge").textContent = "1×";
    document.getElementById("scrubTimeLabel").textContent = "Live";
    document.querySelectorAll("#speedBtns button").forEach((b) => {
      b.classList.toggle("active", b.dataset.speed === "1");
    });
    tickSimulation(true);
  };

  ["layerTrains", "layerLines", "layerStations", "layerLabels", "layerDepots"].forEach((id) => {
    document.getElementById(id).onchange = applyLayerVisibility;
  });

  document.getElementById("themeToggleBtn").onclick = () => {
    isDark = !isDark;
    document.body.classList.toggle("dark", isDark);
    const btn = document.getElementById("themeToggleBtn");
    btn.textContent = isDark ? "☀️" : "🌙";
    btn.title = isDark ? "Switch to light mode" : "Switch to dark mode";
    map.setStyle(isDark ? STYLES.dark : STYLES.light, { diff: false });
  };

  document.getElementById("zoomInBtn").onclick = () => map.zoomIn();
  document.getElementById("zoomOutBtn").onclick = () => map.zoomOut();
  document.getElementById("locateBtn").onclick = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        userLocation = [pos.coords.longitude, pos.coords.latitude];
        map.getSource("user-location")?.setData(buildUserLocationGeoJSON());
        map.flyTo({ center: userLocation, zoom: 14.5 });
        if (selectedStationId) openStationPanel(selectedStationId);
  else if (selectedTrainId) openTrainPanel(selectedTrainId);
      },
      () => {},
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  document.getElementById("langToggleBtn").onclick = () => {
    lang = lang === "en" ? "regional" : "en";
    updateI18n();
  };

  document.getElementById("aboutBtn").onclick = () => {
    document.getElementById("aboutModal").classList.remove("hidden");
  };
  document.getElementById("closeAboutBtn").onclick = () => {
    document.getElementById("aboutModal").classList.add("hidden");
  };
}

function detectNearestCity() {
  if (userManuallySelectedCity || !navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      if (userManuallySelectedCity) return;
      const lon = pos.coords.longitude;
      const lat = pos.coords.latitude;
      userLocation = [lon, lat];
      map?.getSource("user-location")?.setData(buildUserLocationGeoJSON());
      let bestId = null;
      let bestKm = Infinity;
      for (const city of Object.values(CITIES)) {
        const km = haversineKm(lon, lat, city.center[0], city.center[1]);
        if (km < bestKm) {
          bestKm = km;
          bestId = city.id;
        }
      }
      if (bestId && bestKm <= 1500 && bestId !== currentCityId) {
        switchCity(bestId, { isAutoDetect: true });
      }
    },
    () => {},
    { enableHighAccuracy: false, timeout: 5000, maximumAge: 300000 }
  );
}

init();

window.MetroPulseApp = {
  getState: () => ({
    currentCityId,
    cities: CITIES,
    metroData,
    simSec,
    simMode,
    simSpeed,
    selectedService,
    effectiveServiceDay: metroData ? getEffectiveServiceDay() : null,
    activeLines: Array.from(activeLines),
    lang,
    isDark,
    userLocation,
  }),
  switchCity: (cityId) => switchCity(cityId, { isAutoDetect: false }),
  openStation: (stationId, activeTabLine = null) => openStationPanel(stationId, activeTabLine),
  openLine: (routeId) => openLinePanel(routeId),
  openDepot: (depotId) => openDepotPanel(depotId),
  openTrain: (tripId, follow = false) => {
    openTrainPanel(tripId);
    if (follow) {
      followTrainId = tripId;
      const btn = document.getElementById("followTrainBtn");
      if (btn) btn.textContent = "Following this train (click to stop)";
      tickSimulation(true);
    }
  },
  setLineFilter: (lineIds) => {
    if (!metroData) return;
    activeLines = new Set(lineIds.filter((id) => metroData.routes[id]));
    map?.getSource("metro-lines")?.setData(buildLinesGeoJSON());
    map?.getSource("metro-stations")?.setData(buildStationsGeoJSON());
    map?.getSource("metro-depots")?.setData(buildDepotsGeoJSON());
    tickSimulation(true);
  },
  setLayerVisibility: (layerKey, visible) => {
    const mapIds = {
      trains: "layerTrains",
      lines: "layerLines",
      stations: "layerStations",
      labels: "layerLabels",
      depots: "layerDepots",
    };
    const cb = document.getElementById(mapIds[layerKey]);
    if (!cb) return false;
    cb.checked = Boolean(visible);
    applyLayerVisibility();
    return true;
  },
  setSimTime: (secOrNull) => {
    if (secOrNull === null) {
      document.getElementById("resetLiveBtn")?.click();
      return;
    }
    simMode = "scrub";
    simSec = Math.max(0, Math.min(86400, Number(secOrNull)));
    const scrubber = document.getElementById("timeScrubber");
    if (scrubber) scrubber.value = String(Math.max(18000, Math.min(86400, simSec)));
    const label = document.getElementById("scrubTimeLabel");
    if (label) label.textContent = formatHHMM(simSec);
    tickSimulation(true);
  },
  setSimSpeed: (speed) => {
    const valid = [1, 10, 60].includes(Number(speed)) ? Number(speed) : 1;
    simSpeed = valid;
    if (simSpeed > 1) simMode = "scrub";
    document.querySelectorAll("#speedBtns button").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.speed) === valid);
    });
    const badge = document.getElementById("speedBadge");
    if (badge) badge.textContent = `${valid}×`;
  },
  setServiceDay: (svc) => {
    const sel = document.getElementById("serviceSelect");
    if (!sel) return false;
    const exists = Array.from(sel.options).some((o) => o.value === svc);
    if (!exists) return false;
    selectedService = svc;
    sel.value = svc;
    tickSimulation(true);
    return true;
  },
  setTheme: (dark) => {
    if (Boolean(dark) !== isDark) {
      document.getElementById("themeToggleBtn")?.click();
    }
  },
  setLanguage: (targetLang) => {
    if (targetLang !== "en" && targetLang !== "regional") return;
    lang = targetLang;
    updateI18n();
  },
  locateUser: () =>
    new Promise((resolve, reject) => {
      if (userLocation) return resolve(userLocation);
      if (!navigator.geolocation) return reject(new Error("Geolocation not supported"));
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          userLocation = [pos.coords.longitude, pos.coords.latitude];
          map?.getSource("user-location")?.setData(buildUserLocationGeoJSON());
          map?.flyTo({ center: userLocation, zoom: 14.5 });
          resolve(userLocation);
        },
        (err) => reject(err),
        { enableHighAccuracy: true, timeout: 10000 }
      );
    }),
  flyTo: (lon, lat, zoom = 14) => {
    map?.flyTo({ center: [lon, lat], zoom });
  },
  openAbout: () => document.getElementById("aboutModal")?.classList.remove("hidden"),
  planMetroRoute,
  showRouteOnMap,
  clearRouteHighlight,
  closeSidePanel: () => {
    document.getElementById("sidePanel")?.classList.add("hidden");
    clearSelection(true);
  },
  helpers: {
    computeActiveTrains,
    getStationName,
    getDepotName,
    getTripHeadsign,
    formatHHMM,
    formatClock,
    haversineKm,
  },
};
