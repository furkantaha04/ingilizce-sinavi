import type { GrammarQuestion } from '../../types';

export interface PronounPoolItem {
  id: number;
  question: string;
  options: string[];
  answerIndex: number;
  correctAnswer: string;
  explanation: string;
  summary: string;
}

export const pronounsQuestionPool: PronounPoolItem[] = [
  {
    id: 1,
    question: "I saw ______ at the supermarket yesterday, but he didn't see me.",
    options: ["he", "his", "him", "himself"],
    answerIndex: 2,
    correctAnswer: "him",
    explanation: "Fiilden ('saw') sonra geldiği için nesne zamiri (Object Pronoun) kullanılır: him.",
    summary: "Fiil/edat sonrası nesne zamiri: me, you, him, her, it, us, them."
  },
  {
    id: 2,
    question: "That is not your jacket; it is ______.",
    options: ["my", "mine", "me", "myself"],
    answerIndex: 1,
    correctAnswer: "mine",
    explanation: "Boşluktan sonra isim gelmediği için tek başına kullanılan iyelik zamiri 'mine' (benimki) doğrudur.",
    summary: "İsim yoksa iyelik zamiri: mine, yours, his, hers, ours, theirs."
  },
  {
    id: 3,
    question: "Are you coming with ______ to the cinema tonight?",
    options: ["we", "our", "ours", "us"],
    answerIndex: 3,
    correctAnswer: "us",
    explanation: "'with' edatından sonra nesne zamiri gelir: with us (bizimle).",
    summary: "Edatlardan (to, for, with, at, about) sonra nesne zamiri gelir."
  },
  {
    id: 4,
    question: "I cut ______ while I was chopping onions.",
    options: ["me", "my", "mine", "myself"],
    answerIndex: 3,
    correctAnswer: "myself",
    explanation: "İşi yapan (I) ile eylemden etkilenen aynı kişi olduğu için dönüşlü zamir 'myself' kullanılır.",
    summary: "Özne = Nesne olduğunda dönüşlü zamir kullanılır (I → myself)."
  },
  {
    id: 5,
    question: "She always loses ______ keys in the morning.",
    options: ["she", "her", "hers", "herself"],
    answerIndex: 1,
    correctAnswer: "her",
    explanation: "Boşluktan sonra bir isim ('keys') olduğu için iyelik sıfatı 'her' kullanılır.",
    summary: "İsimden önce iyelik sıfatı: my, your, his, her, its, our, their."
  },
  {
    id: 6,
    question: "We invited ______ to our birthday party, and they brought a gift.",
    options: ["they", "their", "them", "themselves"],
    answerIndex: 2,
    correctAnswer: "them",
    explanation: "'invited' fiilinden sonra nesne durumunda oldukları için 'them' (onları) kullanılır.",
    summary: "Fiilden sonra nesne zamiri: them."
  },
  {
    id: 7,
    question: "This car belongs to Ali. It is ______ car.",
    options: ["him", "his", "he", "himself"],
    answerIndex: 1,
    correctAnswer: "his",
    explanation: "Boşluktan sonra 'car' ismi geldiği için iyelik sıfatı 'his' (onun) kullanılır.",
    summary: "İsim varsa 'his', fiil/edat sonrası tek başına ise 'him'."
  },
  {
    id: 8,
    question: "He fixed the broken computer all by ______.",
    options: ["him", "his", "he", "himself"],
    answerIndex: 3,
    correctAnswer: "himself",
    explanation: "'by + reflexive pronoun' kalıbı 'tek başına / kendi kendine' anlamı verir: by himself.",
    summary: "by + dönüşlü zamir = tek başına, yardım almadan."
  },
  {
    id: 9,
    question: "Don't touch that phone! It's ______.",
    options: ["her", "she", "hers", "herself"],
    answerIndex: 2,
    correctAnswer: "hers",
    explanation: "Cümle sonunda isim olmadan 'onunki' demek için 'hers' kullanılır.",
    summary: "İsimsiz iyelik zamirleri '-s' alır (my hariç: mine)."
  },
  {
    id: 10,
    question: "The cat is cleaning ______ on the sofa.",
    options: ["it", "its", "it's", "itself"],
    answerIndex: 3,
    correctAnswer: "itself",
    explanation: "Kedi kendi kendini temizlediği için dönüşlü zamir 'itself' kullanılır.",
    summary: "Hayvan/cansız tekil özne için dönüşlü zamir: itself."
  },
  {
    id: 11,
    question: "Please listen to ______ carefully. I have important news.",
    options: ["I", "my", "me", "mine"],
    answerIndex: 2,
    correctAnswer: "me",
    explanation: "'listen to' edatlı fiilinden sonra nesne zamiri 'me' gelir.",
    summary: "Edatlardan (to) sonra nesne zamiri: me."
  },
  {
    id: 12,
    question: "The dog wagged ______ tail happily.",
    options: ["it's", "its", "itself", "it"],
    answerIndex: 1,
    correctAnswer: "its",
    explanation: "Boşluktan sonra 'tail' (kuyruk) ismi olduğu için iyelik sıfatı 'its' kullanılır; 'it's' ise 'it is' demektir.",
    summary: "its = onun (iyelik), it's = it is / it has."
  },
  {
    id: 13,
    question: "______ is very cold outside today, so wear your coat.",
    options: ["Its", "It's", "It", "Itself"],
    answerIndex: 1,
    correctAnswer: "It's",
    explanation: "Cümlede 'It is very cold' anlamı gerektiği için kısaltma olan 'It's' doğrudur.",
    summary: "its = iyelik, it's = it is."
  },
  {
    id: 14,
    question: "We painted the living room ______ last weekend.",
    options: ["us", "our", "ours", "ourselves"],
    answerIndex: 3,
    correctAnswer: "ourselves",
    explanation: "'We' öznesi işi kendi kendine yaptığı için 'ourselves' kullanılır.",
    summary: "Çoğul dönüşlü zamirler '-selves' ile biter (we → ourselves)."
  },
  {
    id: 15,
    question: "My parents live in Ankara. I visit ______ every summer.",
    options: ["they", "them", "their", "theirs"],
    answerIndex: 1,
    correctAnswer: "them",
    explanation: "'visit' fiilinin nesnesi olarak çoğul nesne zamiri 'them' kullanılır.",
    summary: "Fiilden sonra nesne zamiri: them."
  },
  {
    id: 16,
    question: "Whose bags are these? — They are ______.",
    options: ["our", "us", "ours", "ourselves"],
    answerIndex: 2,
    correctAnswer: "ours",
    explanation: "Boşluktan sonra isim gelmediği için 'bizimki / bizimkiler' anlamında 'ours' kullanılır.",
    summary: "İsimsiz iyelik zamiri: ours."
  },
  {
    id: 17,
    question: "Look at ______! She is wearing a beautiful dress.",
    options: ["she", "her", "hers", "herself"],
    answerIndex: 1,
    correctAnswer: "her",
    explanation: "'Look at' ifadesindeki 'at' edatından sonra nesne zamiri 'her' gelir.",
    summary: "Edatlardan (at) sonra nesne zamiri: her."
  },
  {
    id: 18,
    question: "Tom, please make ______ a cup of tea.",
    options: ["you", "your", "yourself", "yourselves"],
    answerIndex: 2,
    correctAnswer: "yourself",
    explanation: "Hitap edilen kişi tekil ('Tom') olduğu için 'yourself' kullanılır.",
    summary: "Tek kişiye 'yourself', birden fazla kişiye 'yourselves'."
  },
  {
    id: 19,
    question: "Kids, behave ______ at the party!",
    options: ["yourself", "yourselves", "you", "yours"],
    answerIndex: 1,
    correctAnswer: "yourselves",
    explanation: "'Kids' (çocuklar) çoğul olduğu için dönüşlü zamir 'yourselves' olur.",
    summary: "Tek kişiye 'yourself', birden fazla kişiye 'yourselves'."
  },
  {
    id: 20,
    question: "This is ______ house. We bought it two years ago.",
    options: ["us", "our", "ours", "ourselves"],
    answerIndex: 1,
    correctAnswer: "our",
    explanation: "'house' isminden önce iyelik sıfatı 'our' (bizim) gelir.",
    summary: "İsimden önce iyelik sıfatı: our."
  },
  {
    id: 21,
    question: "Can you help ______ with this heavy box? I can't lift it alone.",
    options: ["I", "my", "me", "myself"],
    answerIndex: 2,
    correctAnswer: "me",
    explanation: "'help' fiilinden sonra nesne zamiri 'me' kullanılır.",
    summary: "Fiilden sonra nesne zamiri: me."
  },
  {
    id: 22,
    question: "They bought a new house, so that garden is ______ now.",
    options: ["their", "them", "they", "theirs"],
    answerIndex: 3,
    correctAnswer: "theirs",
    explanation: "Boşluktan sonra isim olmadığı için 'onlarınki' anlamında 'theirs' kullanılır.",
    summary: "İsimsiz iyelik zamiri: theirs."
  },
  {
    id: 23,
    question: "______ is my best friend. I trust him completely.",
    options: ["Him", "His", "He", "Himself"],
    answerIndex: 2,
    correctAnswer: "He",
    explanation: "Cümle başında fiilden ('is') önce işi yapan özne zamiri 'He' kullanılır.",
    summary: "Fiilden önce özne zamiri: I, you, he, she, it, we, they."
  },
  {
    id: 24,
    question: "I bought these flowers for ______.",
    options: ["she", "her", "hers", "herself"],
    answerIndex: 1,
    correctAnswer: "her",
    explanation: "'for' edatından sonra nesne zamiri 'her' kullanılır.",
    summary: "Edatlardan (for) sonra nesne zamiri: her."
  },
  {
    id: 25,
    question: "The children enjoyed ______ at the amusement park.",
    options: ["them", "their", "theirs", "themselves"],
    answerIndex: 3,
    correctAnswer: "themselves",
    explanation: "'enjoy oneself' (eğlenmek, iyi vakit geçirmek) kalıbıdır; özne çoğul ('The children') olduğu için 'themselves' kullanılır.",
    summary: "enjoy oneself = iyi vakit geçirmek (they → themselves)."
  },
  {
    id: 26,
    question: "Is this pen ______ or mine?",
    options: ["your", "yours", "you", "yourself"],
    answerIndex: 1,
    correctAnswer: "yours",
    explanation: "'or mine' paralel yapısında isim olmadığı için 'seninki' anlamında 'yours' kullanılır.",
    summary: "İsimsiz iyelik zamiri: yours."
  },
  {
    id: 27,
    question: "Wait for ______! I am coming right now.",
    options: ["I", "my", "me", "mine"],
    answerIndex: 2,
    correctAnswer: "me",
    explanation: "'Wait for' ifadesindeki 'for' edatından sonra nesne zamiri 'me' gelir.",
    summary: "Edatlardan (for) sonra nesne zamiri: me."
  },
  {
    id: 28,
    question: "He didn't buy ______ ticket yet.",
    options: ["him", "his", "he", "himself"],
    answerIndex: 1,
    correctAnswer: "his",
    explanation: "'ticket' ismi önünde iyelik sıfatı 'his' (onun) kullanılır.",
    summary: "İsimden önce iyelik sıfatı: his."
  },
  {
    id: 29,
    question: "She looked at ______ in the mirror before leaving.",
    options: ["her", "hers", "she", "herself"],
    answerIndex: 3,
    correctAnswer: "herself",
    explanation: "Bakan kişi ('She') ile aynada görünen kişi aynı olduğu için 'herself' kullanılır.",
    summary: "Özne = Nesne olduğunda dönüşlü zamir kullanılır (She → herself)."
  },
  {
    id: 30,
    question: "Don't tell ______ about the surprise party! It's a secret.",
    options: ["he", "his", "him", "himself"],
    answerIndex: 2,
    correctAnswer: "him",
    explanation: "'tell' fiilinden sonra nesne zamiri 'him' (ona) kullanılır.",
    summary: "Fiilden sonra nesne zamiri: him."
  },
  {
    id: 31,
    question: "My friends forgot ______ umbrellas at my house.",
    options: ["them", "they", "theirs", "their"],
    answerIndex: 3,
    correctAnswer: "their",
    explanation: "Boşluktan sonra 'umbrellas' ismi olduğu için iyelik sıfatı 'their' kullanılır.",
    summary: "İsimden önce iyelik sıfatı: their."
  },
  {
    id: 32,
    question: "The teacher asked ______ to be quiet during the exam.",
    options: ["we", "our", "ours", "us"],
    answerIndex: 3,
    correctAnswer: "us",
    explanation: "'asked' fiilinden sonra nesne zamiri 'us' (bize / bizden) gelir.",
    summary: "Fiilden sonra nesne zamiri: us."
  },
  {
    id: 33,
    question: "This is not my bicycle. ______ is blue.",
    options: ["My", "Me", "Mine", "Myself"],
    answerIndex: 2,
    correctAnswer: "Mine",
    explanation: "Tekrar 'my bicycle' dememek için özne yerinde 'Mine' (Benimki) kullanılır.",
    summary: "İsimsiz iyelik zamiri: mine."
  },
  {
    id: 34,
    question: "______ love playing football in the park every Sunday.",
    options: ["Them", "Their", "Theirs", "They"],
    answerIndex: 3,
    correctAnswer: "They",
    explanation: "Fiilden ('love') önce işi yapan özne zamiri 'They' kullanılır.",
    summary: "Fiilden önce özne zamiri: They."
  },
  {
    id: 35,
    question: "You shouldn't blame ______ for this mistake. It wasn't your fault.",
    options: ["you", "your", "yourself", "yours"],
    answerIndex: 2,
    correctAnswer: "yourself",
    explanation: "Cümledeki özne ('You') ile suçlanan kişi aynı olduğu için 'yourself' kullanılır.",
    summary: "Özne = Nesne olduğunda dönüşlü zamir kullanılır (You → yourself)."
  },
  {
    id: 36,
    question: "I really like ______ new haircut! It suits you.",
    options: ["you", "yours", "your", "yourself"],
    answerIndex: 2,
    correctAnswer: "your",
    explanation: "'new haircut' isim tamlamasından önce iyelik sıfatı 'your' kullanılır.",
    summary: "İsimden önce iyelik sıfatı: your."
  },
  {
    id: 37,
    question: "He gave ______ a nice birthday present.",
    options: ["I", "my", "me", "mine"],
    answerIndex: 2,
    correctAnswer: "me",
    explanation: "'gave' fiilinden sonra nesne zamiri 'me' (bana) kullanılır.",
    summary: "Fiilden sonra nesne zamiri: me."
  },
  {
    id: 38,
    question: "Our neighbor introduced ______ to everyone at the meeting.",
    options: ["him", "his", "himself", "he"],
    answerIndex: 2,
    correctAnswer: "himself",
    explanation: "Komşumuz kendini tanıttığı için ('introduced himself') dönüşlü zamir kullanılır.",
    summary: "introduce oneself = kendini tanıtmak."
  },
  {
    id: 39,
    question: "Sarah doesn't like coffee, so don't make any for ______.",
    options: ["she", "her", "hers", "herself"],
    answerIndex: 1,
    correctAnswer: "her",
    explanation: "'for' edatından sonra nesne zamiri 'her' (onun için) kullanılır.",
    summary: "Edatlardan (for) sonra nesne zamiri: her."
  },
  {
    id: 40,
    question: "That book on the table is not yours; it's ______.",
    options: ["he", "him", "his", "himself"],
    answerIndex: 2,
    correctAnswer: "his",
    explanation: "Boşluktan sonra isim yoktur; 'onunki' anlamında iyelik zamiri 'his' kullanılır.",
    summary: "'his' hem iyelik sıfatı (his book) hem iyelik zamiridir (it is his)."
  },
  {
    id: 41,
    question: "We need to talk to ______ about the project deadline.",
    options: ["they", "them", "their", "theirs"],
    answerIndex: 1,
    correctAnswer: "them",
    explanation: "'talk to' edatından sonra nesne zamiri 'them' (onlarla) gelir.",
    summary: "Edatlardan (to) sonra nesne zamiri: them."
  },
  {
    id: 42,
    question: "I can't find my phone. Can I borrow ______?",
    options: ["your", "you", "yours", "yourself"],
    answerIndex: 2,
    correctAnswer: "yours",
    explanation: "'your phone' yerine tek başına 'seninkini' demek için 'yours' kullanılır.",
    summary: "İsimsiz iyelik zamiri: yours."
  },
  {
    id: 43,
    question: "The movie was boring, so we didn't like ______.",
    options: ["its", "it", "it's", "itself"],
    answerIndex: 1,
    correctAnswer: "it",
    explanation: "Tekil cansız nesneyi ('The movie') fiilden ('like') sonra temsil eden nesne zamiri 'it'tir.",
    summary: "Fiilden sonra cansız tekil nesne zamiri: it."
  },
  {
    id: 44,
    question: "Did you and Ali build this website by ______?",
    options: ["yourself", "yourselves", "yours", "you"],
    answerIndex: 1,
    correctAnswer: "yourselves",
    explanation: "'you and Ali' (ikiniz = çoğul) olduğu için dönüşlü zamir 'yourselves' olur.",
    summary: "Birden fazla kişiye hitap ederken dönüşlü zamir: yourselves."
  },
  {
    id: 45,
    question: "I like ______ new song, and I also like ______ as a singer.",
    options: ["his / him", "him / his", "his / his", "he / him"],
    answerIndex: 0,
    correctAnswer: "his / him",
    explanation: "İlk boşluktan sonra isim ('new song') olduğu için 'his'; ikinci boşlukta fiilden ('like') sonra tek başına geldiği için 'him' kullanılır.",
    summary: "İsim varsa 'his' (his song), fiil sonrası tek başına ise 'him' (like him)."
  }
];

export const pronounsQuestions: GrammarQuestion[] = pronounsQuestionPool.map((item) => ({
  id: item.id,
  type: 'multiple-choice',
  sentence: item.question,
  options: item.options,
  correctAnswer: item.correctAnswer,
  explanation: item.explanation,
  summary: item.summary,
}));
