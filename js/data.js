/* ==========================================================================
   English Island Adventure - Curriculum Data & Vocabulary Word Bank
   Aligned with Thai Primary School English (ป.1–ป.2, ป.3–ป.4, ป.5–ป.6)
   ========================================================================== */

(function (global) {
  'use strict';

  const GAME_DATA = {
    avatars: [
      { id: 'owl', emoji: '🦉', name: 'นกฮูกนักปราชญ์' },
      { id: 'fox', emoji: '🦊', name: 'จิ้งจอกนักสำรวจ' },
      { id: 'cat', emoji: '🐱', name: 'แมวเหมียวนักบิน' },
      { id: 'bear', emoji: '🐻', name: 'หมีน้อยนักคิด' },
      { id: 'rabbit', emoji: '🐰', name: 'กระต่ายนักวิทย์' },
      { id: 'dragon', emoji: '🐲', name: 'มังกรน้อยใจดี' }
    ],

    levels: [
      { level: 1, minXp: 0, en: 'Rookie Explorer', th: 'นักสำรวจฝึกหัด' },
      { level: 2, minXp: 150, en: 'Word Seeker', th: 'ผู้ตามหาคำศัพท์' },
      { level: 3, minXp: 350, en: 'Harbor Navigator', th: 'ต้นหนเรือคำศัพท์' },
      { level: 4, minXp: 600, en: 'Grammar Knight', th: 'อัศวินไวยากรณ์' },
      { level: 5, minXp: 850, en: 'Sky Guardian', th: 'ผู้พิทักษ์ปราสาทฟ้า' },
      { level: 6, minXp: 1000, en: 'Legend of English Island', th: 'ตำนานเกาะภาษาอังกฤษ' }
    ],

    badges: [
      {
        id: 'first_quest',
        emoji: '🌱',
        title: 'ก้าวแรกสู่นักสำรวจ',
        en: 'First Steps',
        desc: 'ผ่านด่านภาษาอังกฤษด่านแรกสำเร็จ'
      },
      {
        id: 'perfect_stars',
        emoji: '🌟',
        title: 'ไร้ที่ติ 3 ดาว!',
        en: 'Three-Star Hero',
        desc: 'ทำคะแนนระดับ 3 ดาวเต็มในด่านใดก็ได้'
      },
      {
        id: 'combo_5',
        emoji: '🔥',
        title: 'คอมโบต่อเนื่อง 5 ข้อ',
        en: 'Hot Streak x5',
        desc: 'ตอบถูกต่อเนื่อง 5 ข้อติดกันในการเล่นครั้งเดียว'
      },
      {
        id: 'meadow_master',
        emoji: '🌻',
        title: 'เจ้าแห่งทุ่งหญ้า (ป.1–2)',
        en: 'Meadow Master',
        desc: 'ผ่านครบทั้ง 3 ด่านในระดับชั้น ป.1–ป.2'
      },
      {
        id: 'harbor_master',
        emoji: '⛵',
        title: 'กัปตันท่าเรือ (ป.3–4)',
        en: 'Harbor Captain',
        desc: 'ผ่านครบทั้ง 3 ด่านในระดับชั้น ป.3–ป.4'
      },
      {
        id: 'castle_master',
        emoji: '🏰',
        title: 'ผู้พิชิตปราสาท (ป.5–6)',
        en: 'Castle Conqueror',
        desc: 'ผ่านครบทั้ง 3 ด่านในระดับชั้น ป.5–ป.6'
      },
      {
        id: 'scholar_15_stars',
        emoji: '📚',
        title: 'นักสะสมดาว (15 ดาว)',
        en: 'Star Collector',
        desc: 'สะสมดาวรวมทุกด่านครบ 15 ดาวขึ้นไป'
      },
      {
        id: 'polyglot_island',
        emoji: '👑',
        title: 'ราชันย์เกาะภาษาอังกฤษ',
        en: 'Island Champion',
        desc: 'ผ่านครบทุกด่านทั้ง 9 ด่านทั่วทั้งเกาะ'
      }
    ],

    tiers: [
      /* --------------------------------------------------------------------
         TIER 1: ชั้น ป.1–ป.2 (Sunny Meadow — Pre-A1)
         -------------------------------------------------------------------- */
      {
        id: 'p12',
        gradeLabel: 'ป.1–ป.2',
        levelLabel: 'ระดับเริ่มต้น',
        islandName: 'Sunny Meadow · ทุ่งหญ้าเริ่มต้น',
        emoji: '🌻',
        cefr: 'Pre-A1',
        defaultTtsRate: 0.86,
        summary: 'ปูพื้นฐานตัวอักษร เสียงต้นคำ (Phonics) คำศัพท์ภาพสัตว์ ผลไม้ สี และของใช้ใกล้ตัว',
        quests: [
          {
            id: 'p12_q1',
            number: 1,
            type: 'listen_pick',
            icon: '🎧',
            typeLabel: 'ฟังเสียงทายคำศัพท์',
            title: 'ด่านที่ 1: ฟังเสียงทายคำศัพท์',
            enTitle: 'Listen & Pick',
            desc: 'ฟังเสียงอ่านภาษาอังกฤษ แล้วเลือกภาพและคำศัพท์ให้ตรงกับเสียงที่ได้ยิน',
            questions: [
              {
                promptTh: 'ฟังเสียงแล้วเลือกคำที่ตรงกัน',
                speakText: 'Apple',
                answer: 'Apple',
                thai: 'แอปเปิล',
                explain: 'Apple (แอป-เพิล) แปลว่า แอปเปิล เป็นผลไม้สีแดงหรือสีเขียว',
                options: [
                  { value: 'Apple', label: 'Apple', emoji: '🍎', sub: 'แอปเปิล' },
                  { value: 'Banana', label: 'Banana', emoji: '🍌', sub: 'กล้วย' },
                  { value: 'Cat', label: 'Cat', emoji: '🐱', sub: 'แมว' },
                  { value: 'Book', label: 'Book', emoji: '📘', sub: 'หนังสือ' }
                ]
              },
              {
                promptTh: 'ฟังเสียงแล้วเลือกคำที่ตรงกัน',
                speakText: 'Banana',
                answer: 'Banana',
                thai: 'กล้วย',
                explain: 'Banana (บะ-แน-นะ) แปลว่า กล้วย',
                options: [
                  { value: 'Orange', label: 'Orange', emoji: '🍊', sub: 'ส้ม' },
                  { value: 'Banana', label: 'Banana', emoji: '🍌', sub: 'กล้วย' },
                  { value: 'Bird', label: 'Bird', emoji: '🐦', sub: 'นก' },
                  { value: 'Sun', label: 'Sun', emoji: '☀️', sub: 'ดวงอาทิตย์' }
                ]
              },
              {
                promptTh: 'ฟังเสียงแล้วเลือกคำที่ตรงกัน',
                speakText: 'Cat',
                answer: 'Cat',
                thai: 'แมว',
                explain: 'Cat (แคท) แปลว่า แมว ขึ้นต้นด้วยเสียง /k/ จากตัว C',
                options: [
                  { value: 'Dog', label: 'Dog', emoji: '🐶', sub: 'สุนัข' },
                  { value: 'Fish', label: 'Fish', emoji: '🐟', sub: 'ปลา' },
                  { value: 'Cat', label: 'Cat', emoji: '🐱', sub: 'แมว' },
                  { value: 'Bird', label: 'Bird', emoji: '🐦', sub: 'นก' }
                ]
              },
              {
                promptTh: 'ฟังเสียงแล้วเลือกคำที่ตรงกัน',
                speakText: 'Dog',
                answer: 'Dog',
                thai: 'สุนัข',
                explain: 'Dog (ด็อก) แปลว่า สุนัข',
                options: [
                  { value: 'Dog', label: 'Dog', emoji: '🐶', sub: 'สุนัข' },
                  { value: 'Cat', label: 'Cat', emoji: '🐱', sub: 'แมว' },
                  { value: 'Elephant', label: 'Elephant', emoji: '🐘', sub: 'ช้าง' },
                  { value: 'Apple', label: 'Apple', emoji: '🍎', sub: 'แอปเปิล' }
                ]
              },
              {
                promptTh: 'ฟังเสียงแล้วเลือกคำที่ตรงกัน',
                speakText: 'Elephant',
                answer: 'Elephant',
                thai: 'ช้าง',
                explain: 'Elephant (เอล-ลิ-เฟินทฺ) แปลว่า ช้าง สัตว์บกตัวใหญ่มีงวง',
                options: [
                  { value: 'Fish', label: 'Fish', emoji: '🐟', sub: 'ปลา' },
                  { value: 'Elephant', label: 'Elephant', emoji: '🐘', sub: 'ช้าง' },
                  { value: 'Orange', label: 'Orange', emoji: '🍊', sub: 'ส้ม' },
                  { value: 'Dog', label: 'Dog', emoji: '🐶', sub: 'สุนัข' }
                ]
              },
              {
                promptTh: 'ฟังเสียงแล้วเลือกคำที่ตรงกัน',
                speakText: 'Fish',
                answer: 'Fish',
                thai: 'ปลา',
                explain: 'Fish (ฟิช) แปลว่า ปลา อาศัยอยู่ในน้ำ',
                options: [
                  { value: 'Bird', label: 'Bird', emoji: '🐦', sub: 'นก' },
                  { value: 'Banana', label: 'Banana', emoji: '🍌', sub: 'กล้วย' },
                  { value: 'Fish', label: 'Fish', emoji: '🐟', sub: 'ปลา' },
                  { value: 'Car', label: 'Car', emoji: '🚗', sub: 'รถยนต์' }
                ]
              },
              {
                promptTh: 'ฟังเสียงแล้วเลือกคำที่ตรงกัน',
                speakText: 'Bird',
                answer: 'Bird',
                thai: 'นก',
                explain: 'Bird (เบิร์ด) แปลว่า นก มีปีกบินได้',
                options: [
                  { value: 'Bird', label: 'Bird', emoji: '🐦', sub: 'นก' },
                  { value: 'Elephant', label: 'Elephant', emoji: '🐘', sub: 'ช้าง' },
                  { value: 'Cat', label: 'Cat', emoji: '🐱', sub: 'แมว' },
                  { value: 'Milk', label: 'Milk', emoji: '🥛', sub: 'นม' }
                ]
              },
              {
                promptTh: 'ฟังเสียงแล้วเลือกคำที่ตรงกัน',
                speakText: 'Orange',
                answer: 'Orange',
                thai: 'ส้ม / สีส้ม',
                explain: 'Orange (ออ-รินจฺ) ใช้เรียกได้ทั้ง ผลส้ม และ สีส้ม',
                options: [
                  { value: 'Apple', label: 'Apple', emoji: '🍎', sub: 'แอปเปิล' },
                  { value: 'Fish', label: 'Fish', emoji: '🐟', sub: 'ปลา' },
                  { value: 'Dog', label: 'Dog', emoji: '🐶', sub: 'สุนัข' },
                  { value: 'Orange', label: 'Orange', emoji: '🍊', sub: 'ส้ม' }
                ]
              }
            ]
          },
          {
            id: 'p12_q2',
            number: 2,
            type: 'first_letter',
            icon: '🔤',
            typeLabel: 'เสียงต้นคำหรรษา',
            title: 'ด่านที่ 2: เสียงต้นคำหรรษา',
            enTitle: 'Phonics & First Letter',
            desc: 'ดูภาพและคำใบ้ แล้วเติมตัวอักษรตัวแรกที่หายไปให้ถูกต้อง',
            questions: [
              {
                emoji: '☀️',
                maskTail: 'UN',
                fullWord: 'Sun',
                thai: 'ดวงอาทิตย์',
                phonicsHint: '/s/ — ซัน',
                answer: 'S',
                explain: 'S ออกเสียง /s/ (เซอะ) รวมเป็น Sun (ดวงอาทิตย์)',
                options: ['S', 'B', 'M', 'T']
              },
              {
                emoji: '📘',
                maskTail: 'OOK',
                fullWord: 'Book',
                thai: 'หนังสือ',
                phonicsHint: '/b/ — บุ๊ก',
                answer: 'B',
                explain: 'B ออกเสียง /b/ (เบอะ) รวมเป็น Book (หนังสือ)',
                options: ['P', 'B', 'D', 'F']
              },
              {
                emoji: '🟥',
                maskTail: 'ED',
                fullWord: 'Red',
                thai: 'สีแดง',
                phonicsHint: '/r/ — เรด',
                answer: 'R',
                explain: 'R ออกเสียง /r/ (เรอะ) รวมเป็น Red (สีแดง)',
                options: ['R', 'S', 'M', 'T']
              },
              {
                emoji: '🥛',
                maskTail: 'ILK',
                fullWord: 'Milk',
                thai: 'นม',
                phonicsHint: '/m/ — มิลค์',
                answer: 'M',
                explain: 'M ออกเสียง /m/ (เมอะ) รวมเป็น Milk (นม)',
                options: ['F', 'D', 'M', 'P']
              },
              {
                emoji: '🌳',
                maskTail: 'REE',
                fullWord: 'Tree',
                thai: 'ต้นไม้',
                phonicsHint: '/t/ — ทรี',
                answer: 'T',
                explain: 'T ออกเสียง /t/ (เทอะ) รวมเป็น Tree (ต้นไม้)',
                options: ['T', 'B', 'S', 'R']
              },
              {
                emoji: '5️⃣',
                maskTail: 'IVE',
                fullWord: 'Five',
                thai: 'เลขห้า (5)',
                phonicsHint: '/f/ — ไฟฟ์',
                answer: 'F',
                explain: 'F ออกเสียง /f/ (เฟอะ) รวมเป็น Five (ห้า)',
                options: ['D', 'F', 'M', 'P']
              },
              {
                emoji: '🖊️',
                maskTail: 'EN',
                fullWord: 'Pen',
                thai: 'ปากกา',
                phonicsHint: '/p/ — เพ็น',
                answer: 'P',
                explain: 'P ออกเสียง /p/ (เพอะ) รวมเป็น Pen (ปากกา)',
                options: ['P', 'B', 'T', 'S']
              },
              {
                emoji: '🦆',
                maskTail: 'UCK',
                fullWord: 'Duck',
                thai: 'เป็ด',
                phonicsHint: '/d/ — ดั๊ก',
                answer: 'D',
                explain: 'D ออกเสียง /d/ (เดอะ) รวมเป็น Duck (เป็ด)',
                options: ['R', 'F', 'D', 'M']
              }
            ]
          },
          {
            id: 'p12_q3',
            number: 3,
            type: 'memory_match',
            icon: '🃏',
            typeLabel: 'จับคู่ภาพกับคำศัพท์',
            title: 'ด่านที่ 3: จับคู่ภาพกับคำศัพท์',
            enTitle: 'Memory Match',
            desc: 'พลิกการ์ดเพื่อจับคู่ภาพประกอบกับคำศัพท์ภาษาอังกฤษให้ครบทั้ง 6 คู่',
            pairs: [
              { id: 'sun', word: 'Sun', emoji: '☀️', thai: 'ดวงอาทิตย์' },
              { id: 'star', word: 'Star', emoji: '⭐', thai: 'ดวงดาว' },
              { id: 'car', word: 'Car', emoji: '🚗', thai: 'รถยนต์' },
              { id: 'milk', word: 'Milk', emoji: '🥛', thai: 'นม' },
              { id: 'tree', word: 'Tree', emoji: '🌳', thai: 'ต้นไม้' },
              { id: 'book', word: 'Book', emoji: '📘', thai: 'หนังสือ' }
            ]
          }
        ],
        wordBank: [
          { en: 'Apple', phonetic: '/ˈæp.əl/', th: 'แอปเปิล', emoji: '🍎', example: 'I eat a red apple.' },
          { en: 'Banana', phonetic: '/bəˈnɑː.nə/', th: 'กล้วย', emoji: '🍌', example: 'Monkeys love yellow bananas.' },
          { en: 'Cat', phonetic: '/kæt/', th: 'แมว', emoji: '🐱', example: 'The cute cat is sleeping.' },
          { en: 'Dog', phonetic: '/dɒɡ/', th: 'สุนัข', emoji: '🐶', example: 'My dog likes to run.' },
          { en: 'Elephant', phonetic: '/ˈel.ɪ.fənt/', th: 'ช้าง', emoji: '🐘', example: 'An elephant is very big.' },
          { en: 'Fish', phonetic: '/fɪʃ/', th: 'ปลา', emoji: '🐟', example: 'The fish swims in the pond.' },
          { en: 'Bird', phonetic: '/bɜːd/', th: 'นก', emoji: '🐦', example: 'A blue bird can fly.' },
          { en: 'Orange', phonetic: '/ˈɒr.ɪndʒ/', th: 'ส้ม / สีส้ม', emoji: '🍊', example: 'Orange juice is sweet.' },
          { en: 'Sun', phonetic: '/sʌn/', th: 'ดวงอาทิตย์', emoji: '☀️', example: 'The sun shines brightly.' },
          { en: 'Book', phonetic: '/bʊk/', th: 'หนังสือ', emoji: '📘', example: 'Open your book, please.' },
          { en: 'Milk', phonetic: '/mɪlk/', th: 'นม', emoji: '🥛', example: 'Drink milk every morning.' },
          { en: 'Tree', phonetic: '/triː/', th: 'ต้นไม้', emoji: '🌳', example: 'There is a tall green tree.' },
          { en: 'Star', phonetic: '/stɑːr/', th: 'ดวงดาว', emoji: '⭐', example: 'Look at the bright star!' },
          { en: 'Duck', phonetic: '/dʌk/', th: 'เป็ด', emoji: '🦆', example: 'The duck says quack.' }
        ]
      },

      /* --------------------------------------------------------------------
         TIER 2: ชั้น ป.3–ป.4 (Ocean Harbor — A1.1)
         -------------------------------------------------------------------- */
      {
        id: 'p34',
        gradeLabel: 'ป.3–ป.4',
        levelLabel: 'ระดับพื้นฐาน',
        islandName: 'Ocean Harbor · ท่าเรือคำศัพท์',
        emoji: '⛵',
        cefr: 'A1.1',
        defaultTtsRate: 0.94,
        summary: 'ฝึกสะกดคำศัพท์รอบตัว จัดหมวดหมู่คำ อาชีพ สภาพอากาศ คำตรงข้าม และคำศัพท์ในประโยค',
        quests: [
          {
            id: 'p34_q1',
            number: 1,
            type: 'word_scramble',
            icon: '🧩',
            typeLabel: 'เรียงตัวอักษรสะกดคำ',
            title: 'ด่านที่ 1: เรียงตัวอักษรสะกดคำ',
            enTitle: 'Word Builder',
            desc: 'แตะเรียงแผ่นตัวอักษรที่สลับตำแหน่งให้เป็นคำศัพท์ภาษาอังกฤษที่ถูกต้อง',
            questions: [
              {
                word: 'SCHOOL',
                emoji: '🏫',
                thai: 'โรงเรียน',
                hint: 'สถานที่ที่เราไปเรียนหนังสือทุกวัน',
                explain: 'S-C-H-O-O-L (สคูล) แปลว่า โรงเรียน'
              },
              {
                word: 'TEACHER',
                emoji: '👩‍🏫',
                thai: 'คุณครู',
                hint: 'ผู้สอนหนังสือให้เราในห้องเรียน',
                explain: 'T-E-A-C-H-E-R (ทีช-เชอะ) แปลว่า คุณครู'
              },
              {
                word: 'FAMILY',
                emoji: '👨‍👩‍👧‍👦',
                thai: 'ครอบครัว',
                hint: 'คุณพ่อ คุณแม่ และลูกๆ',
                explain: 'F-A-M-I-L-Y (แฟม-มิ-ลี) แปลว่า ครอบครัว'
              },
              {
                word: 'DOCTOR',
                emoji: '🩺',
                thai: 'คุณหมอ / แพทย์',
                hint: 'ผู้ตรวจรักษาคนไข้ที่โรงพยาบาล',
                explain: 'D-O-C-T-O-R (ด็อก-เทอะ) แปลว่า คุณหมอ'
              },
              {
                word: 'RABBIT',
                emoji: '🐰',
                thai: 'กระต่าย',
                hint: 'สัตว์หูยาวชอบกินแคร์รอต',
                explain: 'R-A-B-B-I-T (แรบ-บิท) แปลว่า กระต่าย'
              },
              {
                word: 'WINDOW',
                emoji: '🪟',
                thai: 'หน้าต่าง',
                hint: 'ช่องเปิดรับแสงและลมในห้อง',
                explain: 'W-I-N-D-O-W (วิน-โดว) แปลว่า หน้าต่าง'
              },
              {
                word: 'NOODLES',
                emoji: '🍜',
                thai: 'ก๋วยเตี๋ยว / บะหมี่',
                hint: 'อาหารเส้นแสนอร่อย',
                explain: 'N-O-O-D-L-E-S (นูด-เดิลซฺ) แปลว่า ก๋วยเตี๋ยว'
              },
              {
                word: 'RAINBOW',
                emoji: '🌈',
                thai: 'รุ้งกินน้ำ',
                hint: 'สายรุ้ง 7 สีบนท้องฟ้าหลังฝนตก',
                explain: 'R-A-I-N-B-O-W (เรน-โบว) แปลว่า รุ้งกินน้ำ'
              }
            ]
          },
          {
            id: 'p34_q2',
            number: 2,
            type: 'quiz_choice',
            icon: '🗂️',
            typeLabel: 'จัดหมวดคำ & คำตรงข้าม',
            title: 'ด่านที่ 2: จัดหมวดคำและคำตรงข้าม',
            enTitle: 'Categories & Opposites',
            desc: 'เลือกคำตรงข้าม (Opposites) และจัดหมวดคำศัพท์อาชีพ สภาพอากาศ ห้อง และกริยา',
            questions: [
              {
                category: 'คำตรงข้าม (Opposites)',
                emoji: '🔥❄️',
                promptEn: 'What is the opposite of "HOT"?',
                promptTh: 'คำตรงข้ามของ "hot" (ร้อน) คือคำใด?',
                speakText: 'What is the opposite of hot?',
                answer: 'cold',
                explain: 'hot (ร้อน) ตรงข้ามกับ cold (เย็น / หนาว)',
                options: [
                  { value: 'cold', label: 'cold', sub: 'เย็น / หนาว' },
                  { value: 'warm', label: 'warm', sub: 'อบอุ่น' },
                  { value: 'tall', label: 'tall', sub: 'สูง' },
                  { value: 'fast', label: 'fast', sub: 'เร็ว' }
                ]
              },
              {
                category: 'คำตรงข้าม (Opposites)',
                emoji: '🐘🐜',
                promptEn: 'What is the opposite of "BIG"?',
                promptTh: 'คำตรงข้ามของ "big" (ใหญ่) คือคำใด?',
                speakText: 'What is the opposite of big?',
                answer: 'small',
                explain: 'big (ใหญ่) ตรงข้ามกับ small (เล็ก)',
                options: [
                  { value: 'long', label: 'long', sub: 'ยาว' },
                  { value: 'small', label: 'small', sub: 'เล็ก' },
                  { value: 'happy', label: 'happy', sub: 'มีความสุข' },
                  { value: 'heavy', label: 'heavy', sub: 'หนัก' }
                ]
              },
              {
                category: 'คำตรงข้าม (Opposites)',
                emoji: '😊😢',
                promptEn: 'What is the opposite of "HAPPY"?',
                promptTh: 'คำตรงข้ามของ "happy" (มีความสุข) คือคำใด?',
                speakText: 'What is the opposite of happy?',
                answer: 'sad',
                explain: 'happy (มีความสุข) ตรงข้ามกับ sad (เศร้า / เสียใจ)',
                options: [
                  { value: 'kind', label: 'kind', sub: 'ใจดี' },
                  { value: 'clean', label: 'clean', sub: 'สะอาด' },
                  { value: 'sad', label: 'sad', sub: 'เศร้า' },
                  { value: 'young', label: 'young', sub: 'อายุน้อย' }
                ]
              },
              {
                category: 'หมวดอาชีพ (Occupations)',
                emoji: '👨‍🚒',
                promptEn: 'Which word is an OCCUPATION (อาชีพ)?',
                promptTh: 'คำใดอยู่ในหมวด "อาชีพ"?',
                speakText: 'Which word is an occupation?',
                answer: 'pilot',
                explain: 'pilot แปลว่า นักบิน ส่วนคำอื่นเป็นชื่อสิ่งของและห้อง',
                options: [
                  { value: 'pillow', label: 'pillow', sub: 'หมอน' },
                  { value: 'pilot', label: 'pilot', sub: 'นักบิน' },
                  { value: 'kitchen', label: 'kitchen', sub: 'ห้องครัว' },
                  { value: 'sunny', label: 'sunny', sub: 'แดดจ้า' }
                ]
              },
              {
                category: 'หมวดสภาพอากาศ (Weather)',
                emoji: '⛅',
                promptEn: 'Which word describes the WEATHER?',
                promptTh: 'คำใดใช้อธิบาย "สภาพอากาศ"?',
                speakText: 'Which word describes the weather?',
                answer: 'windy',
                explain: 'windy แปลว่า ลมแรง ใช้บอกสภาพอากาศ',
                options: [
                  { value: 'windy', label: 'windy', sub: 'มีลมแรง' },
                  { value: 'nurse', label: 'nurse', sub: 'พยาบาล' },
                  { value: 'eraser', label: 'eraser', sub: 'ยางลบ' },
                  { value: 'shoulder', label: 'shoulder', sub: 'หัวไหล่' }
                ]
              },
              {
                category: 'หมวดห้องในบ้าน (Rooms)',
                emoji: '🛏️',
                promptEn: 'Where do you usually SLEEP?',
                promptTh: 'เรามักนอนหลับในห้องใด?',
                speakText: 'Where do you usually sleep?',
                answer: 'bedroom',
                explain: 'bedroom = ห้องนอน (bed เตียง + room ห้อง)',
                options: [
                  { value: 'kitchen', label: 'kitchen', sub: 'ห้องครัว' },
                  { value: 'bathroom', label: 'bathroom', sub: 'ห้องน้ำ' },
                  { value: 'bedroom', label: 'bedroom', sub: 'ห้องนอน' },
                  { value: 'garden', label: 'garden', sub: 'สวน' }
                ]
              },
              {
                category: 'หมวดร่างกาย (Body Parts)',
                emoji: '👀',
                promptEn: 'Which body part do we use to LISTEN?',
                promptTh: 'อวัยวะใดที่เราใช้ฟังเสียง?',
                speakText: 'Which body part do we use to listen?',
                answer: 'ears',
                explain: 'ears แปลว่า หู ใช้สำหรับฟัง (listen)',
                options: [
                  { value: 'knees', label: 'knees', sub: 'หัวเข่า' },
                  { value: 'ears', label: 'ears', sub: 'หู' },
                  { value: 'toes', label: 'toes', sub: 'นิ้วเท้า' },
                  { value: 'nose', label: 'nose', sub: 'จมูก' }
                ]
              },
              {
                category: 'คำกริยา (Action Verbs)',
                emoji: '🏊',
                promptEn: 'Which word is an ACTION VERB (คำกริยา)?',
                promptTh: 'คำใดเป็นคำกริยาแสดงการกระทำ?',
                speakText: 'Which word is an action verb?',
                answer: 'swim',
                explain: 'swim แปลว่า ว่ายน้ำ เป็นคำกริยา ส่วนคำอื่นเป็นคำนาม',
                options: [
                  { value: 'swim', label: 'swim', sub: 'ว่ายน้ำ' },
                  { value: 'desk', label: 'desk', sub: 'โต๊ะเรียน' },
                  { value: 'cloudy', label: 'cloudy', sub: 'มีเมฆมาก' },
                  { value: 'bread', label: 'bread', sub: 'ขนมปัง' }
                ]
              }
            ]
          },
          {
            id: 'p34_q3',
            number: 3,
            type: 'quiz_choice',
            icon: '💬',
            typeLabel: 'คำศัพท์ในชีวิตประจำวัน',
            title: 'ด่านที่ 3: คำศัพท์ในชีวิตประจำวัน',
            enTitle: 'Everyday Sentences',
            desc: 'อ่านบริบทของประโยคภาษาอังกฤษ แล้วเติมคำศัพท์ที่เหมาะสมที่สุดลงในช่องว่าง',
            questions: [
              {
                category: 'อาชีพและหน้าที่',
                emoji: '👨‍🍳',
                promptEn: '"I cook food in a restaurant. I am a ___."',
                promptTh: 'ฉันทำอาหารในร้านอาหาร ฉันคือ ___',
                speakText: 'I cook food in a restaurant. I am a chef.',
                answer: 'chef',
                explain: 'chef (เชฟ) แปลว่า พ่อครัว / แม่ครัว ที่ทำอาหารในร้านอาหาร',
                options: [
                  { value: 'chef', label: 'chef', sub: 'พ่อครัว/แม่ครัว' },
                  { value: 'farmer', label: 'farmer', sub: 'ชาวนา' },
                  { value: 'singer', label: 'singer', sub: 'นักร้อง' },
                  { value: 'dentist', label: 'dentist', sub: 'หมอฟัน' }
                ]
              },
              {
                category: 'สภาพอากาศและสิ่งของ',
                emoji: '☔',
                promptEn: '"It is raining outside. Please take an ___."',
                promptTh: 'ข้างนอกฝนกำลังตก กรุณาพก ___ ไปด้วยนะ',
                speakText: 'It is raining outside. Please take an umbrella.',
                answer: 'umbrella',
                explain: 'umbrella (อัม-เบรล-ละ) แปลว่า ร่ม ใช้กันฝนและกันแดด',
                options: [
                  { value: 'airplane', label: 'airplane', sub: 'เครื่องบิน' },
                  { value: 'umbrella', label: 'umbrella', sub: 'ร่ม' },
                  { value: 'orange', label: 'orange', sub: 'ส้ม' },
                  { value: 'eraser', label: 'eraser', sub: 'ยางลบ' }
                ]
              },
              {
                category: 'สถานที่ในโรงเรียน',
                emoji: '📚',
                promptEn: '"We borrow books from the ___."',
                promptTh: 'พวกเรายืมหนังสือจาก ___',
                speakText: 'We borrow books from the library.',
                answer: 'library',
                explain: 'library (ไล-บรารี) แปลว่า ห้องสมุด',
                options: [
                  { value: 'bakery', label: 'bakery', sub: 'ร้านขนมปัง' },
                  { value: 'hospital', label: 'hospital', sub: 'โรงพยาบาล' },
                  { value: 'library', label: 'library', sub: 'ห้องสมุด' },
                  { value: 'airport', label: 'airport', sub: 'สนามบิน' }
                ]
              },
              {
                category: 'ความรู้สึกและอาหาร',
                emoji: '🥤',
                promptEn: '"I am very ___. May I have some water?"',
                promptTh: 'ฉันรู้สึก ___ มาก ขอดื่มน้ำหน่อยได้ไหม?',
                speakText: 'I am very thirsty. May I have some water?',
                answer: 'thirsty',
                explain: 'thirsty (เธิร์ส-ที) แปลว่า กระหายน้ำ / หิวน้ำ',
                options: [
                  { value: 'thirsty', label: 'thirsty', sub: 'กระหายน้ำ' },
                  { value: 'sleepy', label: 'sleepy', sub: 'ง่วงนอน' },
                  { value: 'angry', label: 'angry', sub: 'โกรธ' },
                  { value: 'heavy', label: 'heavy', sub: 'หนัก' }
                ]
              },
              {
                category: 'สัตว์และธรรมชาติ',
                emoji: '🦒',
                promptEn: '"A giraffe has a very long ___."',
                promptTh: 'ยีราฟมี ___ ที่ยาวมากๆ',
                speakText: 'A giraffe has a very long neck.',
                answer: 'neck',
                explain: 'neck (เน็ค) แปลว่า คอ ยีราฟมีคอยาวไว้กินใบไม้บนต้นไม้สูง',
                options: [
                  { value: 'tail', label: 'tail', sub: 'หาง' },
                  { value: 'neck', label: 'neck', sub: 'คอ' },
                  { value: 'wing', label: 'wing', sub: 'ปีก' },
                  { value: 'hand', label: 'hand', sub: 'มือ' }
                ]
              },
              {
                category: 'เวลาและกิจวัตร',
                emoji: '🍳',
                promptEn: '"We eat ___ at 7:00 in the morning."',
                promptTh: 'เรารับประทาน ___ ตอน 7 โมงเช้า',
                speakText: 'We eat breakfast at seven in the morning.',
                answer: 'breakfast',
                explain: 'breakfast (เบรค-เฟิสทฺ) แปลว่า อาหารเช้า (lunch = กลางวัน, dinner = เย็น)',
                options: [
                  { value: 'dinner', label: 'dinner', sub: 'อาหารเย็น' },
                  { value: 'lunch', label: 'lunch', sub: 'อาหารกลางวัน' },
                  { value: 'breakfast', label: 'breakfast', sub: 'อาหารเช้า' },
                  { value: 'midnight', label: 'midnight', sub: 'เที่ยงคืน' }
                ]
              },
              {
                category: 'เครื่องเขียน',
                emoji: '✂️',
                promptEn: '"Use ___ to cut the paper carefully."',
                promptTh: 'ใช้ ___ ตัดกระดาษอย่างระมัดระวัง',
                speakText: 'Use scissors to cut the paper carefully.',
                answer: 'scissors',
                explain: 'scissors (ซิส-เซิร์ซ) แปลว่า กรรไกร (มีสองขา จึงเติม s เสมอ)',
                options: [
                  { value: 'ruler', label: 'ruler', sub: 'ไม้บรรทัด' },
                  { value: 'scissors', label: 'scissors', sub: 'กรรไกร' },
                  { value: 'crayon', label: 'crayon', sub: 'สีเทียน' },
                  { value: 'backpack', label: 'backpack', sub: 'กระเป๋าเป้' }
                ]
              },
              {
                category: 'ยานพาหนะ',
                emoji: '🚲',
                promptEn: '"I ride my ___ to the park every Sunday."',
                promptTh: 'ฉันขี่ ___ ไปสวนสาธารณะทุกวันอาทิตย์',
                speakText: 'I ride my bicycle to the park every Sunday.',
                answer: 'bicycle',
                explain: 'bicycle (ไบ-ซิ-เคิล) แปลว่า รถจักรยาน (ใช้กริยา ride = ขี่)',
                options: [
                  { value: 'bicycle', label: 'bicycle', sub: 'รถจักรยาน' },
                  { value: 'submarine', label: 'submarine', sub: 'เรือดำน้ำ' },
                  { value: 'hospital', label: 'hospital', sub: 'โรงพยาบาล' },
                  { value: 'sandwich', label: 'sandwich', sub: 'แซนด์วิช' }
                ]
              }
            ]
          }
        ],
        wordBank: [
          { en: 'School', phonetic: '/skuːl/', th: 'โรงเรียน', emoji: '🏫', example: 'I go to school on Monday.' },
          { en: 'Teacher', phonetic: '/ˈtiː.tʃər/', th: 'คุณครู', emoji: '👩‍🏫', example: 'Our teacher is very kind.' },
          { en: 'Family', phonetic: '/ˈfæm.əl.i/', th: 'ครอบครัว', emoji: '👨‍👩‍👧‍👦', example: 'I love my family.' },
          { en: 'Doctor', phonetic: '/ˈdɒk.tər/', th: 'คุณหมอ', emoji: '🩺', example: 'The doctor helps sick people.' },
          { en: 'Chef', phonetic: '/ʃef/', th: 'พ่อครัว/แม่ครัว', emoji: '👨‍🍳', example: 'The chef cooks yummy soup.' },
          { en: 'Umbrella', phonetic: '/ʌmˈbrel.ə/', th: 'ร่ม', emoji: '☔', example: 'Take an umbrella when it rains.' },
          { en: 'Library', phonetic: '/ˈlaɪ.brər.i/', th: 'ห้องสมุด', emoji: '📚', example: 'Be quiet in the library.' },
          { en: 'Windy', phonetic: '/ˈwɪn.di/', th: 'มีลมแรง', emoji: '🌬️', example: 'It is windy today, let us fly a kite!' },
          { en: 'Thirsty', phonetic: '/ˈθɜː.sti/', th: 'กระหายน้ำ', emoji: '🥤', example: 'She is thirsty after running.' },
          { en: 'Breakfast', phonetic: '/ˈbrek.fəst/', th: 'อาหารเช้า', emoji: '🍳', example: 'I have eggs for breakfast.' },
          { en: 'Bedroom', phonetic: '/ˈbed.ruːm/', th: 'ห้องนอน', emoji: '🛏️', example: 'Keep your bedroom tidy.' },
          { en: 'Rainbow', phonetic: '/ˈreɪn.bəʊ/', th: 'รุ้งกินน้ำ', emoji: '🌈', example: 'There is a rainbow in the sky.' },
          { en: 'Scissors', phonetic: '/ˈsɪz.əz/', th: 'กรรไกร', emoji: '✂️', example: 'Pass me the scissors, please.' },
          { en: 'Bicycle', phonetic: '/ˈbaɪ.sɪ.kəl/', th: 'รถจักรยาน', emoji: '🚲', example: 'He rides a blue bicycle.' }
        ]
      },

      /* --------------------------------------------------------------------
         TIER 3: ชั้น ป.5–ป.6 (Sky Castle — A1.2–A2.1)
         -------------------------------------------------------------------- */
      {
        id: 'p56',
        gradeLabel: 'ป.5–ป.6',
        levelLabel: 'ระดับต่อยอด',
        islandName: 'Sky Castle · ปราสาทประโยค',
        emoji: '🏰',
        cefr: 'A1.2–A2.1',
        defaultTtsRate: 1.0,
        summary: 'เรียงคำสร้างประโยค ฝึกไวยากรณ์ (Tense, เปรียบเทียบ, บุพบท) บทสนทนา และอ่านจับใจความ',
        quests: [
          {
            id: 'p56_q1',
            number: 1,
            type: 'sentence_order',
            icon: '🧱',
            typeLabel: 'เรียงคำสร้างประโยค',
            title: 'ด่านที่ 1: เรียงคำสร้างประโยค',
            enTitle: 'Sentence Builder',
            desc: 'เรียงบัตรคำภาษาอังกฤษให้เป็นประโยคที่สมบูรณ์ตามความหมายภาษาไทย',
            questions: [
              {
                words: ['She', 'goes', 'to', 'school', 'by', 'bus.'],
                thaiPrompt: 'เธอไปโรงเรียนโดยรถประจำทาง',
                structureNote: 'Subject + V1(s/es) + Place + by + Vehicle',
                explain: 'Present Simple: ประธานเอกพจน์ She กริยา go จึงเติม es เป็น goes'
              },
              {
                words: ['What', 'are', 'you', 'doing', 'now?'],
                thaiPrompt: 'ตอนนี้คุณกำลังทำอะไรอยู่?',
                structureNote: 'Wh-word + is/am/are + Subject + V-ing?',
                explain: 'Present Continuous: ใช้ถามสิ่งที่กำลังทำอยู่ในขณะนี้ (now)'
              },
              {
                words: ['They', 'played', 'football', 'yesterday.'],
                thaiPrompt: 'พวกเขาเล่นฟุตบอลเมื่อวานนี้',
                structureNote: 'Subject + V2 (Past) + Object + Time',
                explain: 'Past Simple: มีคำว่า yesterday (เมื่อวาน) กริยา play จึงเติม -ed เป็น played'
              },
              {
                words: ['An', 'elephant', 'is', 'bigger', 'than', 'a', 'dog.'],
                thaiPrompt: 'ช้างตัวใหญ่กว่าสุนัข',
                structureNote: 'Noun 1 + is + Adj-er + than + Noun 2',
                explain: 'Comparative: เปรียบเทียบขั้นกว่า big → bigger + than'
              },
              {
                words: ['There', 'are', 'many', 'books', 'on', 'the', 'table.'],
                thaiPrompt: 'มีหนังสือหลายเล่มอยู่บนโต๊ะ',
                structureNote: 'There are + Plural Noun + Place',
                explain: 'คำนามนับได้พหูพจน์ (many books) ใช้คู่กับ There are'
              },
              {
                words: ['Where', 'did', 'you', 'go', 'last', 'weekend?'],
                thaiPrompt: 'สุดสัปดาห์ที่แล้วคุณไปที่ไหนมา?',
                structureNote: 'Wh-word + did + Subject + V1 (infinitive)?',
                explain: 'ประโยคคำถามอดีตกาล เมื่อมี did แล้ว กริยาหลักต้องใช้รูปเดิม (go)'
              },
              {
                words: ['We', 'should', 'drink', 'water', 'every', 'day.'],
                thaiPrompt: 'พวกเราควรดื่มน้ำทุกวัน',
                structureNote: 'Subject + should + V1 + Object',
                explain: 'should (ควรจะ) เป็น Modal Verb ตามด้วยกริยาช่องที่ 1 ไม่ผัน (drink)'
              }
            ]
          },
          {
            id: 'p56_q2',
            number: 2,
            type: 'quiz_choice',
            icon: '📘',
            typeLabel: 'พิชิตไวยากรณ์น่ารู้',
            title: 'ด่านที่ 2: พิชิตไวยากรณ์',
            enTitle: 'Grammar Quest',
            desc: 'เลือกคำตอบที่ถูกต้องตามหลักไวยากรณ์ พร้อมสรุปเคล็ดลับภาษาไทยทุกข้อ',
            questions: [
              {
                category: 'Present Continuous',
                emoji: '📖',
                promptEn: 'Look! Tom ___ a book right now.',
                promptTh: 'ดูสิ! ทอมกำลังอ่านหนังสืออยู่ตอนนี้',
                speakText: 'Look! Tom is reading a book right now.',
                answer: 'is reading',
                explain: 'Grammar Tip: คำว่า Look! และ right now บอกเหตุการณ์ที่กำลังเกิดขึ้น → ใช้ is/am/are + V-ing',
                options: [
                  { value: 'reads', label: 'reads' },
                  { value: 'is reading', label: 'is reading' },
                  { value: 'read', label: 'read' },
                  { value: 'reading', label: 'reading' }
                ]
              },
              {
                category: 'Past Simple (Irregular)',
                emoji: '🏛️',
                promptEn: 'Last Sunday, we ___ to the museum.',
                promptTh: 'วันอาทิตย์ที่แล้ว พวกเราไปพิพิธภัณฑ์มา',
                speakText: 'Last Sunday, we went to the museum.',
                answer: 'went',
                explain: 'Grammar Tip: Last Sunday เป็นอดีต กริยา go เปลี่ยนรูปเป็นช่องที่ 2 คือ went',
                options: [
                  { value: 'go', label: 'go' },
                  { value: 'goes', label: 'goes' },
                  { value: 'went', label: 'went' },
                  { value: 'going', label: 'going' }
                ]
              },
              {
                category: 'Past Simple (Irregular)',
                emoji: '🦈',
                promptEn: 'Yesterday, Nida ___ a big shark at the aquarium.',
                promptTh: 'เมื่อวานนิดาเห็นฉลามตัวใหญ่ที่พิพิธภัณฑ์สัตว์น้ำ',
                speakText: 'Yesterday, Nida saw a big shark at the aquarium.',
                answer: 'saw',
                explain: 'Grammar Tip: กริยาช่อง 2 ของ see (เห็น) คือ saw ใช้กับ Yesterday',
                options: [
                  { value: 'see', label: 'see' },
                  { value: 'sees', label: 'sees' },
                  { value: 'saw', label: 'saw' },
                  { value: 'seeing', label: 'seeing' }
                ]
              },
              {
                category: 'Comparatives & Superlatives',
                emoji: '🏔️',
                promptEn: 'Mount Everest is ___ mountain in the world.',
                promptTh: 'ยอดเขาเอเวอเรสต์เป็นภูเขาที่สูงที่สุดในโลก',
                speakText: 'Mount Everest is the highest mountain in the world.',
                answer: 'the highest',
                explain: 'Grammar Tip: เปรียบเทียบขั้นสูงสุด (in the world) ใช้ the + คำคุณศัพท์เติม -est → the highest',
                options: [
                  { value: 'higher', label: 'higher' },
                  { value: 'highest', label: 'highest' },
                  { value: 'the highest', label: 'the highest' },
                  { value: 'more high', label: 'more high' }
                ]
              },
              {
                category: 'Prepositions of Time',
                emoji: '⏰',
                promptEn: 'Our English class starts ___ 9:00 a.m.',
                promptTh: 'วิชาภาษาอังกฤษของเราเริ่มเวลา 9.00 น.',
                speakText: 'Our English class starts at 9:00 a.m.',
                answer: 'at',
                explain: 'Grammar Tip: การบอกเวลาที่เป็นนาฬิกา (9:00 a.m.) ใช้บุพบท at (วันใช้ on, เดือน/ปีใช้ in)',
                options: [
                  { value: 'in', label: 'in' },
                  { value: 'on', label: 'on' },
                  { value: 'at', label: 'at' },
                  { value: 'under', label: 'under' }
                ]
              },
              {
                category: 'Prepositions of Time',
                emoji: '📅',
                promptEn: 'My birthday is ___ May 12th.',
                promptTh: 'วันเกิดของฉันตรงกับวันที่ 12 พฤษภาคม',
                speakText: 'My birthday is on May 12th.',
                answer: 'on',
                explain: 'Grammar Tip: เมื่อระบุวันที่หรือวันในสัปดาห์ (เช่น May 12th, Monday) ใช้บุพบท on',
                options: [
                  { value: 'on', label: 'on' },
                  { value: 'in', label: 'in' },
                  { value: 'at', label: 'at' },
                  { value: 'by', label: 'by' }
                ]
              },
              {
                category: 'Question Words',
                emoji: '💰',
                promptEn: '___ is this blue backpack? — It is 250 baht.',
                promptTh: 'กระเป๋าเป้สีฟ้าใบนี้ราคาเท่าไร? — ราคา 250 บาท',
                speakText: 'How much is this blue backpack? It is 250 baht.',
                answer: 'How much',
                explain: 'Grammar Tip: How much ใช้ถามราคาหรือปริมาณคำนามนับไม่ได้ ส่วน How many ใช้ถามจำนวนที่นับได้',
                options: [
                  { value: 'How many', label: 'How many' },
                  { value: 'How much', label: 'How much' },
                  { value: 'How tall', label: 'How tall' },
                  { value: 'Whose', label: 'Whose' }
                ]
              },
              {
                category: 'Present Simple',
                emoji: '☀️',
                promptEn: 'Ploy always ___ her teeth before bedtime.',
                promptTh: 'พลอยแปรงฟันก่อนเข้านอนเสมอ',
                speakText: 'Ploy always brushes her teeth before bedtime.',
                answer: 'brushes',
                explain: 'Grammar Tip: always แสดงกิจวัตร และ Ploy เป็นคนเดียว กริยาลงท้าย sh จึงเติม es เป็น brushes',
                options: [
                  { value: 'brush', label: 'brush' },
                  { value: 'brushes', label: 'brushes' },
                  { value: 'brushed', label: 'brushed' },
                  { value: 'brushing', label: 'brushing' }
                ]
              }
            ]
          },
          {
            id: 'p56_q3',
            number: 3,
            type: 'quiz_choice',
            icon: '💭',
            typeLabel: 'บทสนทนา & อ่านจับใจความ',
            title: 'ด่านที่ 3: บทสนทนาและอ่านจับใจความ',
            enTitle: 'Dialogue & Reading',
            desc: 'ฝึกสื่อสารภาษาอังกฤษในสถานการณ์จริง และตอบคำถามจากบทความสั้น',
            questions: [
              {
                category: 'บทสนทนา: ถามทาง (Asking Directions)',
                promptEn: 'Choose the best reply from Lisa:',
                promptTh: 'เลือกคำตอบที่เหมาะสมที่สุดของ Lisa',
                speakText: 'Excuse me, where is the post office? Go straight and turn left.',
                dialogue: [
                  { speaker: 'Tourist', text: 'Excuse me, where is the post office?' },
                  { speaker: 'Lisa', text: '___' }
                ],
                answer: 'Go straight and turn left.',
                explain: 'การบอกทางใช้คำว่า Go straight (เดินตรงไป) และ turn left/right (เลี้ยวซ้าย/ขวา)',
                options: [
                  { value: 'Go straight and turn left.', label: 'Go straight and turn left.' },
                  { value: 'I like playing chess.', label: 'I like playing chess.' },
                  { value: 'It is ten o’clock.', label: 'It is ten o’clock.' },
                  { value: 'Yes, I am a student.', label: 'Yes, I am a student.' }
                ]
              },
              {
                category: 'บทสนทนา: ซื้อของ (Shopping)',
                promptEn: 'How should the shopkeeper reply?',
                promptTh: 'พนักงานขายควรตอบกลับลูกค้าอย่างไร?',
                speakText: 'Can I help you? Yes, please. I would like a notebook.',
                dialogue: [
                  { speaker: 'Shopkeeper', text: 'Good morning! Can I help you?' },
                  { speaker: 'Khao', text: 'Yes, please. I would like a notebook.' },
                  { speaker: 'Shopkeeper', text: '___' }
                ],
                answer: 'Sure! Here you are.',
                explain: '"Sure! Here you are." แปลว่า ได้เลยครับ/ค่ะ นี่ครับ (ใช้เวลายื่นของให้)',
                options: [
                  { value: 'See you next year.', label: 'See you next year.' },
                  { value: 'Sure! Here you are.', label: 'Sure! Here you are.' },
                  { value: 'I went to Chiang Mai.', label: 'I went to Chiang Mai.' },
                  { value: 'Never mind, goodbye.', label: 'Never mind, goodbye.' }
                ]
              },
              {
                category: 'บทสนทนา: แนะนำเพื่อน (Introduction)',
                promptEn: 'What does Ken say when meeting someone new?',
                promptTh: 'เมื่อมีเพื่อนแนะนำให้รู้จักคนใหม่ เคนควรพูดว่าอะไร?',
                speakText: 'Mark, this is my friend Ken. Nice to meet you, Mark!',
                dialogue: [
                  { speaker: 'Pim', text: 'Mark, this is my friend Ken.' },
                  { speaker: 'Ken', text: '___' }
                ],
                answer: 'Nice to meet you, Mark!',
                explain: 'เมื่อพบกันครั้งแรกนิยมทักทายว่า "Nice to meet you!" (ยินดีที่ได้รู้จัก)',
                options: [
                  { value: 'Nice to meet you, Mark!', label: 'Nice to meet you, Mark!' },
                  { value: 'You are welcome!', label: 'You are welcome!' },
                  { value: 'I have a stomachache.', label: 'I have a stomachache.' },
                  { value: 'Turn off the light.', label: 'Turn off the light.' }
                ]
              },
              {
                category: 'บทสนทนา: ชวนทำกิจกรรม (Weekend Plan)',
                promptEn: 'What is Mint’s hobby question?',
                promptTh: 'เลือกประโยคคำถามให้เข้ากับคำตอบของ Ton',
                speakText: 'What do you like doing in your free time? I enjoy painting and riding a bike.',
                dialogue: [
                  { speaker: 'Mint', text: '___' },
                  { speaker: 'Ton', text: 'I enjoy painting and riding a bike.' }
                ],
                answer: 'What do you like doing in your free time?',
                explain: 'Ton ตอบถึงงานอดิเรก (painting and riding a bike) จึงต้องถามเรื่องเวลาว่าง (free time)',
                options: [
                  { value: 'What time do you get up?', label: 'What time do you get up?' },
                  { value: 'What do you like doing in your free time?', label: 'What do you like doing in your free time?' },
                  { value: 'How do you go to school?', label: 'How do you go to school?' },
                  { value: 'Where is your pencil case?', label: 'Where is your pencil case?' }
                ]
              },
              {
                category: 'บทสนทนา: ขอบคุณและขอโทษ (Polite Expressions)',
                promptEn: 'What is the polite reply to "Thank you so much!"?',
                promptTh: 'เมื่อเพื่อนกล่าวขอบคุณ เราควรตอบรับอย่างไร?',
                speakText: 'Thank you so much for lending me your ruler! You are welcome.',
                dialogue: [
                  { speaker: 'Bean', text: 'Thank you so much for lending me your ruler!' },
                  { speaker: 'Poom', text: '___' }
                ],
                answer: 'You’re welcome!',
                explain: 'You’re welcome! แปลว่า ด้วยความยินดี / ไม่เป็นไร ใช้ตอบรับคำขอบคุณ',
                options: [
                  { value: 'Excuse me!', label: 'Excuse me!' },
                  { value: 'I’m sorry.', label: 'I’m sorry.' },
                  { value: 'You’re welcome!', label: 'You’re welcome!' },
                  { value: 'Bless you!', label: 'Bless you!' }
                ]
              },
              {
                category: 'อ่านจับใจความ (Short Reading)',
                promptEn: 'What subject does Mali like best?',
                promptTh: 'จากเรื่องสั้น มะลิชอบวิชาอะไรมากที่สุด?',
                speakText: 'Mali is eleven years old. She likes science best because she loves doing experiments.',
                passage: 'Mali is eleven years old. She lives in Bangkok with her parents. Her favorite subject is Science because she loves doing fun experiments at school.',
                answer: 'Science',
                explain: 'ในเนื้อเรื่องระบุชัดเจนว่า "Her favorite subject is Science" (วิชาวิทยาศาสตร์)',
                options: [
                  { value: 'Math', label: 'Math', sub: 'คณิตศาสตร์' },
                  { value: 'Science', label: 'Science', sub: 'วิทยาศาสตร์' },
                  { value: 'History', label: 'History', sub: 'ประวัติศาสตร์' },
                  { value: 'Music', label: 'Music', sub: 'ดนตรี' }
                ]
              },
              {
                category: 'อ่านจับใจความ (Short Reading)',
                promptEn: 'When does the school science fair start?',
                promptTh: 'งานสัปดาห์วิทยาศาสตร์ของโรงเรียนเริ่มวันและเวลาใด?',
                speakText: 'Our school science fair will be on Friday morning at 9 o clock in the main hall.',
                passage: 'Welcome! Our school science fair will be on Friday morning at 9:00 a.m. in the main hall. Students can show robot projects and win prizes!',
                answer: 'Friday at 9:00 a.m.',
                explain: 'ข้อความระบุว่า "on Friday morning at 9:00 a.m." (วันศุกร์เวลา 9.00 น.)',
                options: [
                  { value: 'Monday at 8:00 a.m.', label: 'Monday at 8:00 a.m.' },
                  { value: 'Friday at 9:00 a.m.', label: 'Friday at 9:00 a.m.' },
                  { value: 'Saturday afternoon', label: 'Saturday afternoon' },
                  { value: 'Sunday at 10:00 a.m.', label: 'Sunday at 10:00 a.m.' }
                ]
              },
              {
                category: 'อ่านจับใจความ (Short Reading)',
                promptEn: 'Why did Leo bring a jacket to Doi Inthanon?',
                promptTh: 'ทำไมลีโอจึงนำเสื้อกันหนาวไปที่ดอยอินทนนท์?',
                speakText: 'Leo visited Doi Inthanon in December. He brought a warm jacket because the weather on the mountain was very cold.',
                passage: 'Leo visited Doi Inthanon in December with his family. He packed a warm jacket and a wool hat because the weather on the mountain was very cold.',
                answer: 'Because the mountain weather was very cold.',
                explain: 'เนื้อเรื่องบอกว่า "...because the weather on the mountain was very cold."',
                options: [
                  { value: 'Because he wanted to swim.', label: 'Because he wanted to swim.' },
                  { value: 'Because it was too hot.', label: 'Because it was too hot.' },
                  { value: 'Because the mountain weather was very cold.', label: 'Because the mountain weather was very cold.' },
                  { value: 'Because he lost his shoes.', label: 'Because he lost his shoes.' }
                ]
              }
            ]
          }
        ],
        wordBank: [
          { en: 'Yesterday', phonetic: '/ˈjes.tə.deɪ/', th: 'เมื่อวานนี้', emoji: '📅', example: 'We played badminton yesterday.' },
          { en: 'Weekend', phonetic: '/ˌwiːkˈend/', th: 'วันหยุดสุดสัปดาห์', emoji: '🏕️', example: 'What did you do last weekend?' },
          { en: 'Bigger', phonetic: '/ˈbɪɡ.ər/', th: 'ใหญ่กว่า', emoji: '🐘', example: 'A whale is bigger than a dolphin.' },
          { en: 'Highest', phonetic: '/ˈhaɪ.ɪst/', th: 'สูงที่สุด', emoji: '🏔️', example: 'That is the highest mountain.' },
          { en: 'Went', phonetic: '/went/', th: 'ไป (รูปอดีตของ go)', emoji: '🚌', example: 'They went to the zoo last week.' },
          { en: 'Saw', phonetic: '/sɔː/', th: 'เห็น (รูปอดีตของ see)', emoji: '👀', example: 'I saw a colorful parrot.' },
          { en: 'Should', phonetic: '/ʃʊd/', th: 'ควรจะ', emoji: '💡', example: 'You should eat healthy vegetables.' },
          { en: 'Post office', phonetic: '/ˈpəʊst ˌɒf.ɪs/', th: 'ที่ทำการไปรษณีย์', emoji: '📮', example: 'Turn right to find the post office.' },
          { en: 'Straight', phonetic: '/streɪt/', th: 'ตรงไป', emoji: '⬆️', example: 'Walk straight along this road.' },
          { en: 'Experiment', phonetic: '/ɪkˈsper.ɪ.mənt/', th: 'การทดลอง', emoji: '🧪', example: 'We do science experiments on Friday.' },
          { en: 'Free time', phonetic: '/friː taɪm/', th: 'เวลาว่าง', emoji: '🎨', example: 'I draw comics in my free time.' },
          { en: 'Aquarium', phonetic: '/əˈkweə.ri.əm/', th: 'พิพิธภัณฑ์สัตว์น้ำ', emoji: '🐠', example: 'We saw sea turtles at the aquarium.' },
          { en: 'How much', phonetic: '/haʊ mʌtʃ/', th: 'ราคาเท่าไร / มากแค่ไหน', emoji: '💰', example: 'How much is this comic book?' },
          { en: 'Science', phonetic: '/ˈsaɪ.əns/', th: 'วิทยาศาสตร์', emoji: '🔬', example: 'Science helps us understand nature.' }
        ]
      }
    ]
  };

  global.GAME_DATA = GAME_DATA;
})(window);
