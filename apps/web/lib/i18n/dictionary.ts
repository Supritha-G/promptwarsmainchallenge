import type { LanguageCode } from '../types';

export const LANGUAGE_LABELS: Record<LanguageCode, string> = {
  en: 'English',
  hi: 'हिन्दी',
  mr: 'मराठी',
  ta: 'தமிழ்',
  te: 'తెలుగు',
  bn: 'বাংলা',
};

export interface UiStrings {
  appName: string;
  onboardingTitle: string;
  onboardingSubtitle: string;
  useMyLocation: string;
  cityLabel: string;
  cityPlaceholder: string;
  familySizeLabel: string;
  dwellingTypeLabel: string;
  dwellingApartment: string;
  dwellingHouse: string;
  dwellingInformal: string;
  dwellingOther: string;
  elderlyOrDisabledLabel: string;
  hasPetsLabel: string;
  floodProneLabel: string;
  floodYes: string;
  floodNo: string;
  floodUnknown: string;
  languageLabel: string;
  additionalContextLabel: string;
  additionalContextPlaceholder: string;
  submit: string;
  weatherTitle: string;
  forecastTitle: string;
  alertsTitle: string;
  noActiveRisk: string;
  preparednessPlanTitle: string;
  regenerate: string;
  beforeTab: string;
  duringTab: string;
  afterTab: string;
  safetyTipsTitle: string;
  checklistTitle: string;
  progressLabel: string;
  travelAdvisoryTitle: string;
  travelOrigin: string;
  travelDestination: string;
  travelDate: string;
  getAdvisory: string;
  chatTitle: string;
  chatPlaceholder: string;
  send: string;
  editProfile: string;
  loading: string;
  errorGeneric: string;
  retry: string;
}

const en: UiStrings = {
  appName: 'Monsoon Mitra',
  onboardingTitle: 'Get your monsoon preparedness plan',
  onboardingSubtitle: 'Tell us about your household so we can personalize your plan.',
  useMyLocation: 'Use my current location',
  cityLabel: 'City',
  cityPlaceholder: 'e.g. Mumbai',
  familySizeLabel: 'Family size',
  dwellingTypeLabel: 'Dwelling type',
  dwellingApartment: 'Apartment',
  dwellingHouse: 'Independent house',
  dwellingInformal: 'Informal settlement',
  dwellingOther: 'Other',
  elderlyOrDisabledLabel: 'Elderly or disabled members at home',
  hasPetsLabel: 'Pets at home',
  floodProneLabel: 'Is your area flood-prone?',
  floodYes: 'Yes',
  floodNo: 'No',
  floodUnknown: "I'm not sure",
  languageLabel: 'Preferred language',
  additionalContextLabel: 'Anything else we should know? (optional)',
  additionalContextPlaceholder: 'e.g. ground floor, near a river...',
  submit: 'Generate my plan',
  weatherTitle: 'Current weather',
  forecastTitle: 'Forecast',
  alertsTitle: 'Alerts',
  noActiveRisk: 'No active severe weather risk right now.',
  preparednessPlanTitle: 'Your preparedness plan',
  regenerate: 'Regenerate',
  beforeTab: 'Before',
  duringTab: 'During',
  afterTab: 'After',
  safetyTipsTitle: 'Safety tips',
  checklistTitle: 'Checklist',
  progressLabel: 'items ready',
  travelAdvisoryTitle: 'Travel advisory',
  travelOrigin: 'From',
  travelDestination: 'To',
  travelDate: 'Travel date',
  getAdvisory: 'Get advisory',
  chatTitle: 'Ask Monsoon Mitra',
  chatPlaceholder: 'Ask about monsoon safety, travel, or preparation...',
  send: 'Send',
  editProfile: 'Edit profile',
  loading: 'Loading...',
  errorGeneric: 'Something went wrong. Please try again.',
  retry: 'Retry',
};

