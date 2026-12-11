import type { MultipleChoiceQuestion } from '../../types';

export const pastContinuousQuestions: MultipleChoiceQuestion[] = [
  {
    id: 1,
    type: 'multiple-choice',
    sentence: "Mozart ______ the piano at 7 pm yesterday evening.",
    options: ["were playing", "was playing", "played", "is playing"],
    correctAnswer: "was playing",
    explanation: "Tekil özne (Mozart / He) ve geçmişte belirli bir saat (at 7 pm) olduğu için 'was playing' kullanılır."
  },
  {
    id: 2,
    type: 'multiple-choice',
    sentence: "They ______ sleeping during the Beethoven concert; they were listening carefully.",
    options: ["wasn't", "didn't", "weren't", "aren't"],
    correctAnswer: "weren't",
    explanation: "Çoğul özne (They) ile olumsuz Past Continuous cümlesinde 'weren't + V-ing' kullanılır."
  },
  {
    id: 3,
    type: 'multiple-choice',
    sentence: "______ you listening to Symphony No. 9 when I called you?",
    options: ["Was", "Did", "Are", "Were"],
    correctAnswer: "Were",
    explanation: "'You' öznesi ile Past Continuous soru cümleleri 'Were' ile başlar."
  },
  {
    id: 4,
    type: 'multiple-choice',
    sentence: "Choose the correct '-ing' spelling for the verb 'write': Beethoven was ______ a new symphony.",
    options: ["writeing", "writing", "writting", "wrote"],
    correctAnswer: "writing",
    explanation: "Sonu '-e' ile biten fiillere '-ing' eklenirken sondaki '-e' harfi düşer: write → writing."
  },
  {
    id: 5,
    type: 'multiple-choice',
    sentence: "He dropped his music sheet while he was ______ for the bus.",
    options: ["runing", "ran", "running", "runs"],
    correctAnswer: "running",
    explanation: "Tek heceli ve 'sessiz + sesli + sessiz' harfle biten fiillerde son ünsüz çift yazılır: run → running."
  },
  {
    id: 6,
    type: 'multiple-choice',
    sentence: "While I was playing the violin, my sister ______.",
    options: ["was singing", "is singing", "were singing", "sings"],
    correctAnswer: "was singing",
    explanation: "Geçmişte aynı anda devam eden iki paralel eylemde her iki taraf da Past Continuous olur (my sister → was singing)."
  },
  {
    id: 7,
    type: 'multiple-choice',
    sentence: "What ______ your children doing yesterday afternoon?",
    options: ["was", "were", "did", "are"],
    correctAnswer: "were",
    explanation: "'Your children' (çocukların) çoğul bir özne olduğu için yardımcı fiil 'were' olur."
  },
  {
    id: 8,
    type: 'multiple-choice',
    sentence: "Inspector Leo asked: 'What ______ you doing when the lights went out?'",
    options: ["was", "did", "were", "have"],
    correctAnswer: "were",
    explanation: "'You' öznesi ile geçmişte devam eden eylemi sorarken 'were' kullanılır."
  },
  {
    id: 9,
    type: 'multiple-choice',
    sentence: "At 8:00 pm last night, the violinists ______ their instruments backstage.",
    options: ["was tuning", "were tuning", "tuned", "are tuning"],
    correctAnswer: "were tuning",
    explanation: "'The violinists' çoğul özne olduğu için 'were tuning' doğru seçenektir."
  },
  {
    id: 10,
    type: 'multiple-choice',
    sentence: "The conductor, Mr. Weber, ______ tea in his room at that moment.",
    options: ["were drinking", "drank", "was drinking", "is drinking"],
    correctAnswer: "was drinking",
    explanation: "Mr. Weber tekil özne (He) olduğu için 'was drinking' kullanılır."
  },
  {
    id: 11,
    type: 'multiple-choice',
    sentence: "Brad and Amy ______ chairs for the orchestra yesterday morning.",
    options: ["was carrying", "were carrying", "carried", "carrying"],
    correctAnswer: "were carrying",
    explanation: "Brad and Amy (They) çoğul özne olduğu için 'were carrying' kullanılır."
  },
  {
    id: 12,
    type: 'multiple-choice',
    sentence: "Why ______ the security guard sleeping near the door?",
    options: ["were", "did", "was", "is"],
    correctAnswer: "was",
    explanation: "'The security guard' tekil özne olduğu için soru cümlesinde 'was' kullanılır."
  },
  {
    id: 13,
    type: 'multiple-choice',
    sentence: "I ______ sleeping, sir! I was just listening to the music with my eyes closed.",
    options: ["weren't", "didn't", "wasn't", "not"],
    correctAnswer: "wasn't",
    explanation: "'I' öznesi ile Past Continuous olumsuz yapıda 'wasn't' kullanılır."
  },
  {
    id: 14,
    type: 'multiple-choice',
    sentence: "He was always ______ about the noisy orchestra!",
    options: ["complain", "complained", "complaining", "complains"],
    correctAnswer: "complaining",
    explanation: "'Always' ile geçmişteki şikâyet ve rahatsızlıkları anlatırken 'was/were + always + V-ing' kullanılır."
  },
  {
    id: 15,
    type: 'multiple-choice',
    sentence: "They were always ______ the maestro during the rehearsal!",
    options: ["interrupting", "interrupt", "interrupted", "interrupts"],
    correctAnswer: "interrupting",
    explanation: "Geçmişte tekrar eden rahatsız edici durumlarda 'were always + V-ing' yapısı kullanılır."
  },
  {
    id: 16,
    type: 'multiple-choice',
    sentence: "Which connector is usually followed by Past Continuous (ongoing action)?",
    options: ["When", "While", "After", "Before"],
    correctAnswer: "While",
    explanation: "'While' (-iken) bağlacından sonra genellikle süreç bildiren Past Continuous (was/were + V-ing) gelir."
  },
  {
    id: 17,
    type: 'multiple-choice',
    sentence: "______ we were watching TV, they were studying for their music exam.",
    options: ["When", "While", "What", "Where"],
    correctAnswer: "While",
    explanation: "Aynı anda devam eden iki uzun eylemi bağlarken cümle başında 'While' kullanılır."
  },
  {
    id: 18,
    type: 'multiple-choice',
    sentence: "Choose the correctly punctuated sentence:",
    options: [
      "While I was studying at high school I took music lessons.",
      "While I was studying at high school, I took music lessons.",
      "I took music lessons, while I was studying at high school.",
      "While, I was studying at high school I took music lessons."
    ],
    correctAnswer: "While I was studying at high school, I took music lessons.",
    explanation: "Cümle 'When' veya 'While' ile başlıyorsa yan cümlenin bitimine mutlaka virgül (,) konur."
  },
  {
    id: 19,
    type: 'multiple-choice',
    sentence: "Choose the correctly punctuated sentence:",
    options: [
      "I was walking in Vienna, when it started to rain.",
      "When I called Laura she was practicing violin.",
      "I took music lessons while I was studying at high school.",
      "While we were watching TV they were studying."
    ],
    correctAnswer: "I took music lessons while I was studying at high school.",
    explanation: "'When' veya 'While' bağlacı cümlenin ortasındaysa araya virgül konmaz."
  },
  {
    id: 20,
    type: 'multiple-choice',
    sentence: "Mozart was a child prodigy. By the age of five, he was already ______ music.",
    options: ["compose", "composing", "composed", "composes"],
    correctAnswer: "composing",
    explanation: "'was already' yapısından sonra fiile '-ing' getirilir (compose → composing)."
  },
  {
    id: 21,
    type: 'multiple-choice',
    sentence: "We ______ to you at all this morning because the music was too loud.",
    options: ["wasn't listening", "didn't listening", "weren't listening", "not listening"],
    correctAnswer: "weren't listening",
    explanation: "'We' öznesi ile olumsuz Past Continuous 'weren't listening' şeklinde kurulur."
  },
  {
    id: 22,
    type: 'multiple-choice',
    sentence: "My three uncles ______ in the lake during the whole afternoon.",
    options: ["was fishing", "were fishing", "fished", "are fishing"],
    correctAnswer: "were fishing",
    explanation: "'My three uncles' (They) çoğul özne olduğu ve tüm öğleden sonra süren bir eylem anlatıldığı için 'were fishing' kullanılır."
  },
  {
    id: 23,
    type: 'multiple-choice',
    sentence: "I was playing the piano ______ my brother was dancing around the room.",
    options: ["when", "while", "during", "for"],
    correctAnswer: "while",
    explanation: "İki paralel devam eden eylemi birbirine bağlamak için 'while' kullanılır."
  },
  {
    id: 24,
    type: 'multiple-choice',
    sentence: "Yesterday at 10:00, Beethoven ______ music in his study.",
    options: ["were composing", "composed", "was composing", "is composing"],
    correctAnswer: "was composing",
    explanation: "Geçmişte belirli bir saatte (Yesterday at 10:00) devam eden eylem için 'was composing' kullanılır."
  },
  {
    id: 25,
    type: 'multiple-choice',
    sentence: "What was the pianist doing at 8:00 pm? — He ______ 'Ode to Joy' on the stage.",
    options: ["was practicing", "were practicing", "practiced", "practices"],
    correctAnswer: "was practicing",
    explanation: "Soruda 'was ... doing' ile sorulduğu için cevap da 'was practicing' olmalıdır."
  },
  {
    id: 26,
    type: 'multiple-choice',
    sentence: "Choose the correct '-ing' spelling for 'swim': They were ______ in the pool.",
    options: ["swiming", "swimming", "swam", "swims"],
    correctAnswer: "swimming",
    explanation: "'swim' fiili sessiz + sesli + sessiz harf kuralına uyduğu için son harf çift yazılır: swimming."
  },
  {
    id: 27,
    type: 'multiple-choice',
    sentence: "Choose the correct '-ing' spelling for 'dance': Everyone was ______ at the party.",
    options: ["danceing", "dancying", "dancing", "danced"],
    correctAnswer: "dancing",
    explanation: "Sonu '-e' ile biten 'dance' fiilinde '-e' düşer ve '-ing' eklenir: dancing."
  },
  {
    id: 28,
    type: 'multiple-choice',
    sentence: "While everyone ______ in the dark, someone stole the music sheet.",
    options: ["was screaming", "were screaming", "screamed", "is screaming"],
    correctAnswer: "was screaming",
    explanation: "'Everyone' belgisiz zamiri İngilizcede tekil fiil alır, bu yüzden 'was screaming' kullanılır."
  },
  {
    id: 29,
    type: 'multiple-choice',
    sentence: "Who ______ making that strange noise in the corridor?",
    options: ["were", "was", "did", "are"],
    correctAnswer: "was",
    explanation: "Özneyi soran 'Who' sorularında fiil tekil kabul edilir: 'Who was making...'"
  },
  {
    id: 30,
    type: 'multiple-choice',
    sentence: "A: Were you studying English at 9 pm? B: No, I ______.",
    options: ["weren't", "didn't", "wasn't", "am not"],
    correctAnswer: "wasn't",
    explanation: "'Were you...?' sorusuna 'I' öznesiyle kısa olumsuz cevap 'No, I wasn't.' şeklinde verilir."
  },
  {
    id: 31,
    type: 'multiple-choice',
    sentence: "A: Was Clara cleaning her violin? B: Yes, she ______.",
    options: ["were", "was", "did", "is"],
    correctAnswer: "was",
    explanation: "'Was Clara...?' sorusuna kısa olumlu cevap 'Yes, she was.' olarak verilir."
  },
  {
    id: 32,
    type: 'multiple-choice',
    sentence: "It ______ heavily when we left the opera house.",
    options: ["were snowing", "was snowing", "snowed", "is snowing"],
    correctAnswer: "was snowing",
    explanation: "'It' tekil özne olduğu için arka plandaki hava durumunu anlatırken 'was snowing' kullanılır."
  },
  {
    id: 33,
    type: 'multiple-choice',
    sentence: "Some people were shopping, some were reading, and others ______ on the benches.",
    options: ["was sleeping", "slept", "were sleeping", "are sleeping"],
    correctAnswer: "were sleeping",
    explanation: "'Others' (diğerleri) çoğul olduğu için paralel yapıda 'were sleeping' kullanılır."
  },
  {
    id: 34,
    type: 'multiple-choice',
    sentence: "At this time last week, we ______ in Vienna.",
    options: ["was traveling", "were traveling", "traveled", "are traveling"],
    correctAnswer: "were traveling",
    explanation: "'At this time last week' (geçen hafta bu saatlerde) Past Continuous zaman zarfıdır ve 'we' ile 'were traveling' alır."
  },
  {
    id: 35,
    type: 'multiple-choice',
    sentence: "Why ______ you crying during the movie last night?",
    options: ["was", "did", "were", "are"],
    correctAnswer: "were",
    explanation: "'You' öznesi ile geçmişte devam eden eylem sorulurken 'were' kullanılır."
  },
  {
    id: 36,
    type: 'multiple-choice',
    sentence: "My friend ______ the notes while I was tuning my guitar.",
    options: ["were reading", "was reading", "read", "reads"],
    correctAnswer: "was reading",
    explanation: "'My friend' tekil özne olduğu için paralel eylemde 'was reading' kullanılır."
  },
  {
    id: 37,
    type: 'multiple-choice',
    sentence: "The choir ______ in the garden because it was cold.",
    options: ["wasn't practicing", "weren't practicing", "didn't practicing", "not practicing"],
    correctAnswer: "wasn't practicing",
    explanation: "'The choir' (koro) tekil topluluk ismi olarak kullanıldığında 'wasn't practicing' alır."
  },
  {
    id: 38,
    type: 'multiple-choice',
    sentence: "He was always ______ his keys when he was a student.",
    options: ["lose", "lost", "losing", "loses"],
    correctAnswer: "losing",
    explanation: "'lose' fiiline '-ing' eklenirken sondaki '-e' düşer: losing."
  },
  {
    id: 39,
    type: 'multiple-choice',
    sentence: "What ______ your mother cooking when you arrived home?",
    options: ["were", "was", "did", "is"],
    correctAnswer: "was",
    explanation: "'Your mother' (She) tekil özne olduğu için 'was' kullanılır."
  },
  {
    id: 40,
    type: 'multiple-choice',
    sentence: "The students ______ taking notes while the teacher was explaining the grammar.",
    options: ["was", "did", "were", "are"],
    correctAnswer: "were",
    explanation: "'The students' çoğul özne olduğu için 'were taking' kullanılır."
  },
  {
    id: 41,
    type: 'multiple-choice',
    sentence: "I ______ checking the microphones while Brad was carrying the chairs.",
    options: ["were", "am", "was", "did"],
    correctAnswer: "was",
    explanation: "'I' öznesi ile 'was checking' kullanılır."
  },
  {
    id: 42,
    type: 'multiple-choice',
    sentence: "Which sentence expresses 'two parallel actions' in the past?",
    options: [
      "I was walking in the park when I saw him.",
      "While my mother was cooking, the children were playing.",
      "Mozart was composing an opera at 11 pm.",
      "She was always complaining about the noise."
    ],
    correctAnswer: "While my mother was cooking, the children were playing.",
    explanation: "Her iki tarafı da Past Continuous olan cümle geçmişte aynı anda süren iki paralel eylemi gösterir."
  },
  {
    id: 43,
    type: 'multiple-choice',
    sentence: "Which sentence expresses 'a complaint about a repeated past action'?",
    options: [
      "He was always forgetting his homework!",
      "They were watching TV at 8 pm.",
      "When the phone rang, I was sleeping.",
      "While she was reading, he was writing."
    ],
    correctAnswer: "He was always forgetting his homework!",
    explanation: "'was/were + always + V-ing' yapısı geçmişteki tekrar eden şikâyetleri bildirir."
  },
  {
    id: 44,
    type: 'multiple-choice',
    sentence: "______ you and your friends having dinner at 7:30 yesterday?",
    options: ["Was", "Did", "Were", "Are"],
    correctAnswer: "Were",
    explanation: "'You and your friends' çoğul özne olduğu için soru 'Were' ile başlar."
  },
  {
    id: 45,
    type: 'multiple-choice',
    sentence: "Cindy ______ a book about Bach when the phone rang.",
    options: ["were reading", "is reading", "was reading", "reads"],
    correctAnswer: "was reading",
    explanation: "Telefon çaldığında Cindy'nin okumakta olduğu uzun eylem 'was reading' ile ifade edilir."
  }
];
