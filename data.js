// Database of Rhymes and Poems
const rhymesData = {
    en: [
        {
            id: 'en-1',
            title: 'Twinkle Twinkle Little Star',
            image: "C:\\Users\\Alzahab\\.gemini\\antigravity\\brain\\3f757748-97f2-4f3d-8e42-c8a53327d8fa\\twinkle_star_rhyme_1772018090353.png",
            video: "https://www.youtube.com/embed/yCjJyiqpAuU?rel=0",
            tags: ['Classic', 'Dreaming', 'Astronomy'],
            lyrics: `Twinkle, twinkle, little star,
How I wonder what you are!
Up above the world so high,
Like a diamond in the sky.

When the blazing sun is gone,
When he nothing shines upon,
Then you show your little light,
Twinkle, twinkle, all the night.`
        },
        {
            id: 'en-2',
            title: 'Sharing is Caring',
            image: "C:\\Users\\Alzahab\\.gemini\\antigravity\\brain\\3f757748-97f2-4f3d-8e42-c8a53327d8fa\\character_building_kid_1772018269049.png",
            video: "https://www.youtube.com/embed/96fq4YmYjzQ?rel=0",
            tags: ['Ethics', 'Character Building', 'Friendship'],
            lyrics: `Sharing is caring, this we know,
It helps our friendships bloom and grow.
Toys and treats, and smiles so bright,
Sharing makes everything feel right!

When I give a piece to you,
I feel happy, and you do too!
Let's share our toys, let's share our play,
And make some wonderful friends today!`
        },
        {
            id: 'en-3',
            title: 'The Wheels on the Bus',
            image: "C:\\Users\\Alzahab\\.gemini\\antigravity\\brain\\3f757748-97f2-4f3d-8e42-c8a53327d8fa\\wheels_bus_animated_1772021026619.png",
            video: "https://www.youtube.com/embed/e_04ZrNroTo?rel=0",
            tags: ['Animated', 'Classic', 'Fun'],
            lyrics: `The wheels on the bus go round and round,
Round and round, round and round.
The wheels on the bus go round and round,
All through the town!

The wipers on the bus go swish swish swish,
Swish swish swish, swish swish swish.
The wipers on the bus go swish swish swish,
All through the town!`
        },
        {
            id: 'en-4',
            title: 'Say Bismillah First',
            image: "C:\\Users\\Alzahab\\.gemini\\antigravity\\brain\\3f757748-97f2-4f3d-8e42-c8a53327d8fa\\bismillah_eating_kids_1772020442032.png",
            video: "https://www.youtube.com/embed/u07T1Elt-7A?rel=0",
            tags: ['Islamic', 'Manners', 'Eating'],
            lyrics: `Before I start to eat my food,
I sit up straight in a happy mood.
I wash my hands, so nice and clean,
The best manners you've ever seen!

I say "Bismillah" before I bite,
To thank Allah with all my might.
For yummy bread and milk so sweet,
It's wonderful to sit and eat!`
        },
        {
            id: 'en-5',
            title: 'I Love My Creator',
            image: "C:\\Users\\Alzahab\\.gemini\\antigravity\\brain\\3f757748-97f2-4f3d-8e42-c8a53327d8fa\\all_creatures_praise_1772020572386.png",
            video: "https://www.youtube.com/embed/1C42LItS0tE?rel=0",
            tags: ['Islamic', 'Nature', 'Gratitude'],
            lyrics: `Allah made the shining sun,
He made the moon and stars for fun.
He made the birds that fly so high,
He made the fluffy clouds go by.

Thank you Allah, for my eyes to see,
Thank you Allah, for loving me.
I will pray and try my best,
To be kind and pass every test.`
        }
    ],
    ur: [
        {
            id: 'ur-1',
            title: 'چاند ماموں',
            image: "C:\\Users\\Alzahab\\.gemini\\antigravity\\brain\\3f757748-97f2-4f3d-8e42-c8a53327d8fa\\moon_stars_urdu_1772018377503.png",
            video: "https://www.youtube.com/embed/jS16M0Y9P7c?rel=0",
            tags: ['Classic', 'Night Time'],
            lyrics: `چاند ماموں دور کے
پوئے پکائیں بور کے

آپ کھائیں تھالی میں
منے کو دیں پیالی میں

پیالی گئی ٹوٹ
منا گیا روٹھ`
        },
        {
            id: 'ur-2',
            title: 'اچھے بچے',
            image: "C:\\Users\\Alzahab\\.gemini\\antigravity\\brain\\3f757748-97f2-4f3d-8e42-c8a53327d8fa\\character_building_kid_1772018269049.png",
            video: "https://www.youtube.com/embed/k3sU9m3N0w8?rel=0",
            tags: ['Character Building', 'Manners'],
            lyrics: `اچھے بچے سنتے ہیں
بات بڑوں کی مانتے ہیں

صبح سویرے اٹھتے ہیں
وقت پہ سکول وہ جاتے ہیں

مل جل کر وہ رہتے ہیں
کبھی نہیں وہ لڑتے ہیں`
        },
        {
            id: 'ur-3',
            title: 'آلو میاں آلو میاں',
            image: "C:\\Users\\Alzahab\\.gemini\\antigravity\\brain\\3f757748-97f2-4f3d-8e42-c8a53327d8fa\\aloo_mian_1772021118650.png",
            video: "https://www.youtube.com/embed/Rzj7PZ0o1kE?rel=0",
            tags: ['Animated', 'Classic', 'Fun'],
            lyrics: `آلو میاں آلو میاں کہاں گئے تھے
سبزی کی ٹوکری میں سو رہے تھے

بینگن نے لات ماری رو رہے تھے
گاجر نے پیار کیا ہنس رہے تھے

مٹر نے کچوکا مارا کود رہے تھے
دھنیے نے گال چوما مسکرا رہے تھے`
        },
        {
            id: 'ur-4',
            title: 'بسم اللہ پڑھ کر کھانا',
            image: "C:\\Users\\Alzahab\\.gemini\\antigravity\\brain\\3f757748-97f2-4f3d-8e42-c8a53327d8fa\\bismillah_eating_kids_1772020442032.png",
            video: "https://www.youtube.com/embed/Y87Y89A7eJw?rel=0",
            tags: ['Islamic', 'Manners', 'Eating'],
            lyrics: `بسم اللہ پڑھ کر کھایا کر
ہر کام سے پہلے سنایا کر

اللہ دے گا اس میں برکت
ہوگی دور ہر ایک زحمت

دائیں ہاتھ سے کھانا تم
پانی بیٹھ کے پینا تم`
        },
        {
            id: 'ur-5',
            title: 'اللہ کتنی شان والا ہے',
            image: "C:\\Users\\Alzahab\\.gemini\\antigravity\\brain\\3f757748-97f2-4f3d-8e42-c8a53327d8fa\\all_creatures_praise_1772020572386.png",
            video: "https://www.youtube.com/embed/4_3d-4Ew3xM?rel=0",
            tags: ['Islamic', 'Nature', 'Praise'],
            lyrics: `اللہ کتنی شان والا ہے
اس نے سب کچھ ہی بنا ڈالا ہے

چاند ، تارے، زمین اور آسمان
یہ پہاڑ، ندیاں اور سارا جہان

شکر ہے اس کا، ہم کو سب کچھ دیا
پیارا دل اور سچا رستہ دیا`
        }
    ]
};