const hi: UiStrings = {
  appName: 'मानसून मित्र',
  onboardingTitle: 'अपनी मानसून तैयारी योजना बनाएं',
  onboardingSubtitle: 'व्यक्तिगत योजना के लिए अपने परिवार की जानकारी दें।',
  useMyLocation: 'मेरा वर्तमान स्थान उपयोग करें',
  cityLabel: 'शहर',
  cityPlaceholder: 'जैसे मुंबई',
  familySizeLabel: 'परिवार का आकार',
  dwellingTypeLabel: 'आवास का प्रकार',
  dwellingApartment: 'अपार्टमेंट',
  dwellingHouse: 'स्वतंत्र घर',
  dwellingInformal: 'अनौपचारिक बस्ती',
  dwellingOther: 'अन्य',
  elderlyOrDisabledLabel: 'घर में बुजुर्ग या दिव्यांग सदस्य',
  hasPetsLabel: 'घर में पालतू जानवर',
  floodProneLabel: 'क्या आपका क्षेत्र बाढ़-प्रवण है?',
  floodYes: 'हाँ',
  floodNo: 'नहीं',
  floodUnknown: 'मुझे पक्का नहीं पता',
  languageLabel: 'पसंदीदा भाषा',
  additionalContextLabel: 'और कुछ बताना चाहेंगे? (वैकल्पिक)',
  additionalContextPlaceholder: 'जैसे भूतल पर, नदी के पास...',
  submit: 'मेरी योजना बनाएं',
  weatherTitle: 'वर्तमान मौसम',
  forecastTitle: 'पूर्वानुमान',
  alertsTitle: 'चेतावनियाँ',
  noActiveRisk: 'अभी कोई गंभीर मौसम जोखिम नहीं है।',
  preparednessPlanTitle: 'आपकी तैयारी योजना',
  regenerate: 'फिर से बनाएं',
  beforeTab: 'पहले',
  duringTab: 'दौरान',
  afterTab: 'बाद में',
  safetyTipsTitle: 'सुरक्षा सुझाव',
  checklistTitle: 'चेकलिस्ट',
  progressLabel: 'वस्तुएं तैयार',
  travelAdvisoryTitle: 'यात्रा सलाह',
  travelOrigin: 'कहाँ से',
  travelDestination: 'कहाँ तक',
  travelDate: 'यात्रा की तारीख',
  getAdvisory: 'सलाह प्राप्त करें',
  chatTitle: 'मानसून मित्र से पूछें',
  chatPlaceholder: 'मानसून सुरक्षा, यात्रा या तैयारी के बारे में पूछें...',
  send: 'भेजें',
  editProfile: 'प्रोफ़ाइल संपादित करें',
  loading: 'लोड हो रहा है...',
  errorGeneric: 'कुछ गलत हो गया। कृपया पुनः प्रयास करें।',
  retry: 'पुनः प्रयास करें',
};

