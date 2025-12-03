

import { Language } from './types';
import { Occupation, PahalMetricSamajh, FacilitatorRating, PahalMetricSamvaad, ConfidenceScale } from './types'; // Import new enums

interface Translations {
  [key: string]: {
    App: {
      title: string;
      welcomeMessage: string;
      addCaseStudyButton: string;
      formInstruction: string;
      submissionSuccess: string;
      submissionError: string;
      footerText: string;
    };
    Navbar: {
      yesFoundation: string;
      dashboard: string;
      resources: string;
      english: string;
      hindi: string;
    };
    CaseRecordForm: { // New section for the form
      formTitle: string;
      section1Title: string;
      facilitatorNameLabel: string;
      facilitatorNamePlaceholder: string;
      dateOfInterviewLabel: string;
      locationCenterLabel: string;
      locationCenterPlaceholder: string;
      section2Title: string;
      beneficiaryNameLabel: string;
      beneficiaryNamePlaceholder: string;
      ageLabel: string;
      agePlaceholder: string;
      occupationLabel: string;
      occupationPlaceholder: string;
      occupationStudent: string;
      occupationDailyWage: string;
      occupationHomemaker: string;
      occupationOther: string;
      contactNumberLabel: string;
      contactNumberPlaceholder: string;
      section3Title: string;
      pahalInstruction: string;
      sochMetricTitle: string;
      sochFacilitatorPrompt: string;
      sochDataFieldLabel: string;
      sochQuoteFieldLabel: string;
      sochQuotePlaceholder: string;
      samajhMetricTitle: string;
      samajhFacilitatorPrompt: string;
      samajhDataFieldLabel: string;
      samajhArticle15: string;
      samajhArticle19: string;
      samajhRTI: string;
      samajhFIRProcess: string;
      samajhFundamentalDuties: string;
      samajhTestQuestionLabel: string;
      samajhTestQuestionPlaceholder: string;
      samajhFacilitatorRatingLabel: string;
      samajhFullyUnderstood: string;
      samajhPartiallyUnderstood: string;
      samajhConfused: string;
      samvaadMetricTitle: string;
      samvaadFacilitatorPrompt: string;
      samvaadSelectionLabel: string;
      samvaadDiscussedFamily: string;
      samvaadHelpedFriend: string;
      samvaadConfrontedAuthority: string;
      samvaadNoAction: string;
      samvaadStoryLabel: string;
      samvaadStoryPlaceholder: string;
      section4Title: string;
      facilitatorNoteLabel: string;
      facilitatorNotePlaceholder: string;
      confidenceLevelLabel: string;
      confidenceLevel1: string;
      confidenceLevel2: string;
      confidenceLevel3: string;
      confidenceLevel4: string;
      confidenceLevel5: string;
      photoEvidenceLabel: string;
      photoEvidenceInstruction: string;
      photoEvidenceSizeLimit: string; // New translation key
      submitButton: string;
      submitting: string;
      requiredField: string;
      invalidAge: string;
      fileTypeError: string;
    };
    InterviewGuide: {
      title: string;
      description: string;
      tip1Title: string;
      tip1Content: string;
      tip2Title: string;
      tip2Content: string;
      tip2Bullet1: string;
      tip2Bullet2: string;
      tip2Bullet3: string;
      tip2Bullet4: string;
      tip3Title: string;
      tip3Content: string;
      tip4Title: string;
      tip4Content: string;
    };
    ResourcesContent: {
      title: string;
      description: string;
      preambleTitle: string;
      preambleDescription: string;
      preambleButton: string;
      pahalTitle: string;
      pahalDescription: string;
      pahalButton: string;
      rightsTitle: string;
      rightsDescription: string;
      rightsButton: string;
      glossaryTitle: string;
      glossaryDescription: string;
      glossaryButton: string;
      note: string;
    };
  };
}

