// Tambah atau ubah pertanyaan di sini. Satu baris teks = satu kartu.
const L = s => s.trim().split("\n").map(x => x.trim());
const DATA = {
tod: {
  truth: L(`What's your favorite memory of us together?
  What was the first thing you noticed about your partner?
  What song reminds you of our relationship?
  What's the sweetest thing your partner has ever done for you?
  If you could relive one day with your partner, which would it be?
  What's your favorite thing about waking up next to your partner?
  What's one thing your partner does that always makes you smile?
  When did you first realize you were falling for your partner?
  What's a small gesture from your partner that means the world to you?
  What's your favorite inside joke between us?
  What would your dream vacation with your partner look like?
  What's the most romantic thing you've ever imagined doing together?
  What quality of your partner do you admire most?
  What's one thing you want us to experience together someday?
  If you wrote a love letter to your partner right now, what would the first line be?
  What's the best compliment your partner has ever given you?
  What's your favorite way to spend a lazy Sunday together?
  What's one habit of your partner that you find adorable?
  What's a movie or show that reminds you of us?
  If our love story were a book, what would the title be?
  What's the most thoughtful gift your partner has given you?
  What do you love most about how your partner shows affection?
  What's something new you've learned about yourself since being with your partner?
  What moment made you feel the most loved by your partner?
  What's one thing about your partner that you never want to change?
  What's your favorite pet name for your partner, and why?
  What's the best surprise your partner has ever planned for you?
  What do you think makes our relationship special?
  What is the smallest thing I do that you would miss most?
  When did you first know you wanted this to be serious?
  What is something I said once that you still think about?
  Which version of me do you like best, and be specific?
  What is a moment from this year you would keep forever?
  What did you assume about me when we first met that turned out wrong?
  What do you tell people about me when I am not there?
  What is something you are proud of me for that I brushed off?
  Which of my habits took you longest to get used to?
  What do you do differently now because of me?
  What is a day we had together that you replay?
  When was the last time I surprised you?
  What is something about our life you would not change for anything?
  Which of my friends do you actually like the most?
  What is the kindest thing I have done that I probably do not remember?
  What do I do when I am nervous that you have noticed and never mentioned?
  What is something you were scared to tell me and then did?
  Which of our arguments do you think we handled best?
  What is a small tradition of ours you hope we never drop?
  What do you hope people notice about us?
  What is the last thing I did that made you laugh out loud?
  Which of my stories have you heard too many times and still like?
  What is something you want us to be better at?
  What did I look like the last time you thought you love me?
  What is your favourite thing about how we spend a Sunday?
  Which of my flaws do you find weirdly endearing?
  What is something you wanted to say to me this week and did not?
  What is the best decision we have made together?
  Which room in a home together would you care most about?
  What is something I taught you without meaning to?
  What do you think I am underestimating about myself?
  What is the last photo of us you looked at?
  Which meal do you associate with us?
  What is a thing I do that instantly calms you down?
  What did you think of me the very first time you saw me?
  What do you want more of from me?
  What is something you have forgiven me for that I never apologised for?
  What is the nicest thing anyone has said about us?
  Which of my ambitions do you believe in most?
  What is a song that has become ours without us deciding?
  When did you last feel completely at ease with me?
  What is something about me that has changed since we met?
  What do you hope we are doing in five years on a normal Tuesday?
  What is a place we have been that you would go back to tomorrow?
  Which of my reactions do you find funniest?
  What is something small I could do this week that would matter?
  What is a compliment you have wanted to give me and felt shy about?
  What do you think we are best at as a pair?
  What is the last thing you were grateful for about me?
  What would you want me to remember about tonight?`),
  dare: L(`Give your partner a 30-second forehead kiss.
  Write a short love note to your partner on your phone and read it aloud.
  Hold your partner's hand and tell them three things you love about them.
  Slow dance with your partner for one full minute, no music needed.
  Look into your partner's eyes for 60 seconds without looking away or laughing.
  Give your partner the longest, warmest hug you can.
  Sing a few lines of a love song to your partner.
  Tell your partner your favorite memory together in the most dramatic way possible.
  Kiss your partner's hand like a prince or princess.
  Recreate the moment you first met your partner as a little skit.
  Give your partner a genuine compliment about their personality.
  Feed your partner a snack or a bite of food in the sweetest way possible.
  Write 'I love you' on your partner's palm with your finger.
  Let your partner rest their head on your lap while you play with their hair for a minute.
  Take a cute selfie with your partner right now.
  Tell your partner what you'd say if you were proposing to them right now.
  List five things about your partner you're grateful for.
  Give your partner a piggyback ride across the room.
  Do your best impression of your partner when they're happy.
  Make up a short poem about your partner on the spot.
  Plan a surprise mini-date for your partner that you'll do this week and describe it.
  Draw a heart on your partner's arm with your finger.
  Record a short voice memo telling your partner how much they mean to you.
  Describe your partner using only words that start with the letters of their name.
  Pick your partner up and spin them around (or try your best).
  Tell your partner your favorite thing about their smile.
  Look at me for thirty seconds without talking or looking away.
  Tell me three things you like about me, and mean them.
  Hold my hand and say what you are actually thinking.
  Give me your honest opinion of what I am wearing.
  Describe our first date out loud, in as much detail as you remember.
  Sit closer than is comfortable and stay there for a minute.
  Tell me the story of us as though you were introducing me to a stranger.
  Show me the last photo you took and explain it.
  Give me a two-minute shoulder rub without being asked twice.
  Say one thing you appreciate about me every day this week, starting now.
  Put on the song you would have played at our wedding and dance to it.
  Write down one thing you love about me and hide it where I will find it.
  Tell me about your day as though it were the most interesting thing on earth.
  Let me choose what we watch tonight, no negotiating.
  Show me your camera roll from the last month and narrate it.
  Make me a drink exactly how you think I like it.
  Say something you have never said to me before.
  Look me in the eye and tell me one thing you are worried about.
  Give me a genuine, unhurried hug and count to twenty.
  Tell me the nicest thing anyone has ever said about us.
  Draw me from memory in two minutes and show me the result.
  Read me the last thing you saved on your phone.
  Tell me about the moment you decided you trusted me.
  Plan our next free day out loud, right now, in detail.
  Say what you think I need to hear tonight.
  Give me a compliment about my mind rather than my face.
  Tell me something you learned about me this year.
  Put your phone face down for the rest of this game.
  Describe what you think our home will look like.
  Tell me the last time you were proud to be with me.
  Show me a photo of us you have never sent to anyone.
  Say the thing you have been meaning to say all week.
  Sit and listen while I talk for two minutes without interrupting.
  Make a list out loud of everything good about today.
  Tell me what you would name a place we opened together.
  Recreate the face you made the first time I said I love you.
  Give me a nickname you have never used out loud.
  Tell me one thing you want to do together before the year ends.
  Say what you would put in a letter to me from ten years ago.
  Show me the last message you sent about me to someone else.
  Tell me a small thing I did today that you noticed.
  Describe my laugh well enough that a stranger would recognise it.
  Say something true that will embarrass you slightly.
  Pick a photo of us and tell me what you remember about that day.
  Tell me what you would want engraved on something we owned together.
  Give me your full attention for five minutes with no screen anywhere.
  Tell me the thing about me you defend to other people.
  Say one hope you have for us that you have not mentioned.
  Tell me what you would miss first if I went away for a month.
  End this round by telling me one reason tonight was worth it.`)
},
jar: L(`Hari apa bersamaku yang ingin kamu putar ulang?
  Makanan apa yang mengingatkanmu pada kita?
  Apa kesan pertamamu yang ternyata salah?
  Foto kita mana yang paling punya cerita?
  Apa bagian terbaik dari harimu akhir-akhir ini?
  Bagaimana caramu ingin dihibur saat capek?
  Pagi ideal menurutmu seperti apa?
  Hal kecil apa yang bisa bikin harimu lebih baik?
  Tempat apa yang ingin kamu datangi bersama?
  Keahlian apa yang ingin kamu pelajari tahun depan?
  Kalau punya waktu bebas sebulan, mau ngapain?
  Rumah nyaman versimu punya sudut apa?
  Kapan kamu merasa paling didengarkan?
  Kebiasaan kita apa yang ingin kamu pertahankan?
  Tradisi kecil apa yang bisa kita mulai?
  Apa yang membuatmu merasa dihargai?
  Kalau bisa punya satu kekuatan super, pilih apa?
  Lagu apa yang sedang nempel di kepalamu?
  Hewan apa yang paling mirip kamu?
  Apa pendapat tidak populermu soal makanan?`),
quiz: L(`Apa makanan favorit {n}?
  Minuman apa yang paling sering dipesan {n}?
  Kegiatan apa yang membuat {n} rileks?
  Tempat apa yang ingin {n} kunjungi?
  Apa yang sedang ingin {n} pelajari?
  Film atau series apa yang {n} suka?
  Apa yang biasanya bikin {n} kesal?
  Warna apa yang paling sering dipakai {n}?`),
never: L(`Belum pernah tertawa sampai menangis karena hal sepele.
  Belum pernah salah kirim chat.
  Belum pernah ngomong sendiri lalu ketahuan.
  Belum pernah lupa kenapa masuk ke suatu ruangan.
  Belum pernah lupa waktu saat ngobrol.
  Belum pernah menyimpan foto karena punya kenangan khusus.
  Belum pernah senyum sendiri membaca chat.
  Belum pernah menyiapkan kejutan kecil.
  Belum pernah mencoba makanan hanya karena penasaran.
  Belum pernah begadang demi satu series.
  Belum pernah nyasar padahal pakai peta.
  Belum pernah membeli sesuatu lalu tidak dipakai.`)
};