const mr: UiStrings = {
  appName: 'मान्सून मित्र',
  onboardingTitle: 'तुमची मान्सून सज्जता योजना तयार करा',
  onboardingSubtitle: 'वैयक्तिक योजनेसाठी तुमच्या कुटुंबाची माहिती द्या.',
  useMyLocation: 'माझे सध्याचे स्थान वापरा',
  cityLabel: 'शहर',
  cityPlaceholder: 'उदा. पुणे',
  familySizeLabel: 'कुटुंबाचा आकार',
  dwellingTypeLabel: 'निवासाचा प्रकार',
  dwellingApartment: 'अपार्टमेंट',
  dwellingHouse: 'स्वतंत्र घर',
  dwellingInformal: 'अनौपचारिक वस्ती',
  dwellingOther: 'इतर',
  elderlyOrDisabledLabel: 'घरात वृद्ध किंवा दिव्यांग सदस्य',
  hasPetsLabel: 'घरात पाळीव प्राणी',
  floodProneLabel: 'तुमचा भाग पूरप्रवण आहे का?',
  floodYes: 'होय',
  floodNo: 'नाही',
  floodUnknown: 'मला खात्री नाही',
  languageLabel: 'पसंतीची भाषा',
  additionalContextLabel: 'आणखी काही सांगायचे आहे का? (ऐच्छिक)',
  additionalContextPlaceholder: 'उदा. तळमजल्यावर, नदीजवळ...',
  submit: 'माझी योजना तयार करा',
  weatherTitle: 'सध्याचे हवामान',
  forecastTitle: 'अंदाज',
  alertsTitle: 'सूचना',
  noActiveRisk: 'सध्या कोणताही गंभीर हवामान धोका नाही.',
  preparednessPlanTitle: 'तुमची सज्जता योजना',
  regenerate: 'पुन्हा तयार करा',
  beforeTab: 'आधी',
  duringTab: 'दरम्यान',
  afterTab: 'नंतर',
  safetyTipsTitle: 'सुरक्षा टिप्स',
  checklistTitle: 'चेकलिस्ट',
  progressLabel: 'वस्तू तयार',
  travelAdvisoryTitle: 'प्रवास सल्ला',
  travelOrigin: 'येथून',
  travelDestination: 'येथपर्यंत',
  travelDate: 'प्रवासाची तारीख',
  getAdvisory: 'सल्ला मिळवा',
  chatTitle: 'मान्सून मित्रला विचारा',
  chatPlaceholder: 'मान्सून सुरक्षा, प्रवास किंवा तयारीबद्दल विचारा...',
  send: 'पाठवा',
  editProfile: 'प्रोफाइल संपादित करा',
  loading: 'लोड होत आहे...',
  errorGeneric: 'काहीतरी चूक झाली. कृपया पुन्हा प्रयत्न करा.',
  retry: 'पुन्हा प्रयत्न करा',
};

const ta: UiStrings = {
  appName: 'மான்சூன் மித்ரா',
  onboardingTitle: 'உங்கள் பருவமழை தயார்நிலைத் திட்டத்தைப் பெறுங்கள்',
  onboardingSubtitle: 'தனிப்பயன் திட்டத்திற்கு உங்கள் குடும்பத்தைப் பற்றி கூறுங்கள்.',
  useMyLocation: 'எனது தற்போதைய இருப்பிடத்தைப் பயன்படுத்து',
  cityLabel: 'நகரம்',
  cityPlaceholder: 'எ.கா. சென்னை',
  familySizeLabel: 'குடும்ப அளவு',
  dwellingTypeLabel: 'குடியிருப்பு வகை',
  dwellingApartment: 'அபார்ட்மென்ட்',
  dwellingHouse: 'தனி வீடு',
  dwellingInformal: 'முறைசாரா குடியிருப்பு',
  dwellingOther: 'மற்றவை',
  elderlyOrDisabledLabel: 'வீட்டில் முதியோர் அல்லது மாற்றுத்திறனாளிகள்',
  hasPetsLabel: 'வீட்டில் செல்லப்பிராணிகள்',
  floodProneLabel: 'உங்கள் பகுதி வெள்ளப் பாதிப்புக்கு உட்பட்டதா?',
  floodYes: 'ஆம்',
  floodNo: 'இல்லை',
  floodUnknown: 'எனக்குத் தெரியவில்லை',
  languageLabel: 'விருப்பமான மொழி',
  additionalContextLabel: 'வேறு ஏதேனும் சொல்ல வேண்டுமா? (விருப்பத்தேர்வு)',
  additionalContextPlaceholder: 'எ.கா. தரைத்தளம், ஆற்றுக்கு அருகில்...',
  submit: 'எனது திட்டத்தை உருவாக்கு',
  weatherTitle: 'தற்போதைய வானிலை',
  forecastTitle: 'முன்னறிவிப்பு',
  alertsTitle: 'எச்சரிக்கைகள்',
  noActiveRisk: 'இப்போது கடுமையான வானிலை அபாயம் இல்லை.',
  preparednessPlanTitle: 'உங்கள் தயார்நிலைத் திட்டம்',
  regenerate: 'மீண்டும் உருவாக்கு',
  beforeTab: 'முன்பு',
  duringTab: 'போது',
  afterTab: 'பிறகு',
  safetyTipsTitle: 'பாதுகாப்பு குறிப்புகள்',
  checklistTitle: 'சரிபார்ப்புப் பட்டியல்',
  progressLabel: 'பொருட்கள் தயார்',
  travelAdvisoryTitle: 'பயண ஆலோசனை',
  travelOrigin: 'இருந்து',
  travelDestination: 'வரை',
  travelDate: 'பயணத் தேதி',
  getAdvisory: 'ஆலோசனை பெறு',
  chatTitle: 'மான்சூன் மித்ராவிடம் கேளுங்கள்',
  chatPlaceholder: 'பருவமழை பாதுகாப்பு, பயணம் அல்லது தயார்நிலை பற்றி கேளுங்கள்...',
  send: 'அனுப்பு',
  editProfile: 'சுயவிவரத்தைத் திருத்து',
  loading: 'ஏற்றுகிறது...',
  errorGeneric: 'ஏதோ தவறு நடந்தது. மீண்டும் முயற்சிக்கவும்.',
  retry: 'மீண்டும் முயற்சி',
};

