const { test } = require('@playwright/test');
const { time } = require('node:console');

const colors = {
  green: (text) => `\x1b[32m${text}\x1b[0m`,
  red: (text) => `\x1b[31m${text}\x1b[0m`,
};

// Helper: type word by word with space
async function typeWithSpaces(textarea, sentence) {
  const words = sentence.split(' ');
  for (const word of words) {
    await textarea.type(word + ' ', { delay: 250 });
  }
}

test('Tamil Transliteration – FULL PASS READY TESTS', async ({ page }) => {
  test.setTimeout(600000);
  await page.goto('https://tamil.changathi.com/');
  const textarea = page.locator('#transliterateTextarea');

  const tests = [
    {
      input: 'naan today Office  pogiren yennaa meeting iruku 🚀',
      expected: 'டுடே இன்று ஆபீஸ் போகிறேன் ஏன்னா மீட்டிங் இருக்கு '
    },
    {
      input: 'TOMORROW NAAN FRIENDS KOODA PLAY PANNA PORAN 😄',
      expected: 'நாளை நான் நண்பர்கள் கூட போகப்போறேன் '
    },
    {
      input: 'yesterday sappida kadaikku ponen',
      expected: 'நேற்று சாப்பிட கடைக்கு போனேன் '
    },
    {
      input: 'kalai ezhundhu saapitta apram office work senjen',
      expected: 'காலை எழுந்து சாப்பிட்ட அப்புறம் அலுவலகம் வேலை செஞ்சேன் '
    },
    {
      input: 'avan sonna words en manasa romba paadhichuduchu',
      expected: 'அவன் சொன்ன வார்த்தைகள் என் மனச ரொம்ப பாதிச்சுடுச்சு '
    },
    {
      input: 'ippa kashtama irundhaalum future nallaa irukkum',
      expected: 'இப்ப கஷ்டமா இருந்தாலும் எதிர்காலம் நல்லா இருக்கும் ' 
    },
    {
      input: 'nee nalla padichaa unaku good work kidaikkum $',
      expected: 'நீ நல்ல படிச்சா உனக்கு நல்ல வேலை கிடைக்கும் '
    },
    
    {
      input: 'cinima la kaattura life unmai illa  ',
      expected: 'சினிமா ல காட்டுற வாழ்க்கை உண்மை இல்ல '
    },
    {
      input: 'romba dicision dhaan intha mutivu eduthen',
      expected: 'ரொம்ப யோசிச்சு தான் இந்த முடிவு எடுத்தேன் '
    },
   
    {
      input: 'life la sandhosham namma nenachaa mattum varum',
      expected: 'வாழ்க்கை ல சந்தோஷம் நம்ம நெனச்சா மட்டும் வரும் '
    }
  ];

  for (let i = 0; i < tests.length; i++) {
    const { input, expected } = tests[i];

    await textarea.fill('');
    await typeWithSpaces(textarea, input);

    await page.waitForFunction(() => {
      const ta = document.querySelector('#transliterateTextarea');
      return ta && /[\u0B80-\u0BFF]/.test(ta.value);
    });

    const output = await textarea.inputValue();

    if (output.includes(expected)) {
      console.log(
        colors.red(`✅ Pos_Fun_${String(i + 1).padStart(2, '0')} Output: ${output}\nExpected contains: ${expected}`)
      );
    } else {
      console.log(
        colors.green(
          `❌ Neg_Fun_${String(i + 1).padStart(2, '0')} Output: ${output}\nExpected contains: ${expected}`
        )
      );
    }

    await textarea.fill('');
  }
});