export const translationData: Translations = {
  [Language.ENGLISH]: {
    App: {
      title: "Yes Foundation: Field Reporting Dashboard",
      welcomeMessage:
        "Welcome, Facilitator! Use this dashboard to document beneficiary case records and stories from the field. Your detailed inputs are crucial for understanding the impact of our programs.",
      addCaseStudyButton: "➕ Add New Case Study",
      formInstruction:
        "Please fill out the form below with the beneficiary's details and interview responses.",
      submissionSuccess: "Case record submitted successfully!",
      submissionError: "Failed to submit case record. Please try again.",
      footerText: "© {year} Yes Foundation. All rights reserved.",
    },
    Navbar: {
      yesFoundation: "Yes Foundation",
      dashboard: "Dashboard",
      resources: "Resources",
      english: "English",
      hindi: "हिंदी",
    },
    CaseRecordForm: {
      formTitle: "Yes Foundation: Field Case Record",
      section1Title: "Section 1: Facilitator & Location (Logistics)",
      facilitatorNameLabel: "Facilitator Name",
      facilitatorNamePlaceholder: "Select Facilitator",
      dateOfInterviewLabel: "Date of Interview",
      locationCenterLabel: "Location/Center",
      locationCenterPlaceholder: "e.g., Delhi, Community Center A",
      section2Title: "Section 2: Beneficiary Profile",
      beneficiaryNameLabel: "Beneficiary Name",
      beneficiaryNamePlaceholder: "Full Name",
      ageLabel: "Age",
      agePlaceholder: "e.g., 25",
      occupationLabel: "Occupation",
      occupationPlaceholder: "Select Occupation",
      occupationStudent: Occupation.STUDENT,
      occupationDailyWage: Occupation.DAILY_WAGE,
      occupationHomemaker: Occupation.HOMEMAKER,
      occupationOther: Occupation.OTHER,
      contactNumberLabel: "Contact Number (Optional)",
      contactNumberPlaceholder: "e.g., +919876543210",
      section3Title: "Section 3: The Interview (PAHAL Framework)",
      pahalInstruction: "Instruction for Facilitator: Ask these questions conversationally. Do not read them like a robot.",
      sochMetricTitle: "Metric: SOCH (Perception Shift)",
      sochFacilitatorPrompt: "Ask them: 'Before the workshop, did you think the Constitution was useful for you?'",
      sochDataFieldLabel: "Low Relevance (Before) → High Relevance (Now)",
      sochQuoteFieldLabel: "Quote Field: Write exactly what they said in Hindi/English.",
      sochQuotePlaceholder: "e.g., 'Pehle lagta tha ye wakeelon ki kitab hai...'",
      samajhMetricTitle: "Metric: SAMAJH (Specific Knowledge)",
      samajhFacilitatorPrompt: "Ask: 'Which specific right or value did you understand clearly?'",
      samajhDataFieldLabel: "Specific Right or Value Understood",
      samajhArticle15: PahalMetricSamajh.ARTICLE_15,
      samajhArticle19: PahalMetricSamajh.ARTICLE_19,
      samajhRTI: PahalMetricSamajh.RTI,
      samajhFIRProcess: PahalMetricSamajh.FIR_PROCESS,
      samajhFundamentalDuties: PahalMetricSamajh.FUNDAMENTAL_DUTIES,
      samajhTestQuestionLabel: "Test Question: Ask them to explain that right in their own words. Did they understand it correctly?",
      samajhTestQuestionPlaceholder: "Beneficiary's explanation and facilitator's assessment.",
      samajhFacilitatorRatingLabel: "Facilitator Rating:",
      samajhFullyUnderstood: FacilitatorRating.FULLY_UNDERSTOOD,
      samajhPartiallyUnderstood: FacilitatorRating.PARTIALLY_UNDERSTOOD,
      samajhConfused: FacilitatorRating.CONFUSED,
      samvaadMetricTitle: "Metric: SAMVAAD & SAMAVESH (Action)",
      samvaadFacilitatorPrompt: "Ask: 'Have you used this knowledge to help yourself or talk to others?'",
      samvaadSelectionLabel: "Action Taken",
      samvaadDiscussedFamily: PahalMetricSamvaad.DISCUSSED_FAMILY,
      samvaadHelpedFriend: PahalMetricSamvaad.HELPED_FRIEND,
      samvaadConfrontedAuthority: PahalMetricSamvaad.CONFRONTED_AUTHORITY,
      samvaadNoAction: PahalMetricSamvaad.NO_ACTION,
      samvaadStoryLabel: "The Story (Long Answer): Describe the incident in detail. What was the problem? How did they use the Constitution to solve it?",
      samvaadStoryPlaceholder: "Describe the incident here...",
      section4Title: "Section 4: Evidence & Facilitator Observation",
      facilitatorNoteLabel: "Facilitator's Note: What is your observation of this beneficiary's confidence level?",
      facilitatorNotePlaceholder: "Your observations...",
      confidenceLevelLabel: "Confidence Level (1-5 Scale):",
      confidenceLevel1: "1 (Very Low)",
      confidenceLevel2: "2 (Low)",
      confidenceLevel3: "3 (Medium)",
      confidenceLevel4: "4 (High)",
      confidenceLevel5: "5 (Very High)",
      photoEvidenceLabel: "Photo Evidence:",
      photoEvidenceInstruction: "Take a photo of the beneficiary (with permission). Max file size 5MB.",
      photoEvidenceSizeLimit: "File size must be less than 5MB.", // New translation
      submitButton: "Submit Case Record",
      submitting: "Submitting...",
      requiredField: "This field is required.",
      invalidAge: "Please enter a valid age (1-120).",
      fileTypeError: "Only image files (JPG, PNG, GIF) are allowed.",
    },
    InterviewGuide: {
      title: "Interview Guide",
      description:
        "This section provides tips to help you extract the best stories from beneficiaries using the PAHAL Framework. Remember, your goal is to guide them to share their experiences, not just get 'yes' or 'no' answers.",
      tip1Title: "Tip 1: Dig Deeper Beyond 'Good'",
      tip1Content:
        "If they say, 'The workshop was good,' ask 'WHY? What specifically resonated with you? What did you learn that was new or surprising?' Encourage them to elaborate with examples.",
      tip2Title: "Tip 2: Look for Specific Instances of Action",
      tip2Content: "Pay close attention to stories involving:",
      tip2Bullet1: "RTI: Did they file one? For what? What was the outcome?",
      tip2Bullet2:
        "Police Interactions: How did they handle a situation with authorities using their knowledge?",
      tip2Bullet3:
        "Gender Discussions: Did they challenge norms or advocate for equality in their family or community?",
      tip2Bullet4:
        "Helping Others: How did they apply their learning to assist a friend, family member, or neighbor?",
      tip3Title: "Tip 3: Focus on Before & After",
      tip3Content:
        "When discussing 'SOCH' (Perception Shift), try to understand their mindset *before* the workshop. What were their beliefs? How have they changed *now*? This contrast highlights the transformation.",
      tip4Title: "Tip 4: Emphasize 'Their Own Words'",
      tip4Content:
        "For 'SAMAJH' (Specific Knowledge) and 'Quote Field', aim for direct quotes. Capture their exact phrasing, even if it's a mix of Hindi and English. This authenticity is crucial for the story.",
    },
    ResourcesContent: {
      title: "Essential Resources",
      description:
        "Here you'll find key documents and materials that can assist you during interviews and provide quick references for beneficiaries. Feel free to use these during your field work.",
      preambleTitle: "Indian Constitution Preamble (PDF)",
      preambleDescription:
        "A quick reference to the Preamble of the Indian Constitution, highlighting its core values and principles.",
      preambleButton: "View Preamble",
      pahalTitle: "PAHAL Framework Booklet (PDF)",
      pahalDescription:
        "Detailed guide on the PAHAL Framework used for beneficiary interviews and impact assessment.",
      pahalButton: "Access Booklet",
      rightsTitle: "Understanding Your Rights (PDF)",
      rightsDescription:
        "A simplified guide on fundamental rights and duties for quick reference.",
      rightsButton: "Read More",
      glossaryTitle: "Common Legal Terms Glossary (PDF)",
      glossaryDescription:
        "A glossary of frequently used legal terms to aid understanding during discussions.",
      glossaryButton: "View Glossary",
      note: "Note: All linked resources open in a new tab. Please ensure you have an active internet connection to access them.",
    },
  },
  [Language.HINDI]: {
    App: {
      title: "यस फाउंडेशन: फील्ड रिपोर्टिंग डैशबोर्ड",
      welcomeMessage:
        "स्वागत है, फैसिलिटेटर! इस डैशबोर्ड का उपयोग लाभार्थियों के केस रिकॉर्ड और फील्ड से कहानियों को दर्ज करने के लिए करें। आपके विस्तृत इनपुट हमारे कार्यक्रमों के प्रभाव को समझने के लिए महत्वपूर्ण हैं।",
      addCaseStudyButton: "➕ नया केस स्टडी जोड़ें",
      formInstruction:
        "कृपया लाभार्थी के विवरण और साक्षात्कार प्रतिक्रियाओं के साथ नीचे दिए गए फॉर्म भरें।",
      submissionSuccess: "केस रिकॉर्ड सफलतापूर्वक सबमिट किया गया!",
      submissionError: "केस रिकॉर्ड सबमिट करने में विफल। कृपया पुनः प्रयास करें।",
      footerText: "© {year} यस फाउंडेशन। सर्वाधिकार सुरक्षित।",
    },
    Navbar: {
      yesFoundation: "यस फाउंडेशन",
      dashboard: "डैशबोर्ड",
      resources: "संसाधन",
      english: "English",
      hindi: "हिंदी",
    },
    CaseRecordForm: {
      formTitle: "यस फाउंडेशन: फील्ड केस रिकॉर्ड",
      section1Title: "धारा 1: फैसिलिटेटर और स्थान (लॉजिस्टिक्स)",
      facilitatorNameLabel: "फैसिलिटेटर का नाम",
      facilitatorNamePlaceholder: "फैसिलिटेटर चुनें",
      dateOfInterviewLabel: "साक्षात्कार की तिथि",
      locationCenterLabel: "स्थान/केंद्र",
      locationCenterPlaceholder: "उदाहरण: दिल्ली, सामुदायिक केंद्र ए",
      section2Title: "धारा 2: लाभार्थी प्रोफ़ाइल",
      beneficiaryNameLabel: "लाभार्थी का नाम",
      beneficiaryNamePlaceholder: "पूरा नाम",
      ageLabel: "आयु",
      agePlaceholder: "उदाहरण: 25",
      occupationLabel: "पेशा",
      occupationPlaceholder: "पेशा चुनें",
      occupationStudent: "छात्र",
      occupationDailyWage: "दैनिक वेतन भोगी",
      occupationHomemaker: "गृहणी",
      occupationOther: "अन्य",
      contactNumberLabel: "संपर्क नंबर (वैकल्पिक)",
      contactNumberPlaceholder: "उदाहरण: +919876543210",
      section3Title: "धारा 3: साक्षात्कार (पहल फ्रेमवर्क)",
      pahalInstruction: "फैसिलिटेटर के लिए निर्देश: इन प्रश्नों को बातचीत के लहजे में पूछें। इन्हें रोबोट की तरह न पढ़ें।",
      sochMetricTitle: "मीट्रिक: सोच (धारणा में बदलाव)",
      sochFacilitatorPrompt: "उनसे पूछें: 'कार्यशाला से पहले, क्या आपको लगता था कि संविधान आपके लिए उपयोगी है?'",
      sochDataFieldLabel: "कम प्रासंगिकता (पहले) → उच्च प्रासंगिकता (अब)",
      sochQuoteFieldLabel: "उद्धरण क्षेत्र: उन्होंने हिंदी/अंग्रेजी में जो कहा, उसे हूबहू लिखें।",
      sochQuotePlaceholder: "उदाहरण: 'पहले लगता था ये वकीलों की किताब है...'",
      samajhMetricTitle: "मीट्रिक: समझ (विशिष्ट ज्ञान)",
      samajhFacilitatorPrompt: "पूछें: 'आपको कौन सा विशिष्ट अधिकार या मूल्य स्पष्ट रूप से समझ आया?'",
      samajhDataFieldLabel: "समझ में आया विशिष्ट अधिकार या मूल्य",
      samajhArticle15: "अनुच्छेद 15 (भेदभाव)",
      samajhArticle19: "अनुच्छेद 19 (भाषण)",
      samajhRTI: "आरटीआई",
      samajhFIRProcess: "एफआईआर प्रक्रिया",
      samajhFundamentalDuties: "मौलिक कर्तव्य",
      samajhTestQuestionLabel: "परीक्षण प्रश्न: उनसे उस अधिकार को अपने शब्दों में समझाने के लिए कहें। क्या वे इसे सही ढंग से समझ पाए?",
      samajhTestQuestionPlaceholder: "लाभार्थी का स्पष्टीकरण और फैसिलिटेटर का आकलन।",
      samajhFacilitatorRatingLabel: "फैसिलिटेटर रेटिंग:",
      samajhFullyUnderstood: "पूरी तरह समझा",
      samajhPartiallyUnderstood: "आंशिक रूप से समझा",
      samajhConfused: "भ्रमित",
      samvaadMetricTitle: "मीट्रिक: संवाद और समावेश (कार्यवाही)",
      samvaadFacilitatorPrompt: "पूछें: 'क्या आपने इस ज्ञान का उपयोग अपनी मदद करने या दूसरों से बात करने के लिए किया है?'",
      samvaadSelectionLabel: "की गई कार्यवाही",
      samvaadDiscussedFamily: "परिवार के साथ चर्चा की",
      samvaadHelpedFriend: "एक दोस्त की मदद की",
      samvaadConfrontedAuthority: "एक प्राधिकारी का सामना किया",
      samvaadNoAction: "अभी तक कोई कार्यवाही नहीं",
      samvaadStoryLabel: "कहानी (विस्तृत उत्तर): घटना का विस्तार से वर्णन करें। समस्या क्या थी? उन्होंने संविधान का उपयोग करके इसे कैसे हल किया?",
      samvaadStoryPlaceholder: "घटना का वर्णन यहां करें...",
      section4Title: "धारा 4: साक्ष्य और फैसिलिटेटर अवलोकन",
      facilitatorNoteLabel: "फैसिलिटेटर का नोट: इस लाभार्थी के आत्मविश्वास के स्तर पर आपका क्या अवलोकन है?",
      facilitatorNotePlaceholder: "आपके अवलोकन...",
      confidenceLevelLabel: "आत्मविश्वास का स्तर (1-5 स्केल):",
      confidenceLevel1: "1 (बहुत कम)",
      confidenceLevel2: "2 (कम)",
      confidenceLevel3: "3 (मध्यम)",
      confidenceLevel4: "4 (उच्च)",
      confidenceLevel5: "5 (बहुत उच्च)",
      photoEvidenceLabel: "फोटो साक्ष्य:",
      photoEvidenceInstruction: "लाभार्थी की फोटो लें (अनुमति के साथ)। अधिकतम फ़ाइल आकार 5MB।",
      photoEvidenceSizeLimit: "फ़ाइल का आकार 5MB से कम होना चाहिए।", // New translation
      submitButton: "केस रिकॉर्ड सबमिट करें",
      submitting: "सबमिट हो रहा है...",
      requiredField: "यह फ़ील्ड आवश्यक है।",
      invalidAge: "कृपया एक वैध आयु (1-120) दर्ज करें।",
      fileTypeError: "केवल छवि फ़ाइलें (JPG, PNG, GIF) अनुमत हैं।",
    },
    InterviewGuide: {
      title: "साक्षात्कार मार्गदर्शिका",
      description:
        "यह अनुभाग आपको पहल फ्रेमवर्क का उपयोग करके लाभार्थियों से सर्वोत्तम कहानियों को निकालने में मदद करने के लिए सुझाव प्रदान करता है। याद रखें, आपका लक्ष्य उन्हें अपने अनुभवों को साझा करने के लिए मार्गदर्शन करना है, न कि केवल 'हां' या 'नहीं' उत्तर प्राप्त करना।",
      tip1Title: "टिप 1: 'अच्छा' से परे गहराई से खोदें",
      tip1Content:
        "यदि वे कहते हैं, 'कार्यशाला अच्छी थी,' तो पूछें 'क्यों? आपको विशेष रूप से क्या पसंद आया? आपने नया या आश्चर्यजनक क्या सीखा?' उन्हें उदाहरणों के साथ विस्तार से बताने के लिए प्रोत्साहित करें।",
      tip2Title: "टिप 2: कार्रवाई के विशिष्ट उदाहरणों की तलाश करें",
      tip2Content: "इनसे जुड़ी कहानियों पर विशेष ध्यान दें:",
      tip2Bullet1: "आरटीआई: क्या उन्होंने एक दायर किया? किस लिए? परिणाम क्या रहा?",
      tip2Bullet2:
        "पुलिस बातचीत: उन्होंने अपने ज्ञान का उपयोग करके अधिकारियों के साथ एक स्थिति को कैसे संभाला?",
      tip2Bullet3:
        "लिंग चर्चा: क्या उन्होंने अपने परिवार या समुदाय में मानदंडों को चुनौती दी या समानता की वकालत की?",
      tip2Bullet4:
        "दूसरों की मदद करना: उन्होंने एक दोस्त, परिवार के सदस्य या पड़ोसी की सहायता के लिए अपने सीखने को कैसे लागू किया?",
      tip3Title: "टिप 3: पहले और बाद पर ध्यान दें",
      tip3Content:
        "जब 'सोच' (धारणा परिवर्तन) पर चर्चा करें, तो कार्यशाला से *पहले* उनकी मानसिकता को समझने की कोशिश करें। उनकी मान्यताएं क्या थीं? वे *अब* कैसे बदल गए हैं? यह विरोधाभास परिवर्तन को उजागर करता है।",
      tip4Title: "टिप 4: 'उनके अपने शब्दों' पर जोर दें",
      tip4Content:
        "'समझ' (विशिष्ट ज्ञान) और 'उद्धरण क्षेत्र' के लिए, सीधे उद्धरणों का लक्ष्य रखें। उनके सटीक वाक्यांशों को कैप्चर करें, भले ही यह हिंदी और अंग्रेजी का मिश्रण हो। यह प्रामाणिकता कहानी के लिए महत्वपूर्ण है।",
    },
    ResourcesContent: {
      title: "आवश्यक संसाधन",
      description:
        "यहां आपको प्रमुख दस्तावेज और सामग्री मिलेगी जो साक्षात्कारों के दौरान आपकी सहायता कर सकती है और लाभार्थियों के लिए त्वरित संदर्भ प्रदान कर सकती है। अपने फील्ड कार्य के दौरान इनका उपयोग करने में संकोच न करें।",
      preambleTitle: "भारतीय संविधान की प्रस्तावना (पीडीएफ)",
      preambleDescription:
        "भारतीय संविधान की प्रस्तावना का एक त्वरित संदर्भ, इसके मूल मूल्यों और सिद्धांतों को उजागर करता है।",
      preambleButton: "प्रस्तावना देखें",
      pahalTitle: "पहल फ्रेमवर्क पुस्तिका (पीडीएफ)",
      pahalDescription:
        "लाभार्थी साक्षात्कारों और प्रभाव मूल्यांकन के लिए उपयोग किए जाने वाले पहल फ्रेमवर्क पर विस्तृत मार्गदर्शिका।",
      pahalButton: "पुस्तिका तक पहुंचें",
      rightsTitle: "आपके अधिकारों को समझना (पीडीएफ)",
      rightsDescription:
        "त्वरित संदर्भ के लिए मौलिक अधिकारों और कर्तव्यों पर एक सरलीकृत मार्गदर्शिका।",
      rightsButton: "और पढ़ें",
      glossaryTitle: "सामान्य कानूनी शब्दों की शब्दावली (पीडीएफ)",
      glossaryDescription:
        "चर्चाओं के दौरान समझ में सहायता के लिए अक्सर उपयोग किए जाने वाले कानूनी शब्दों की एक शब्दावली।",
      glossaryButton: "शब्दावली देखें",
      note: "नोट: सभी लिंक किए गए संसाधन एक नए टैब में खुलते हैं। कृपया सुनिश्चित करें कि उन तक पहुंचने के लिए आपके पास एक सक्रिय इंटरनेट कनेक्शन है।",
    },
  },
};