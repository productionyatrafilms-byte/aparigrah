// All page text for Aparigraha in English (en), Hindi (hi) and Gujarati (gj).
//
// Layout: window.APARIGRAHA_DATA.pages.<page> is the list of texts on that page, in page order.
// Each text has an id, en, hi and gj. "\n" marks a line break.
// A text that carries a small second paragraph (ways, slide 4) has a `note` with its own en / hi / gj.
// assets/js/text.js reads this file and fills the .english / .hindi / .gujrati spans of every page.
(function () {
  window.APARIGRAHA_DATA = {
    languages: { en: "English", hi: "Hindi", gj: "Gujarati" },
    pages: {
      index: [
        { id: "index.title", en: "Aparigraha", hi: "अपरिग्रह", gj: "અપરિગ્રહ" },

        {
          id: "index.card6",
          en: "Examples of Aparigraha",
          hi: "अपरिग्रह के उदाहरण",
          gj: "અપરિગ્રહના ઉદાહરણો",
        },
        {
          id: "index.card5",
          en: "Ways to practice Aparigraha",
          hi: "अपरिग्रह का अभ्यास करने के तरीके",
          gj: "અપરિગ્રહ ને અમલ કરવાની રીતો",
        },
        {
          id: "index.card4",
          en: "Pros of Aparigraha",
          hi: "अपरिग्रह के लाभ",
          gj: "અપરિગ્રહ ના ફાયદાઓ",
        },
        {
          id: "index.card3",
          en: "Cons of Parigraha/\nDesire/ Materialism",
          hi: "परिग्रह/इच्छा/परिग्रहना के नकारात्मक पहलू",
          gj: "માલિકી/ઈચ્છા/પરિગ્રહના નકારાત્મક પાસાઓ",
        },
        {
          id: "index.card2",
          en: "Wants and Needs",
          hi: "इच्छाएं और जरूरतें",
          gj: "ઈચ્છાઓ અને જરૂરિયાતો",
        },
        {
          id: "index.card1",
          en: "What is Aparigraha",
          hi: "अपरिग्रह क्या है?",
          gj: "અપરિગ્રહ શું છે?",
        },
      ],

      define: [
        {
          id: "define.title",
          en: "What is Aparigraha",
          hi: "अपरिग्रह क्या है?",
          gj: "અપરિગ્રહ શું છે?",
        },
        {
          id: "define.slide1",
          en: "Aparigraha means minimising the desire for accumulation of possessions",
          hi: "अपरिग्रह का अर्थ है संपत्ति / वस्तुओं के संचय की इच्छा को कम करना।",
          gj: "અપરિગ્રહનો અર્થ થાય છે સંપત્તિ / વસ્તુઓના સંચયની ઇચ્છાને ઓછી કરવી.",
        },
        {
          id: "define.slide2",
          en: "Aparigraha reduces the wants and meets the needs",
          hi: "अपरिग्रह इच्छाओं को कम करता है और ज़रूरतों को पूरा करता है।",
          gj: "અપરિગ્રહ ઈચ્છાઓને ઘટાડે છે અને જરૂરિયાતોને પૂર્ણ કરે છે",
        },
        {
          id: "define.slide3",
          en: "Aparigraha means having no attachment towards our possessions",
          hi: "अपरिग्रह का अर्थ है अपनी संपत्ति / वस्तुओं के प्रति कोई लगाव (राग) न होना।",
          gj: "અપરિગ્રહ એટલે આપણી સંપત્તિ / વસ્તુઓ પ્રત્યે રાગ ન હોવો",
        },
        {
          id: "define.slide4",
          en: "Modern world has adopted the principle of Aparigraha which is termed as “Minimalism”",
          hi: 'आधुनिक दुनिया ने अपरिग्रह के सिद्धांत को अपनाया है, जिसे "मिनिमलीज़म " कहा जाता है।',
          gj: 'આધુનિક વિશ્વએ અપરિગ્રહના સિદ્ધાંતને અપનાવ્યો છે જેને "મિનિમલિઝમ" તરીકે ઓળખવામાં આવે છે.',
        },
        {
          id: "define.slide5",
          en: "Possessions of material things is external possession",
          hi: "भौतिक वस्तुओं का परिग्रह बाहरी परिग्रह है।",
          gj: "ભૌતિક વસ્તુઓનો સંચય એ બાહ્ય પરિગ્રહ છે",
        },
        {
          id: "define.slide6",
          en: "Attachment to material things & people is internal possession",
          hi: "भौतिक वस्तुओं और लोगों के प्रति आसक्ति आंतरिक परिग्रह है।",
          gj: "ભૌતિક વસ્તુઓ અને લોકો પર આસક્તિ એ આંતરિક પરિગ્રહ છે",
        },
      ],

      needs: [
        {
          id: "needs.quote",
          en: "Tirthankar Bhagwan Mahavir wisely said - “Wants and Desires are the main cause of man’s suffering”",
          hi: "इच्छाएँ और अभिलाषा ही मनुष्य के दुखों का मुख्य कारण हैं - भगवान महावीर।",
          gj: "ઈચ્છાઓ અને અભિલાષાઓ માણસના દુઃખનું મુખ્ય કારણ છે” - ભગવાન મહાવીર",
        },
        {
          id: "needs.title",
          en: "Wants and Needs",
          hi: "इच्छाएँ और आवश्यकताएँ",
          gj: "ઇચ્છાઓ અને જરૂરિયાતો",
        },
        {
          id: "needs.necessity",
          en: "Necessity",
          hi: "आवश्यकता",
          gj: "આવશ્યકતા",
        },
        {
          id: "needs.want",
          en: "Want",
          hi: "इच्छा",
          gj: "ઈચ્છા",
        },

        {
          id: "needs.label1",
          en: "Clothes",
          hi: "कपड़े",
          gj: "કપડાં",
        },
        {
          id: "needs.label2",
          en: "Food",
          hi: "भोजन",
          gj: "ખોરાક",
        },
        {
          id: "needs.label3",
          en: "Home",
          hi: "घर",
          gj: "ઘર",
        },
        {
          id: "needs.label4",
          en: "Sleep",
          hi: "सोना/निद्रा",
          gj: "ઊંઘ",
        },
        {
          id: "needs.label5",
          en: "Bath",
          hi: "स्नान",
          gj: "સ્નાન",
        },
        {
          id: "needs.label6",
          en: "Stationery",
          hi: "स्टेशनरी",
          gj: "સ્ટેશનરી",
        },
        {
          id: "needs.label7",
          en: "Vehicle",
          hi: "वाहन",
          gj: "વાહન",
        },
        {
          id: "needs.label8",
          en: "Lifestyle",
          hi: "जीवनशैली",
          gj: "જીવનશૈલી",
        },

        {
          id: "needs.necessity1",
          en: "Simple jeans, T-shirt, Trousers, dress, saree, etc.",
          hi: "साधारण जींस, टी-शर्ट, पतलून, कुरती, साड़ी आदि",
          gj: "સાદા જીન્સ, ટી-શર્ટ, ટ્રાઉઝર, ડ્રેસ, સાડી વગેર",
        },
        {
          id: "needs.want1",
          en: "Branded clothes, designer wear, etc.",
          hi: "ब्रांडेड कपड़े, डिजाइनर वस्त्र आदि",
          gj: "બ્રાન્ડેડ કપડાં, ડિઝાઇનર વસ્ત્રો વગેરે.",
        },
        {
          id: "needs.necessity2",
          en: "Home-made, healthy food",
          hi: "घर का बना खाना, स्वस्थ भोजन",
          gj: "ઘરનું બનાવેલું, તંદુરસ્ત ખોરાક",
        },
        {
          id: "needs.want2",
          en: "Junk food",
          hi: "जंक फूड",
          gj: "જંક ફૂડ",
        },
        {
          id: "needs.necessity3",
          en: "A simple house with simple furniture & basic facilities",
          hi: "साधारण फर्नीचर और मूलभूत सुविधाओं वाला एक साधारण घर।",
          gj: "સાદું ફર્નિચર અને સામાન્ય સુવિધાઓ ધરાવતું સાદું ઘર",
        },
        {
          id: "needs.want3",
          en: "Imported furniture, luxury flooring, costly interiors, mattress, home theatre, designer taps, etc.",
          hi: "इम्पोर्टेड फर्नीचर, लक्जरी फर्श, महंगा इंटीरियर, होम थिएटर, डिजाइनर बाथरूम फिटींग आदि।",
          gj: "ઈમ્પોર્ટેડ ફર્નિચર, લક્ઝરી ફ્લોરિંગ, મોંઘું ઇન્ટિરિયર, હોમ થિયેટર, ડિઝાઇનર નળ વગેરે",
        },
        {
          id: "needs.necessity4",
          en: "Simple bed, bedsheets, shawl",
          hi: "साधारण चादर, शॉल",
          gj: "સાદો પલંગ, ચાદર , શાલ",
        },
        {
          id: "needs.want4",
          en: "Dunlop mattresses, soft pillow, A.C., extra soft blanket",
          hi: "डनलप गद्दा, मुलायम तकिया, एसी, अतिरिक्त नरम कंबल",
          gj: "ડનલોપના ગાદલા, નરમ ઓશીકું, A.C., અતિ નરમ ધાબળો",
        },
        {
          id: "needs.necessity5",
          en: "Half a bucket of water",
          hi: "आधा बाल्टी पानी।",
          gj: "અડધી ડોલ પાણી",
        },
        {
          id: "needs.want5",
          en: "Shower, bathtub, branded soap, shampoo, conditioner, face wash, scrubber, soft, smooth towel",
          hi: "शावर, बाथटब, ब्रांडेड साबुन, शैम्पू, कंडीशनर, फ़ेसवॉश, स्क्रबर, कोमल मुलायम तौलिया",
          gj: "શાવર, બાથ ટબ, બ્રાન્ડેડ સાબુ, શેમ્પૂ, કન્ડિશનર, ફેસ વોશ, સ્ક્રબર, નરમ સ્મૂથ ટુવાલ",
        },
        {
          id: "needs.necessity6",
          en: "Simple pens, pencils, books, a bag, etc",
          hi: "साधारण कलम, पेंसिल, किताबें, दफ़्तर आदि।",
          gj: "સાદી પેન, પેન્સિલ, પુસ્તકો, બેગ વગેરે",
        },
        {
          id: "needs.want6",
          en: "Branded pens, superdeluxe books, fashionable bags, etc.",
          hi: "ब्रांडेड पेन, सुपर डीलक्स किताबें, फैशनेबल बैग आदि।",
          gj: "બ્રાન્ડેડ પેન, સુપરડીલક્સ પુસ્તકો, ફેશનેબલ બેગ વગેરે",
        },
        {
          id: "needs.necessity7",
          en: "2-wheeler, simple car",
          hi: "साधारण वाहन",
          gj: "સ્કુટર, સાદી ગાડી",
        },
        {
          id: "needs.want7",
          en: "Luxury Bikes and Cars",
          hi: "महँगी गाड़ी और बाइक",
          gj: "મોંઘી કાર અને બાઇક",
        },
        {
          id: "needs.necessity8",
          en: "Living a Simple Lifestyle",
          hi: "सादा जीवन",
          gj: "એક સરળ જીવનશૈલી",
        },
        {
          id: "needs.want8",
          en: "Living an extravagant lifestyle",
          hi: "असाधारण आडंबरपूर्ण जीवन शैली",
          gj: "એક ઉડાઉ જીવનશૈલી",
        },
      ],

      cons: [
        {
          id: "cons.title",
          en: "Cons of Parigraha/\nDesire/ Materialism",
          hi: "परिग्रह/इच्छा/परिग्रहना के नकारात्मक पहलू",
          gj: "માલિકી/ઈચ્છા/પરિગ્રહના નકારાત્મક પાસાઓ",
        },
        {
          id: "cons.slide1",
          en: "Desire makes us miserable as the more we have, the more we want & the more we have, the more we are afraid of losing it",
          hi: "इच्छाएं हमें दुखी करती हैं, क्योंकि जितना अधिक हमारे पास होता है, उतना ही हम और चाहने लगते हैं और जितना अधिक हमारे पास होता है, उतना ही हम इसे खोने से डरने लगते हैं।",
          gj: "ઇચ્છાઓ આપણને નાખુશ બનાવે છે, કારણ કે આપણી પાસે જેટલું વધારે છે, તેટલું વધારે આપણે ઈચ્છીએ છીએ. અને આપણી પાસે જેટલું વધારે છે, તેટલું જ આપણને તેને ગુમાવવાનો ડર છે.",
        },
        {
          id: "cons.slide2",
          en: "Materialism is an illusion. The stuff we own ends up owning us",
          hi: "भौतिकवाद (Materialism) एक भ्रम है। हमारे पास जो सामान होता है, वह एक तरह से हमारा मालिक बन जाता है।",
          gj: "ભૌતિકવાદ (Materialism) એક ભ્રમણા છે. આપણી માલિકીની સામગ્રી એક રીતે આપણી માલિક બની જાય છે.",
        },
        {
          id: "cons.slide3",
          en: "Desire for new material things makes us Overlook the things we HAVE",
          hi: "नई भौतिक चीज़ों की इच्छा करके हम उन चीजों को भूल जाते हैं, जो हमारे पास पहले से होती हैं।",
          gj: "નવી ભૌતિક વસ્તુઓની ઈચ્છા આપણને આપણી પાસે રહેલી વસ્તુઓને ભુલાવી દે છે.",
        },
      ],

      pros: [
        {
          id: "pros.title",
          en: "Pros of Aparigraha",
          hi: "अपरिग्रह के लाभ",
          gj: "અપરિગ્રહ ના ફાયદાઓ",
        },
        {
          id: "pros.slide1",
          en: "Save time and energy (Managing lesser things)",
          hi: "समय और ऊर्जा की बचत (कम चीज़ों का प्रबंधन)",
          gj: "સમય અને શક્તિની બચત (ઓછી વસ્તુઓનું સંચાલન કરવું)",
        },
        {
          id: "pros.slide2",
          en: "Save money (buying lesser things)",
          hi: "पैसों की बचत । (कम चीजें खरीदना)",
          gj: "પૈસાની બચત (ઓછી વસ્તુઓ ખરીદવી)",
        },
        {
          id: "pros.slide3",
          en: "More generosity (Minimalism provides us Extra money to help someone)",
          hi: "अपरिग्रह दूसरों की मदद करने के लिये हमे अतिरिक्त धन देता है ।",
          gj: "વધુ ઉદારતા (અપરિગ્રહ આપણને બીજાની મદદ કરવા માટે વધારાના પૈસા આપે છે)",
        },
        {
          id: "pros.slide4",
          en: "More freedom (No worry for unwanted possession)",
          hi: "अधिक स्वतंत्रता (अवांछित परिग्रह के लिए चिंता से मुक्ति)",
          gj: "વધુ સ્વતંત્રતા (અનિચ્છનીય પરિગ્રહ ની ચિંતામાંથી મુક્તિ)",
        },
        {
          id: "pros.slide5",
          en: "More contentment (lesser possessions & lesser comparison means peaceful life)",
          hi: "अधिक संतोष (कम संपत्ति और कम तुलना का अर्थ है शांतिपूर्ण जीवन)",
          gj: "વધુ સંતોષ અને ઓછી સંપત્તિ અને ઓછી સરખામણી એટલે શાંતિપૂર્ણ જીવન)",
        },
        {
          id: "pros.slide6",
          en: "Less stress and distraction (Lesser things to manage)",
          hi: "कम तनाव और व्याकुलता (प्रबंधन करने के लिए कम चीजें)",
          gj: "ઓછો તણાવ અને વિક્ષેપ (ઓછી બાબતોનું સંચાલન કરવું)",
        },
        {
          id: "pros.slide7",
          en: "Helps to enjoy life better (ex Jain Sadhu and Sadhviji Bhagwant)",
          hi: "जीवन का बेहतर आनंद लेने में सहायक (उदाहरण – जैन साधु)",
          gj: "જીવનને વધુ સારી રીતે માણવામાં મદદ કરે છે (ઉદાહરણ – જૈન સાધુ - સાધ્વીજી ભગવંત)",
        },
      ],

      ways: [
        {
          id: "ways.title",
          en: "Ways to practice Aparigraha ",
          hi: "अपरिग्रह का अभ्यास करने के तरीके",
          gj: "અપરિગ્રહ ને અમલ કરવાની રીતો",
        },
        {
          id: "ways.slide1",
          en: "Adopt simple Lifestyle",
          hi: "सादा जीवन अपनाएं।",
          gj: "સાદું જીવન અપનાવો.",
        },
        {
          id: "ways.slide2",
          en: "Try giving up extra possessions (clothes, shoes, material things) to needy",
          hi: "अतिरिक्त परिग्रह (जैसे कि कपड़े, जूते, भौतिक चीजें) त्याग ज़रूरतमंदों को दान करने की आदत डालें।",
          gj: "વધારાની સંપત્તિ (જેમ કે કપડાં, પગરખાં, ભૌતિક વસ્તુઓ) જરુરિતાયતમંદને આપી દેવાની ટેવ પાડો.",
        },
        {
          id: "ways.slide3",
          en: "Donate your older possession before buying a new one",
          hi: "कुछ नई चीज खरीदने से पहले अपनी अन्य चीजों का दान करें।",
          gj: "કંઈક નવું ખરીદતા પહેલા તમારી અન્ય વસ્તુઓનું દાન કરો.",
        },
        {
          id: "ways.slide4",
          en: "Set the upper limit for your clothes, shoes, accessories, house, money, vehicles, jewellery, pets, gadgets, etc.",
          hi: "अपने कपड़े, जूते, सामान, घर, पैसे, वाहन, आभूषण, पालतू जानवर, गैजेट आदि के लिए ऊपरी सीमा निर्धारित करें।",
          gj: "તમારા કપડાં, પગરખાં, એસેસરીઝ, ઘર, પૈસા, વાહનો, જ્વેલરી, પાળતુ પ્રાણી, ગેજેટ્સ વગેરે માટે ઉચ્ચ મર્યાદા સેટ કરો.",
          note: {
            en: "Ex. I will keep only 50 pairs of clothes, 10 pairs of shoes, 7 jewellery sets etc.",
            hi: "उदाहरण के लिए, मैं केवल 50 जोड़ी कपड़े, 10 जोड़ी जूते, 7 आभूषण के सेट आदि रखूंगा",
            gj: "ઉદાહરણ તરીકે, મારી પાસે ફક્ત 50 જોડી કપડાં, 10 જોડી શૂઝ, 7 સેટ જ્વેલરી વગેરે જ રાખીશ.",
          },
        },
        {
          id: "ways.slide5",
          en: "Reduce the attachment for existing material things",
          hi: "मौजूदा भौतिक चीजों के लिए लगाव कम करें।",
          gj: "વર્તમાન ભૌતિક વસ્તુઓ પ્રત્યેનું લગાવ ઘટાડો.",
        },
        {
          id: "ways.slide6",
          en: "Richness is not how much we want but how little we need",
          hi: "अमीरी यह नहीं है कि हमें कितनी ज्यादा चाह है बल्कि यह है कि हमें इसकी कितनी कम जरूरत है।",
          gj: "સમૃદ્ધિ એ નથી કે આપણે કેટલું ઇચ્છીએ છે પરંતુ આપણને કેટલું ઓછું જોઈએ છે.",
        },
        {
          id: "ways.slide7",
          en: "Before buying something, we must ask ourselves whether it is a want or a need. If it is a want, we must try to control ourselves",
          hi: "कुछ भी खरीदने से पहले हमें खुद से यह पूछना चाहिए कि यह इच्छा है या ज़रूरत। यदि यह एक इच्छा है, तो हमें अपने आप को नियंत्रित करने का प्रयास करना चाहिए।",
          gj: "કંઈપણ ખરીદતા પહેલા આપણે આપણી જાતને પૂછવું જોઈએ કે તે આપણી ઈચ્છા છે કે જરૂરિયાત છે. જો તે ઈચ્છા હોય, તો આપણે આપણી જાતને નિયંત્રિત કરવાનો પ્રયાસ કરવો જોઈએ.",
        },
        {
          id: "ways.slide8",
          en: "We must think of needy people when we get a desire",
          hi: "जब हमें कोई इच्छा हो तो हमें जरूरतमंद लोगों के बारे में सोचना चाहिए।",
          gj: "જ્યારે આપણી કોઈ ઈચ્છા હોય ત્યારે આપણે જરૂરિયાતમંદ લોકો વિશે વિચારવું જોઈએ.",
        },
        {
          id: "ways.slide9",
          en: "Less materialistic things = less attachment = more happiness",
          hi: "कम भौतिकवादी (materialistic) वस्तुएं= कम लगाव = अधिक सुख ।",
          gj: "ઓછી ભૌતિક (materialistic) વસ્તુઓ = ઓછી આસક્તિ = વધુ સુખ.",
        },
        {
          id: "ways.slide10",
          en: "Train your mind to have more willpower & stick to the basic needs by practising discipline & self control",
          hi: "अनुशासन और आत्म-नियंत्रण का अभ्यास करके अपने दिमाग को अधिक इच्छाशक्ति रखने और बुनियादी जरूरतों पर टिके रहने के लिए प्रशिक्षित करें।",
          gj: "શિસ્ત અને સ્વ-નિયંત્રણની (Self Control) પ્રેક્ટિસ કરીને તમારા મનને વધુ ઇચ્છાશક્તિ અને મૂળભૂત જરૂરિયાતોને વળગી રહેવા માટે તાલીમ આપો",
        },
        {
          id: "ways.slide11",
          en: "Eat less, talk less, sleep less, stock less",
          hi: "कम खाएं, कम बोलें, कम सोएं, कम संचय करें।",
          gj: "ઓછું ખાઓ, ઓછું બોલો, ઓછું ઊંઘો, ઓછું ભેગું કરો",
        },
      ],

      examples: [
        {
          id: "examples.title",
          en: "Examples of\nAparigraha",
          hi: "अपरिग्रह के उदाहरण",
          gj: "અપરિગ્રહના ઉદાહરણો",
        },
        {
          id: "examples.slide1",
          en: "Sadhu - Sadhviji Bhagwant",
          hi: "साधु साध्वीजी भगवंत",
          gj: "સાધુ- સાધ્વીજી ભગવંત",
        },
        {
          id: "examples.slide2",
          en: "Punya Shravak",
          hi: "पुण्या श्रावक",
          gj: "પુણ્યા શ્રાવક",
        },
        {
          id: "examples.slide3",
          en: "Mahatma Gandhi",
          hi: "महात्मा गांधी",
          gj: "મહાત્મા ગાંધી",
        },
        {
          id: "examples.slide4",
          en: "Kumarpalbhai Shah",
          hi: "कुमारपालभाई शाह",
          gj: "કુમારપાલભાઈ શાહ",
        },
        {
          id: "examples.pranamArrow",
          en: "Pranam",
          hi: "प्रणाम",
          gj: "પ્રણામ",
        },
      ],

      pranam: [
        { id: "pranam.title", en: "Pranam", hi: "प्रणाम", gj: "પ્રણામ" },
        { id: "pranam.home", en: "HOME", hi: "होम", gj: "હોમ" },
      ],
    },
  };
})();
