import type { MultipleChoiceQuestion } from '../../types';

export const pastVsContinuousQuestions: MultipleChoiceQuestion[] = [
  {
    id: 1,
    type: 'multiple-choice',
    sentence: "It ______ when I left home this afternoon.",
    options: ["rained", "was raining", "were raining", "rains"],
    correctAnswer: "was raining",
    explanation: "Evden çıktığım anda arka planda devam eden hava olayını anlatmak için Past Continuous (was raining) kullanılır."
  },
  {
    id: 2,
    type: 'multiple-choice',
    sentence: "Susan tried to explain her problem to the teacher, but she ______.",
    options: ["wasn't listening", "didn't listen", "weren't listening", "isn't listening"],
    correctAnswer: "wasn't listening",
    explanation: "Susan problemini anlatmaya çalışırken öğretmenin o esnada dinlemiyor oluşu süreçtir: 'wasn't listening'."
  },
  {
    id: 3,
    type: 'multiple-choice',
    sentence: "She ______ on the phone when I ______.",
    options: [
      "talked / was arriving",
      "was talking / arrived",
      "was talking / was arriving",
      "talked / arrived"
    ],
    correctAnswer: "was talking / arrived",
    explanation: "Uzun süren eylem (telefonda konuşmak) Past Continuous, onu kesen anlık eylem (varmak) Simple Past olur."
  },
  {
    id: 4,
    type: 'multiple-choice',
    sentence: "We ______ in Barcelona when we ______ Penelope Cruz.",
    options: [
      "lived / were meeting",
      "were living / met",
      "was living / met",
      "lived / meet"
    ],
    correctAnswer: "were living / met",
    explanation: "Barselona'da yaşama süreci devam ederken (were living) anlık tanışma eylemi (met) gerçekleşmiştir."
  },
  {
    id: 5,
    type: 'multiple-choice',
    sentence: "In 1998, I ______ in Manchester.",
    options: ["was living", "lived", "were living", "am living"],
    correctAnswer: "lived",
    explanation: "Geçmişte tamamlanmış belirli bir yıl (In 1998) ve durum belirtildiği için Simple Past (lived) kullanılır."
  },
  {
    id: 6,
    type: 'multiple-choice',
    sentence: "I didn't want to meet John, so when he entered the room I ______.",
    options: ["was leaving", "left", "were leaving", "leave"],
    correctAnswer: "left",
    explanation: "Birbiri ardına gerçekleşen tamamlanmış eylemlerde (odaya girdi ve ben çıktım) Simple Past (left) kullanılır."
  },
  {
    id: 7,
    type: 'multiple-choice',
    sentence: "While my grandmother ______ the flowers, it ______ to rain.",
    options: [
      "watered / was beginning",
      "was watering / began",
      "were watering / began",
      "was watering / begun"
    ],
    correctAnswer: "was watering / began",
    explanation: "'While' sonrası devam eden eylem (was watering), ana cümlede onu kesen olay (began) kullanılır."
  },
  {
    id: 8,
    type: 'multiple-choice',
    sentence: "My sister was playing computer games when I ______ into her bedroom.",
    options: ["was coming", "come", "came", "were coming"],
    correctAnswer: "came",
    explanation: "'When' bağlacından sonra devam eden oyunu kesen anlık giriş eylemi Simple Past (came) olur."
  },
  {
    id: 9,
    type: 'multiple-choice',
    sentence: "He ______ into the house and ______ around.",
    options: [
      "was walking / looked",
      "walked / looked",
      "walked / was looking",
      "was walking / was looking"
    ],
    correctAnswer: "walked / looked",
    explanation: "Peş peşe yapılan iki tamamlanmış hareket (eve yürüdü ve etrafa baktı) Simple Past ile anlatılır."
  },
  {
    id: 10,
    type: 'multiple-choice',
    sentence: "Paul ______ to school when he ______ his teacher.",
    options: [
      "walked / was seeing",
      "was walking / saw",
      "were walking / saw",
      "was walking / seen"
    ],
    correctAnswer: "was walking / saw",
    explanation: "Okula yürüme eylemi devam ederken (was walking) öğretmenini görme anlık eylemi (saw) gerçekleşmiştir."
  },
  {
    id: 11,
    type: 'multiple-choice',
    sentence: "While we ______ our English homework, the computer ______.",
    options: [
      "did / was crashing",
      "were doing / crashed",
      "was doing / crashed",
      "were doing / was crashing"
    ],
    correctAnswer: "were doing / crashed",
    explanation: "Ödev yapma süreci devam ederken (were doing) bilgisayarın çökmesi anlık bir kesintidir (crashed)."
  },
  {
    id: 12,
    type: 'multiple-choice',
    sentence: "We ______ a film when the lights ______.",
    options: [
      "watched / were going out",
      "was watching / went out",
      "were watching / went out",
      "watched / went out"
    ],
    correctAnswer: "were watching / went out",
    explanation: "Film izleme eylemi sürerken (were watching) elektriklerin kesilmesi anlık olaydır (went out)."
  },
  {
    id: 13,
    type: 'multiple-choice',
    sentence: "While I ______ my hair, the phone ______.",
    options: [
      "washed / was ringing",
      "was washing / rang",
      "were washing / rang",
      "was washing / rung"
    ],
    correctAnswer: "was washing / rang",
    explanation: "Saç yıkama süreci (was washing) devam ederken telefonun çalması (rang) Simple Past olur."
  },
  {
    id: 14,
    type: 'multiple-choice',
    sentence: "I ______ where the bus stop was, so I ______ the bus.",
    options: [
      "wasn't seeing / missed",
      "didn't see / missed",
      "didn't see / was missing",
      "not saw / missed"
    ],
    correctAnswer: "didn't see / missed",
    explanation: "Neden-sonuç ilişkisiyle geçmişte tamamlanmış iki olay (görmedim ve kaçırdım) Simple Past ile kurulur."
  },
  {
    id: 15,
    type: 'multiple-choice',
    sentence: "We ______ some songs and then we ______ some sandwiches.",
    options: [
      "were singing / ate",
      "sang / were eating",
      "sang / ate",
      "sing / eat"
    ],
    correctAnswer: "sang / ate",
    explanation: "'and then' (ve sonra) ifadesi kronolojik sıralı tamamlanmış eylemleri gösterir: sang / ate."
  },
  {
    id: 16,
    type: 'multiple-choice',
    sentence: "Last summer, I ______ swimming every weekend.",
    options: ["was going", "went", "were going", "go"],
    correctAnswer: "went",
    explanation: "Geçmişteki düzenli alışkanlıklar ('every weekend' + 'Last summer') Simple Past (went) ile ifade edilir."
  },
  {
    id: 17,
    type: 'multiple-choice',
    sentence: "My mother ______ in Madrid for two years before she moved to London.",
    options: ["was living", "lived", "were living", "lives"],
    correctAnswer: "lived",
    explanation: "Geçmişte başlayıp bitmiş ve süresi tamamlanmış eylemlerde ('for two years') Simple Past (lived) kullanılır."
  },
  {
    id: 18,
    type: 'multiple-choice',
    sentence: "I ______ my finger when I ______ the potatoes.",
    options: [
      "was cutting / peeled",
      "cut / was peeling",
      "cut / peeled",
      "was cutting / was peeling"
    ],
    correctAnswer: "cut / was peeling",
    explanation: "Patates soyma süreci devam ederken (was peeling) parmağını kesme anlık kazası (cut - V2) gerçekleşmiştir."
  },
  {
    id: 19,
    type: 'multiple-choice',
    sentence: "I ______ my wallet while I ______ for my watch.",
    options: [
      "was finding / looked",
      "found / was looking",
      "found / looked",
      "find / was looking"
    ],
    correctAnswer: "found / was looking",
    explanation: "Saati arama süreci devam ederken (was looking) cüzdanı bulma anlık eylemi (found) gerçekleşmiştir."
  },
  {
    id: 20,
    type: 'multiple-choice',
    sentence: "While I ______ the dishes, I ______ a loud noise from the kitchen.",
    options: [
      "washed / was hearing",
      "was washing / heard",
      "washing / heard",
      "was washing / was hearing"
    ],
    correctAnswer: "was washing / heard",
    explanation: "Bulaşık yıkama eylemi sürerken (was washing) aniden yüksek bir ses duyma (heard) Simple Past olur."
  },
  {
    id: 21,
    type: 'multiple-choice',
    sentence: "While Mozart ______ across Europe, he ______ many famous symphonies.",
    options: [
      "traveled / was writing",
      "was traveling / wrote",
      "were traveling / wrote",
      "was traveling / written"
    ],
    correctAnswer: "was traveling / wrote",
    explanation: "Avrupa seyahati süreci (was traveling) boyunca pek çok senfoni yazdı (wrote)."
  },
  {
    id: 22,
    type: 'multiple-choice',
    sentence: "Someone ______ into our house last night while we ______.",
    options: [
      "was breaking / slept",
      "broke / were sleeping",
      "broke / was sleeping",
      "broken / were sleeping"
    ],
    correctAnswer: "broke / were sleeping",
    explanation: "Biz uyurken (were sleeping) hırsızın eve girmesi anlık eylemdir (broke)."
  },
  {
    id: 23,
    type: 'multiple-choice',
    sentence: "A young lady ______ on the phone when I ______ the concert hall.",
    options: [
      "talked / was entering",
      "was talking / entered",
      "were talking / entered",
      "was talking / enter"
    ],
    correctAnswer: "was talking / entered",
    explanation: "Konser salonuna girdiğim anda (entered) kadının telefon görüşmesi devam ediyordu (was talking)."
  },
  {
    id: 24,
    type: 'multiple-choice',
    sentence: "When the phone ______, Cindy ______ a book about Bach.",
    options: [
      "was ringing / read",
      "rang / was reading",
      "ring / was reading",
      "rang / were reading"
    ],
    correctAnswer: "rang / was reading",
    explanation: "'When' sonrası anlık eylem (rang), ana cümlede devam eden okuma eylemi (was reading) kullanılır."
  },
  {
    id: 25,
    type: 'multiple-choice',
    sentence: "Yesterday evening, we ______ dinner in the garden when my brother ______ in with his violin.",
    options: [
      "had / was coming",
      "was having / came",
      "were having / came",
      "were having / was coming"
    ],
    correctAnswer: "were having / came",
    explanation: "Bahçede akşam yemeği yeme eylemi sürerken (were having) erkek kardeşin içeri girmesi (came) olayı kesmiştir."
  }
];
