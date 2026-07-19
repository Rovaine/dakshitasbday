/**
 * DAKSHITA AND ARYAN - BIRTHDAY WEBSITE CONFIGURATION
 */

const CONFIG = {
    // -------------------------------------------------------------
    // 1. GENERAL & PERSONALIZATION
    // -------------------------------------------------------------
    recipientName: "Dakshita",
    senderName: "Aryan",
    relationshipStartDate: "2024-04-20T00:00:00", // April 20, 2024
    
    // -------------------------------------------------------------
    // 2. UNLOCK & SECURITY SETTINGS
    // -------------------------------------------------------------
    password: "200424",
    passwordHint: "Anniversary", // Password hint: Anniversary (200424)
    targetUnlockDate: "2026-07-20T00:00:00", 
    devBypassTimer: false, // Set to true for dev testing; false on birthday night!

    // -------------------------------------------------------------
    // 3. BACKGROUND MUSIC & SOUNDS
    // -------------------------------------------------------------
    bgmUrl: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3",
    bgmVolume: 0.3,

    // -------------------------------------------------------------
    // 4. CHIBI TEMPER METER ENGINE SETTINGS
    // -------------------------------------------------------------
    temperIncreasePerSecond: 1.5, 
    waffleCoolAmount: 35,

    chibiTiers: [
        {
            maxVal: 20,
            title: "0% Happy",
            dialog: "Everything's perfect! 💖",
            img: "images/chibi_char_0.png"
        },
        {
            maxVal: 45,
            title: "25% Getting Annoyed",
            dialog: "Hmm.. something's up. 🤨",
            img: "images/chibi_char_25.png"
        },
        {
            maxVal: 70,
            title: "50% Really Angry",
            dialog: "You better feed me soon. 😠",
            img: "images/chibi_char_50.png"
        },
        {
            maxVal: 88,
            title: "75% Very Angry",
            dialog: "Last warning! 💣",
            img: "images/chibi_char_75.png"
        },
        {
            maxVal: 99,
            title: "90% FURIOUS",
            dialog: "FEED ME NOW! 🚨",
            img: "images/chibi_char_90.png"
        },
        {
            maxVal: 100,
            title: "100% I'm DONE",
            dialog: "Ja rhi hu bye 😡💔",
            img: "images/chibi_char_100.png"
        }
    ],

    // -------------------------------------------------------------
    // 5. RANDOM TAB CLICK MICRO-MESSAGES
    // -------------------------------------------------------------
    tabClickQuotes: [
        "Aapki smile dekh ke mera pura din ban jata hai! 💖",
        "Thoda gussa chhod ke smile karo na cutie! 🌹",
        "Distance doesn't matter when you mean the world to me! ✈️❤️",
        "You are so beautiful, exactly the way you are! ✨",
        "Kitni bhi ladai ho jaye, ending hamesha hug se hi hogi! 🫂",
        "You deserve all the happiness in this world! 👑🥰",
        "Tumhari har ek baat mera dil jeet leti hai! 🎭",
        "Long distance in a relationship, but always together in my heart! 📞🌙",
        "Suno na! Tum duniya ki sabse pyari girlfriend ho! 🌟",
        "Aap pe haq sirf mera hai... smile hamesha rakhna! ❤️"
    ],

    // -------------------------------------------------------------
    // 6. LOADING SCREEN MESSAGES
    // -------------------------------------------------------------
    loadingMessages: [
        "Warming up waffles for Chibi Dakshita... 🧇",
        "Preparing authentic handwritten parchment letters... 💌",
        "Packing 23 reasons why you are so special...",
        "Writing letters of love and reassurance...",
        "Stocking up the coupon store with physical pastel coupons...",
        "Tuning our musical song poem playlist...",
        "Birthday magic for Dakshita is ready!"
    ],

    // -------------------------------------------------------------
    // 7. 23 REASONS WHY I LOVE YOU
    // -------------------------------------------------------------
    reasons: [
        { id: 1, title: "Your Breathtaking Smile", text: "Jab tum hasti ho na, toh sach mein mera poora din ban jata hai. That genuine spark in your eyes is pure magic." },
        { id: 2, title: "Your Gorgeous Heart", text: "You care so deeply about the people you love. Your empathy and warmth inspire me every day." },
        { id: 3, title: "How Beautiful You Are", text: "Whatever you think or feel in quiet moments, remember this: in my eyes, you are absolute perfection." },
        { id: 4, title: "You Are More Than Enough", text: "You are adequate, worthy, and deserving of every single good thing and all the happiness in this world." },
        { id: 5, title: "Late Night Conversations", text: "Long distance hone ke bawajood, our midnight talks bring us closer than anything else in the world." },
        { id: 6, title: "Your Warm Hugs", text: "Jab bhi hum milte hain aur tum mujhe tight hug karti ho, saare world ki tiredness khatam ho jaati hai." },
        { id: 7, title: "Your Adorable Laugh", text: "Hearing your genuine, sudden laugh is my absolute favorite sound in the universe." },
        { id: 8, title: "Your Playful Moods", text: "Even when your short fuse kicks in or you pout dramatically, you look impossibly cute to me." },
        { id: 9, title: "Our Inside Jokes", text: "Silly code words, weird nicknames, and random memes that only the two of us understand." },
        { id: 10, title: "How Safe I Feel With You", text: "Tumhare saath main completely true, goofy aur relaxed reh sakta hoon, no filter needed." },
        { id: 11, title: "Your Strength & Resilience", text: "Facing long distance and daily life with so much grace—you inspire me every single day." },
        { id: 12, title: "Your Expressive Eyes", text: "Tumhari aankhein bina bole hi sab batati hain—chahe pyaar ho ya thoda sa gussa!" },
        { id: 13, title: "Making Every Moment Fun", text: "Even a simple video call becomes the highlight of my day when I see your glowing face." },
        { id: 14, title: "Thoughtful Messages", text: "Subah uthte hi tumhara pyara sa text is the best energy booster in the morning." },
        { id: 15, title: "We Complete Each Other", text: "Tum thodi dramatic, main thoda calm... our bond is the most beautiful thing in my life." },
        { id: 16, title: "Incurable Silliness", text: "Not being afraid to act totally childish, crazy, and goofy when we are together." },
        { id: 17, title: "Your Voice Notes 🎧", text: "Listening to your sweet voice notes on loop whenever I miss you during the day." },
        { id: 18, title: "Unforgettable Memories", text: "Every single date, airport meetup, and hand-holding walk is saved in my core memories." },
        { id: 19, title: "Unconditional Support", text: "Sticking by my side through everything. You are my true soulmate." },
        { id: 20, title: "The Way You Say My Name", text: "Kisi aur ke muh se mera naam waisa nahi lagta jaisa tumhare kehne pe lagta hai." },
        { id: 21, title: "You Are My Home 🏡", text: "Kitni bhi doori ho, as long as I have you in my life, I feel completely at home." },
        { id: 22, title: "Patience With Me", text: "Mera lame humor aur silly jokes bardaasht karne ke liye tumhe 21 topon ki salaami!" },
        { id: 23, title: "Simply Being YOU ✨", text: "Because you are uniquely, wonderfully, lovingly Dakshita—aur main tumse bohot pyaar karta hoon!" }
    ],

    // -------------------------------------------------------------
    // 8. JAR OF "OPEN WHEN..." LETTERS
    // -------------------------------------------------------------
    openWhenLetters: [
        {
            id: "beauty_doubt",
            tag: "Open when you doubt your beauty 🌹",
            title: "You Are Breathtakingly Beautiful",
            content: "My dearest Dakshita,\n\nIf you ever look in the mirror and feel even a second of doubt, please stop right there. In my eyes, you are the most gorgeous person in this entire world. Not just because of your breathtaking smile and pretty eyes, but because of your soul, your kindness, and the way you light up any room you walk into.\n\nWhatever your mind might tell you on quiet days, remember that to me, you are absolute perfection. You don't need to change a single thing. I love you exactly as you are! ❤️"
        },
        {
            id: "worth",
            tag: "Open when you feel you aren't enough 🌟",
            title: "You Are Worthy Of Everything",
            content: "Hey my love,\n\nI am writing this to remind you of something very important: You are more than adequate. You are more than enough. You are worthy of all the love, happiness, respect, and magic this universe has to offer.\n\nNever let a tough day or a random thought make you feel like you aren't doing enough. Look at how far you've come, how much love you give, and how strong you are. I am so proud to be by your side. Wear your crown proudly! 👑"
        },
        {
            id: "angry",
            tag: "Open when you are feeling upset 😡",
            title: "Let Me Give You A Big Hug!",
            content: "Suno cutie pie! Agar kisi baat pe mood off hai ya gussa aa raha hai, toh pehle ek gehri saas lo. ❤️\n\nI know your fuse can be short sometimes, but that just means you care deeply! Take a moment, grab a glass of water, and call me right now. Main sab sunne ke liye tayyar hoon. I love you even when you're mad at me!"
        },
        {
            id: "ldr_miss",
            tag: "Open when the distance feels too hard ✈️💔",
            title: "Miles Away, But Right In My Heart",
            content: "Hey baby, I know long distance is tough sometimes. Screen ke doosri taraf dekh kar hug na kar paana hurts, I know.\n\nPar yaad rakhna, this distance is only temporary. Humare sapne aur humara pyaar permanent hai. Count the days, not the miles. Tumne jab pehli baar mera haath pakda tha, that feeling is still fresh in my heart. Deep breath lo baby, hum bohot jald saath me honge!"
        },
        {
            id: "sad",
            tag: "Open when you feel down 🥺",
            title: "A Big Warm Hug For You",
            content: "Hey my love, agar aaj ka din thoda heavy lag raha hai, toh please stay calm. Wish main wahan hota tumhe tight hug karne ke liye. Remember that bad days pass away, par mera pyaar hamesha waisa hi rahega. Take it easy, thoda rest karo. I love you so much!"
        },
        {
            id: "sleep",
            tag: "Open when you can't sleep at night 🌙",
            title: "Sweet Dreams & Bedtime Thoughts",
            content: "Neend nahi aa rahi? Blanket me cozy ho jao, phone side me rakho aur eyes close karo. Imagine hum ek quiet starry beach pe baithe hain, sun rahe hain waves ki aawaaz. Tera haath mere haath me hai. Soft breeze, zero worries. Dreamland me milte hain baby!"
        }
    ],

    // -------------------------------------------------------------
    // 9. CLEAN PHYSICAL PASTEL PAPER COUPON STORE (NO EMOJIS, NO TAGS)
    // -------------------------------------------------------------
    coupons: [
        {
            id: "c1",
            title: "Unlimited Bear Hugs",
            description: "Redeemable for a non-stop tight bear hug lasting as long as you want.",
            costHugs: 10,
            costKisses: 5
        },
        {
            id: "c2",
            title: "Win Any Argument Instant Pass",
            description: "Redeem when we disagree. I instantly admit defeat and say 'You were right, my love!'. No questions asked.",
            costHugs: 50,
            costKisses: 25
        },
        {
            id: "c3",
            title: "Late Night Flirty Call & Secret Wish",
            description: "A private late-night video call date with 100% flirty vibes & secret romantic wishes fulfilled.",
            costHugs: 40,
            costKisses: 50
        },
        {
            id: "c4",
            title: "Surprise Favorite Food Delivery",
            description: "Redeem anytime you are hungry—I will instantly order your favorite food to your doorstep!",
            costHugs: 30,
            costKisses: 20
        },
        {
            id: "c5",
            title: "Synchronized Movie Date Night",
            description: "We start the same movie at the exact same second on video call with popcorn!",
            costHugs: 20,
            costKisses: 15
        },
        {
            id: "c6",
            title: "Sensual Back & Shoulder Massage",
            description: "30-minute relaxing massage session with warm oil and romantic music on our next meetup.",
            costHugs: 45,
            costKisses: 35
        },
        {
            id: "c7",
            title: "Breakfast in Bed & Morning Hugs",
            description: "Redeemable during our next trip together. Hot coffee, pancakes, and morning cuddles delivered to bed!",
            costHugs: 35,
            costKisses: 25
        },
        {
            id: "c8",
            title: "Unlimited Forehead & Cheek Kisses",
            description: "Redeem for 50 non-stop forehead, cheek, and butterfly kisses.",
            costHugs: 25,
            costKisses: 40
        },
        {
            id: "c9",
            title: "You Pick The Date & Outfit Pass",
            description: "You choose where we go out for dinner, what movie we watch, and what I wear on our date!",
            costHugs: 30,
            costKisses: 20
        },
        {
            id: "c10",
            title: "100% Instant Forgiveness Token",
            description: "Redeem when you accidentally do something silly or get mad—instant 100% forgiveness granted!",
            costHugs: 60,
            costKisses: 30
        },
        {
            id: "c11",
            title: "Late Night Sweet Dessert Craving",
            description: "Redeemable anytime after 10 PM for your favorite ice cream or waffles delivered!",
            costHugs: 25,
            costKisses: 20
        },
        {
            id: "c12",
            title: "No-Questions-Asked All Night Call",
            description: "Redeem when you want to stay on call all night long until we fall asleep together.",
            costHugs: 40,
            costKisses: 30
        }
    ],

    // -------------------------------------------------------------
    // 10. LIVE RELATIONSHIP STATISTICS
    // -------------------------------------------------------------
    stats: [
        { title: "Days Loved", value: "Custom Live", suffix: "Days", icon: "💖", desc: "Calculated continuously from April 20, 2024" },
        { title: "Hugs Exchanged / Remaining", value: "∞", suffix: "Infinite", icon: "🫂", desc: "Infinite hugs waiting for you forever" },
        { title: "Late Night Calls", value: "500+", suffix: "Hours", icon: "📞", desc: "Spent sharing secrets under the moonlight" },
        { title: "Smile Moments", value: "10,000+", suffix: "Smiles", icon: "✨", desc: "And millions more to come" }
    ],

    // -------------------------------------------------------------
    // 11. HINDI YOUTUBE SONG POEM PLAYLIST
    // -------------------------------------------------------------
    youtubePlaylistLink: "https://youtube.com/playlist?list=PLVZkyDt0zyfc",
    youtubePlaylistId: "PLVZkyDt0zyfc",
    
    songPoem: [
        {
            title: "Dekha Ek Khwab Toh Yeh Silsile Hue",
            artist: "Lata Mangeshkar & Kishore Kumar",
            videoId: "3_W8ZpS0b7g",
            poemLine: "1. Dekha ek khwab toh yeh silsile hue..."
        },
        {
            title: "Tum Se Hi Din Hota Hai",
            artist: "Mohit Chauhan",
            videoId: "Vo3Vn5_85oY",
            poemLine: "2. Tum se hi din hota hai, shaam aati hai..."
        },
        {
            title: "Tera Ban Jaunga",
            artist: "Akhil Sachdeva & Tulsi Kumar",
            videoId: "qQ0tN-l-jV0",
            poemLine: "3. Main tera ban jaunga, bas ek baar keh ke toh dekho..."
        },
        {
            title: "Jab Tak Hai Jaan (Title Track)",
            artist: "Javed Ali & Shakthisree Gopalan",
            videoId: "v0_V_t56X00",
            poemLine: "4. Jab tak hai jaan, jab tak hai jaan... tumhe pyaar karenge!"
        },
        {
            title: "Subha Hone Na De (Funny Twist!)",
            artist: "Mika Singh & Pritam",
            videoId: "7wD5z4R314M",
            poemLine: "5. Aur subha hone na de, party chalne de! (Because we stay up talking all night)"
        },
        {
            title: "Kesariya Tera Ishq Hai Piya",
            artist: "Arijit Singh",
            videoId: "BddP6PYo2gs",
            poemLine: "6. Kesariya tera ishq hai piya, rang jaaun jo main haath lagaun..."
        },
        {
            title: "Apna Bana Le Piya",
            artist: "Arijit Singh & Sachin-Jigar",
            videoId: "ElZfdU54Cp8",
            poemLine: "7. Tu apna bana le mujhe, bas hamesha ke liye!"
        }
    ]
};