const te: UiStrings = {
  appName: 'మాన్సూన్ మిత్ర',
  onboardingTitle: 'మీ వర్షాకాల సన్నద్ధత ప్రణాళికను పొందండి',
  onboardingSubtitle: 'వ్యక్తిగతీకరించిన ప్రణాళిక కోసం మీ కుటుంబం గురించి చెప్పండి.',
  useMyLocation: 'నా ప్రస్తుత స్థానాన్ని ఉపయోగించండి',
  cityLabel: 'నగరం',
  cityPlaceholder: 'ఉదా. హైదరాబాద్',
  familySizeLabel: 'కుటుంబ పరిమాణం',
  dwellingTypeLabel: 'నివాస రకం',
  dwellingApartment: 'అపార్ట్‌మెంట్',
  dwellingHouse: 'స్వతంత్ర ఇల్లు',
  dwellingInformal: 'అనధికారిక నివాసం',
  dwellingOther: 'ఇతర',
  elderlyOrDisabledLabel: 'ఇంట్లో వృద్ధులు లేదా దివ్యాంగులు',
  hasPetsLabel: 'ఇంట్లో పెంపుడు జంతువులు',
  floodProneLabel: 'మీ ప్రాంతం వరద ముప్పు ఉన్నదా?',
  floodYes: 'అవును',
  floodNo: 'కాదు',
  floodUnknown: 'నాకు తెలియదు',
  languageLabel: 'ఇష్టమైన భాష',
  additionalContextLabel: 'మరేదైనా చెప్పాలనుకుంటున్నారా? (ఐచ్ఛికం)',
  additionalContextPlaceholder: 'ఉదా. గ్రౌండ్ ఫ్లోర్, నది సమీపంలో...',
  submit: 'నా ప్రణాళికను రూపొందించండి',
  weatherTitle: 'ప్రస్తుత వాతావరణం',
  forecastTitle: 'సూచన',
  alertsTitle: 'హెచ్చరికలు',
  noActiveRisk: 'ప్రస్తుతం తీవ్రమైన వాతావరణ ముప్పు లేదు.',
  preparednessPlanTitle: 'మీ సన్నద్ధత ప్రణాళిక',
  regenerate: 'మళ్లీ రూపొందించండి',
  beforeTab: 'ముందు',
  duringTab: 'సమయంలో',
  afterTab: 'తర్వాత',
  safetyTipsTitle: 'భద్రతా చిట్కాలు',
  checklistTitle: 'చెక్‌లిస్ట్',
  progressLabel: 'వస్తువులు సిద్ధం',
  travelAdvisoryTitle: 'ప్రయాణ సలహా',
  travelOrigin: 'నుండి',
  travelDestination: 'వరకు',
  travelDate: 'ప్రయాణ తేదీ',
  getAdvisory: 'సలహా పొందండి',
  chatTitle: 'మాన్సూన్ మిత్రను అడగండి',
  chatPlaceholder: 'వర్షాకాల భద్రత, ప్రయాణం లేదా సన్నద్ధత గురించి అడగండి...',
  send: 'పంపండి',
  editProfile: 'ప్రొఫైల్ సవరించండి',
  loading: 'లోడ్ అవుతోంది...',
  errorGeneric: 'ఏదో తప్పు జరిగింది. దయచేసి మళ్లీ ప్రయత్నించండి.',
  retry: 'మళ్లీ ప్రయత్నించండి',
};

