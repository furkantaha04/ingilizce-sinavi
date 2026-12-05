import type { MultipleChoiceQuestion } from '../../types';

export const modalsQuestions: MultipleChoiceQuestion[] = [
  {
    id: 1,
    type: 'multiple-choice',
    sentence: "You have a bad toothache. You ______ go to the dentist today.",
    options: ["should", "mustn't", "don't have to", "shouldn't"],
    correctAnswer: "should",
    explanation: "Birine tavsiye veya öneri verirken 'should' (-malı/-meli) kalıbı kullanılır. Diş ağrısı için doktora gitmek bir tavsiyedir."
  },
  {
    id: 2,
    type: 'multiple-choice',
    sentence: "Passengers ______ fasten their seatbelts during take-off and landing.",
    options: ["don't have to", "shouldn't", "must", "might"],
    correctAnswer: "must",
    explanation: "Uçakta kalkış ve iniş sırasında kemer bağlamak uyulması zorunlu bir güvenlik kuralıdır; zorunluluk ifade etmek için 'must' kullanılır."
  },
  {
    id: 3,
    type: 'multiple-choice',
    sentence: "It is Sunday tomorrow, so Emre ______ wake up early for school.",
    options: ["mustn't", "doesn't have to", "has to", "must"],
    correctAnswer: "doesn't have to",
    explanation: "Pazar günü okul olmadığı için erken kalkma zorunluluğu yoktur. Zorunluluk olmadığını belirtmek için 3. tekil şahısta 'doesn't have to' kullanılır."
  },
  {
    id: 4,
    type: 'multiple-choice',
    sentence: "Look at that sign! You ______ park your car here; it is strictly forbidden.",
    options: ["should", "don't have to", "have to", "mustn't"],
    correctAnswer: "mustn't",
    explanation: "Kesinlikle yasak olan durumları ifade etmek için 'mustn't' (yapmamalısın / yasaktır) kullanılır."
  },
  {
    id: 5,
    type: 'multiple-choice',
    sentence: "Police officers ______ wear a uniform when they are on duty.",
    options: ["have to", "shouldn't", "don't have to", "mustn't"],
    correctAnswer: "have to",
    explanation: "Görev gereği veya dış kaynaklı kurallar sebebiyle zorunluluk anlatırken çoğul öznelerde 'have to' kullanılır."
  },
  {
    id: 6,
    type: 'multiple-choice',
    sentence: "You ______ eat too much junk food if you want to stay healthy and energetic.",
    options: ["must", "shouldn't", "have to", "can"],
    correctAnswer: "shouldn't",
    explanation: "Sağlıklı kalmak için abur cubur yememek iyi bir tavsiyedir. Olumsuz tavsiye verirken 'shouldn't' kullanılır."
  },
  {
    id: 7,
    type: 'multiple-choice',
    sentence: "______ Ayşe ______ work on Saturdays at her new company?",
    options: ["Must / to", "Do / have to", "Does / have to", "Should / to"],
    correctAnswer: "Does / have to",
    explanation: "'have to' yapısıyla soru sorarken Geniş Zaman yardımcı fiilleri (Do/Does) kullanılır. Özne 'Ayşe' (she) olduğu için 'Does Ayşe have to...' doğru formdur."
  },
  {
    id: 8,
    type: 'multiple-choice',
    sentence: "Yesterday I missed the last bus, so I ______ walk all the way home.",
    options: ["must", "have to", "should", "had to"],
    correctAnswer: "had to",
    explanation: "Cümlede 'Yesterday' (dün) geçmiş zaman ifadesi olduğu için zorunluluğun geçmiş hali olan 'had to' kullanılmalıdır."
  },
  {
    id: 9,
    type: 'multiple-choice',
    sentence: "The city museum is free on Wednesdays. Visitors ______ pay for a ticket.",
    options: ["don't have to", "mustn't", "have to", "should"],
    correctAnswer: "don't have to",
    explanation: "Müze ücretsiz olduğu için bilet ödeme zorunluluğu yoktur. Gereklilik/zorunluluk olmadığını belirtmek için 'don't have to' kullanılır."
  },
  {
    id: 10,
    type: 'multiple-choice',
    sentence: "Elisa is allergic to strawberries, so she ______ eat this strawberry cake.",
    options: ["should", "mustn't", "doesn't have to", "can"],
    correctAnswer: "mustn't",
    explanation: "Alerji gibi sağlık açısından tehlikeli ve kesinlikle yapılmaması gereken durumlarda 'mustn't' kullanılır."
  },
  {
    id: 11,
    type: 'multiple-choice',
    sentence: "We have a very important English exam tomorrow morning. We ______ study tonight.",
    options: ["don't have to", "shouldn't", "must", "mustn't"],
    correctAnswer: "must",
    explanation: "Önemli bir sınav öncesi içten gelen güçlü bir gereklilik ve zorunluluk bildirmek için 'must' kullanılır."
  },
  {
    id: 12,
    type: 'multiple-choice',
    sentence: "It is raining heavily outside. You ______ take your umbrella with you.",
    options: ["should", "mustn't", "don't have to", "shouldn't"],
    correctAnswer: "should",
    explanation: "Yağmur yağdığı için şemsiye almak mantıklı bir öneridir. Tavsiye cümlelerinde 'should' tercih edilir."
  },
  {
    id: 13,
    type: 'multiple-choice',
    sentence: "Students ______ use their mobile phones during the exam; the teacher will take them.",
    options: ["don't have to", "should", "have to", "mustn't"],
    correctAnswer: "mustn't",
    explanation: "Sınav esnasında telefon kullanmak yasaktır. Yasaklama bildirmek için 'mustn't' kullanılır."
  },
  {
    id: 14,
    type: 'multiple-choice',
    sentence: "My brother ______ wear glasses because he can't see the whiteboard clearly.",
    options: ["have to", "has to", "doesn't have to", "mustn't"],
    correctAnswer: "has to",
    explanation: "Özne 'My brother' (he) 3. tekil şahıs olduğu için zorunluluk ifadesi 'has to' şeklinde çekimlenir."
  },
  {
    id: 15,
    type: 'multiple-choice',
    sentence: "You ______ bring any food to the party; we already have plenty of pizza and drinks.",
    options: ["mustn't", "must", "don't have to", "have to"],
    correctAnswer: "don't have to",
    explanation: "Yeterince yiyecek olduğu için yiyecek getirmene gerek yok anlamında 'don't have to' (zorunda değilsin) kullanılır."
  },
  {
    id: 16,
    type: 'multiple-choice',
    sentence: "My father ______ play the guitar very well when he was ten years old.",
    options: ["can", "could", "must", "should"],
    correctAnswer: "could",
    explanation: "'when he was ten years old' ifadesi geçmişteki bir yetenekten bahsettiği için 'can' yerine geçmiş hali olan 'could' kullanılır."
  },
  {
    id: 17,
    type: 'multiple-choice',
    sentence: "______ you please help me carry these heavy boxes to the car?",
    options: ["Could", "Must", "Should", "May"],
    correctAnswer: "Could",
    explanation: "Karşımızdaki kişiden kibar bir şekilde yardım/ricada bulunurken 'Could you please...?' kalıbı kullanılır ('May you' rica için kullanılmaz)."
  },
  {
    id: 18,
    type: 'multiple-choice',
    sentence: "Excuse me, teacher. ______ I go to the toilet, please?",
    options: ["Must", "Should", "Would", "May"],
    correctAnswer: "May",
    explanation: "Öğretmen gibi birinden kibarca izin isterken 'May I...?' kalıbı kullanılır ('Would I...?' izin istemek için kullanılmaz)."
  },
  {
    id: 19,
    type: 'multiple-choice',
    sentence: "Take a warm jacket with you. The sky is very cloudy, so it ______ rain later.",
    options: ["mustn't", "has to", "might", "can't"],
    correctAnswer: "might",
    explanation: "Kesin olmayan, olasılık bildiren durumlarda ('yağabilir / ihtimali var') 'might' kullanılır."
  },
  {
    id: 20,
    type: 'multiple-choice',
    sentence: "Sarah lived in Paris for five years, so she ______ speak French fluently.",
    options: ["can", "mustn't", "shouldn't", "has to"],
    correctAnswer: "can",
    explanation: "Şu an sahip olunan bir yeteneği (Fransızca konuşabilmek) ifade etmek için 'can' kullanılır."
  },
  {
    id: 21,
    type: 'multiple-choice',
    sentence: "______ you open the window, please? It is really hot in the classroom.",
    options: ["Must", "Would", "May", "Should"],
    correctAnswer: "Would",
    explanation: "Birinden kibar bir ricada bulunurken 'Would you ... please?' kalıbı kullanılır."
  },
  {
    id: 22,
    type: 'multiple-choice',
    sentence: "I didn't see Rabia at school today. She ______ be at home because she was sick yesterday.",
    options: ["mustn't", "can't", "shouldn't", "may"],
    correctAnswer: "may",
    explanation: "Dün hasta olduğu için bugün evde olma ihtimali vardır. Olasılık bildirmek için 'may' kullanılır."
  },
  {
    id: 23,
    type: 'multiple-choice',
    sentence: "I looked everywhere for my house keys yesterday, but I ______ find them anywhere.",
    options: ["can't", "mustn't", "couldn't", "shouldn't"],
    correctAnswer: "couldn't",
    explanation: "Dün yaşanan geçmiş bir durumdaki yetersizliği ('bulamadım') anlatmak için 'couldn't' kullanılır."
  },
  {
    id: 24,
    type: 'multiple-choice',
    sentence: "______ I use your dictionary for a minute? I left mine at home.",
    options: ["Can", "Must", "Should", "Would"],
    correctAnswer: "Can",
    explanation: "Birinden bir şeyi kullanmak için izin isterken 'Can I...?' kalıbı kullanılır."
  },
  {
    id: 25,
    type: 'multiple-choice',
    sentence: "Speak quietly, please! The baby ______ be sleeping in the bedroom.",
    options: ["mustn't", "may", "has to", "couldn't"],
    correctAnswer: "may",
    explanation: "Bebeğin şu anda uyuyor olma ihtimalini belirtmek için olasılık bildiren 'may' kullanılır."
  },
  {
    id: 26,
    type: 'multiple-choice',
    sentence: "______ you swim when you were five years old?",
    options: ["Can", "May", "Could", "Must"],
    correctAnswer: "Could",
    explanation: "Geçmişteki bir yeteneği ('beş yaşındayken yüzebilir miydin?') sorarken 'Could' kullanılır."
  },
  {
    id: 27,
    type: 'multiple-choice',
    sentence: "A: \"I can't find my phone.\" B: \"Check your backpack. It ______ be inside.\"",
    options: ["mustn't", "shouldn't", "has to", "could"],
    correctAnswer: "could",
    explanation: "Tahmin ve olasılık bildirirken ('içinde olabilir') 'could' kullanılır."
  },
  {
    id: 28,
    type: 'multiple-choice',
    sentence: "Little Tom is only two years old, so he ______ read or write yet.",
    options: ["can't", "mustn't", "shouldn't", "doesn't have to"],
    correctAnswer: "can't",
    explanation: "Şu anki bir yeteneksizliği ('henüz okuyup yazamıyor') ifade etmek için 'can't' kullanılır."
  },
  {
    id: 29,
    type: 'multiple-choice',
    sentence: "______ you help me with my Spanish homework this afternoon, please?",
    options: ["May", "Would", "Must", "Should"],
    correctAnswer: "Would",
    explanation: "Karşımızdaki kişiden kibarca yardım isterken 'Would you...?' kalıbı kullanılır."
  },
  {
    id: 30,
    type: 'multiple-choice',
    sentence: "Don't make a plan for Sunday yet; we ______ visit my grandparents in the village.",
    options: ["mustn't", "have to", "might", "can't"],
    correctAnswer: "might",
    explanation: "Henüz kesinleşmemiş bir plan ve ihtimalden söz ederken 'might' ('ziyaret edebiliriz') kullanılır."
  },
  {
    id: 31,
    type: 'multiple-choice',
    sentence: "Situation: Your friend wants to sleep early, but he always checks social media in bed. What is your advice?",
    options: [
      "You mustn't sleep at night.",
      "You shouldn't use your phone before bedtime.",
      "You don't have to close your eyes.",
      "You have to watch videos all night."
    ],
    correctAnswer: "You shouldn't use your phone before bedtime.",
    explanation: "Erken uyumak isteyen birine verilecek en uygun tavsiye 'yatmadan önce telefon kullanmamalısın' anlamına gelen 'shouldn't' cümlesidir."
  },
  {
    id: 32,
    type: 'multiple-choice',
    sentence: "Sign at the Art Gallery: \"Do not touch the paintings!\" This sign means:",
    options: [
      "Visitors don't have to look at the paintings.",
      "Visitors should touch the paintings carefully.",
      "Visitors mustn't touch the paintings.",
      "Visitors have to buy the paintings."
    ],
    correctAnswer: "Visitors mustn't touch the paintings.",
    explanation: "'Do not touch' (Dokunmayın) tabelası kesin bir yasak bildirir; bu da 'mustn't' ile ifade edilir."
  },
  {
    id: 33,
    type: 'multiple-choice',
    sentence: "Tom: \"I don't have enough money to buy a new laptop.\" Lisa: \"You ______ find a part-time job and save some money.\"",
    options: ["should", "mustn't", "don't have to", "shouldn't"],
    correctAnswer: "should",
    explanation: "Para biriktirmek için yarı zamanlı iş bulmasını önerirken tavsiye veren 'should' kullanılır."
  },
  {
    id: 34,
    type: 'multiple-choice',
    sentence: "Doctor: \"You have a high fever and a bad cough. You ______ stay in bed and rest.\"",
    options: ["don't have to", "mustn't", "shouldn't", "must"],
    correctAnswer: "must",
    explanation: "Doktor, yüksek ateş ve öksürük durumunda hastaya yatıp dinlenmesinin güçlü bir zorunluluk olduğunu belirtmek için 'must' kullanır."
  },
  {
    id: 35,
    type: 'multiple-choice',
    sentence: "Alex: \"Do I need to bring my own tent for the summer camp?\" Guide: \"No, we provide tents for everyone. You ______ bring one.\"",
    options: ["mustn't", "don't have to", "must", "have to"],
    correctAnswer: "don't have to",
    explanation: "Herkese çadır sağlandığı için çadır getirme zorunluluğu yoktur. 'Gerek yok / zorunda değilsin' anlamı 'don't have to' ile verilir."
  },
  {
    id: 36,
    type: 'multiple-choice',
    sentence: "Student: \"______ I ask a question about the homework, Mrs. Green?\" Teacher: \"Of course, go ahead.\"",
    options: ["Must", "Would", "May", "Should"],
    correctAnswer: "May",
    explanation: "Öğretmenden soru sormak için kibarca izin isterken 'May I...?' kalıbı kullanılır."
  },
  {
    id: 37,
    type: 'multiple-choice',
    sentence: "Traffic Rule: Drivers ______ drive through a red light; it causes terrible accidents.",
    options: ["mustn't", "don't have to", "should", "can"],
    correctAnswer: "mustn't",
    explanation: "Kırmızı ışıkta geçmek yasak bir trafik kuralıdır. Yasaklama için 'mustn't' kullanılır."
  },
  {
    id: 38,
    type: 'multiple-choice',
    sentence: "Mia: \"I don't know how to swim, and I'm scared of deep water.\" Furkan: \"You ______ go to a swimming course with a good coach.\"",
    options: ["mustn't", "should", "don't have to", "shouldn't"],
    correctAnswer: "should",
    explanation: "Yüzme öğrenmek için kursa gitmek bir tavsiye olduğundan 'should' kullanılır."
  },
  {
    id: 39,
    type: 'multiple-choice',
    sentence: "Why ______ Hasan ______ wear a formal suit every day? Because his boss says it is a company rule.",
    options: ["do / have to", "must / to", "should / to", "does / have to"],
    correctAnswer: "does / have to",
    explanation: "'Hasan' (he) öznesi ile zorunluluk sorusu sorulurken 'does ... have to' yapısı kullanılır."
  },
  {
    id: 40,
    type: 'multiple-choice',
    sentence: "Tourist: \"Excuse me, ______ you tell me the way to the nearest train station?\" Local: \"Sure, go straight ahead and turn left.\"",
    options: ["may", "must", "could", "should"],
    correctAnswer: "could",
    explanation: "Yabancı birinden kibar bir şekilde yol tarifi rica ederken 'could you...?' kullanılır."
  },
  {
    id: 41,
    type: 'multiple-choice',
    sentence: "Which sentence is grammatically CORRECT?",
    options: [
      "She musts finish her homework before dinner.",
      "They don't has to wake up early on Sundays.",
      "Can you to help me with this heavy bag?",
      "You mustn't smoke inside the hospital."
    ],
    correctAnswer: "You mustn't smoke inside the hospital.",
    explanation: "Modal fiiller (must, can) '-s' takısı almaz ve ardından 'to' gelmez; 'don't' ile 'has to' değil 'have to' kullanılır. Bu yüzden sadece D şıkkı doğrudur."
  },
  {
    id: 42,
    type: 'multiple-choice',
    sentence: "Which sentence is grammatically INCORRECT?",
    options: [
      "We have to stop at the red light.",
      "He shoulds drink more water every day.",
      "My sister could ride a bike when she was six.",
      "It might snow in Eskişehir tonight."
    ],
    correctAnswer: "He shoulds drink more water every day.",
    explanation: "Modal fiiller 3. tekil şahısta '-s' takısı almaz; 'shoulds' değil 'should' olmalıdır."
  },
  {
    id: 43,
    type: 'multiple-choice',
    sentence: "Which sentence is grammatically CORRECT?",
    options: [
      "May I borrow your pen for a moment?",
      "Does she has to clean all the rooms today?",
      "I could swam very fast when I was young.",
      "You mustn't to run near the swimming pool."
    ],
    correctAnswer: "May I borrow your pen for a moment?",
    explanation: "Modal fiillerden sonra fiilin yalın hali (V1) gelir ve 'Does' ile 'has to' değil 'have to' kullanılır. Yalnızca A şıkkı dilbilgisi açısından doğrudur."
  },
  {
    id: 44,
    type: 'multiple-choice',
    sentence: "Which sentence is grammatically INCORRECT?",
    options: [
      "Students must be quiet in the library.",
      "I don't have to cook tonight because we are eating out.",
      "We must to arrive at the airport two hours early.",
      "Would you please close the door?"
    ],
    correctAnswer: "We must to arrive at the airport two hours early.",
    explanation: "'must' modal fiilinden sonra doğrudan fiilin yalın hali gelir, araya 'to' konmaz ('must arrive' olmalıdır)."
  },
  {
    id: 45,
    type: 'multiple-choice',
    sentence: "In our English class, students ______ listen carefully when the teacher is explaining a new topic.",
    options: ["mustn't", "should", "don't have to", "shouldn't"],
    correctAnswer: "should",
    explanation: "Öğretmen yeni bir konu anlatırken dikkatle dinlemek doğru ve tavsiye edilen davranış olduğundan 'should' kullanılır."
  }
];