const bn: UiStrings = {
  appName: 'মৌসুমি মিত্র',
  onboardingTitle: 'আপনার বর্ষা প্রস্তুতি পরিকল্পনা তৈরি করুন',
  onboardingSubtitle: 'ব্যক্তিগতকৃত পরিকল্পনার জন্য আপনার পরিবার সম্পর্কে বলুন।',
  useMyLocation: 'আমার বর্তমান অবস্থান ব্যবহার করুন',
  cityLabel: 'শহর',
  cityPlaceholder: 'যেমন কলকাতা',
  familySizeLabel: 'পরিবারের আকার',
  dwellingTypeLabel: 'বাসস্থানের ধরন',
  dwellingApartment: 'অ্যাপার্টমেন্ট',
  dwellingHouse: 'স্বতন্ত্র বাড়ি',
  dwellingInformal: 'অনানুষ্ঠানিক বসতি',
  dwellingOther: 'অন্যান্য',
  elderlyOrDisabledLabel: 'বাড়িতে বয়স্ক বা প্রতিবন্ধী সদস্য',
  hasPetsLabel: 'বাড়িতে পোষা প্রাণী',
  floodProneLabel: 'আপনার এলাকা কি বন্যাপ্রবণ?',
  floodYes: 'হ্যাঁ',
  floodNo: 'না',
  floodUnknown: 'নিশ্চিত নই',
  languageLabel: 'পছন্দের ভাষা',
  additionalContextLabel: 'আর কিছু জানাতে চান? (ঐচ্ছিক)',
  additionalContextPlaceholder: 'যেমন গ্রাউন্ড ফ্লোর, নদীর কাছে...',
  submit: 'আমার পরিকল্পনা তৈরি করুন',
  weatherTitle: 'বর্তমান আবহাওয়া',
  forecastTitle: 'পূর্বাভাস',
  alertsTitle: 'সতর্কতা',
  noActiveRisk: 'এই মুহূর্তে কোনো গুরুতর আবহাওয়া ঝুঁকি নেই।',
  preparednessPlanTitle: 'আপনার প্রস্তুতি পরিকল্পনা',
  regenerate: 'পুনরায় তৈরি করুন',
  beforeTab: 'আগে',
  duringTab: 'চলাকালীন',
  afterTab: 'পরে',
  safetyTipsTitle: 'নিরাপত্তা টিপস',
  checklistTitle: 'চেকলিস্ট',
  progressLabel: 'আইটেম প্রস্তুত',
  travelAdvisoryTitle: 'ভ্রমণ পরামর্শ',
  travelOrigin: 'থেকে',
  travelDestination: 'পর্যন্ত',
  travelDate: 'ভ্রমণের তারিখ',
  getAdvisory: 'পরামর্শ নিন',
  chatTitle: 'মৌসুমি মিত্রকে জিজ্ঞাসা করুন',
  chatPlaceholder: 'বর্ষার নিরাপত্তা, ভ্রমণ বা প্রস্তুতি সম্পর্কে জিজ্ঞাসা করুন...',
  send: 'পাঠান',
  editProfile: 'প্রোফাইল সম্পাদনা করুন',
  loading: 'লোড হচ্ছে...',
  errorGeneric: 'কিছু ভুল হয়েছে। আবার চেষ্টা করুন।',
  retry: 'আবার চেষ্টা করুন',
};

export const DICTIONARY: Record<LanguageCode, UiStrings> = { en, hi, mr, ta, te, bn };
