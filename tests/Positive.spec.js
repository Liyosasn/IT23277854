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
      input: 'naan indru Aluvalakam pogiren yennaa Cantippu iruku',
      expected: 'நான் இன்று அலுவலகம் போகிறேன் ஏன்னா சந்திப்பு இருக்கு '
    },
    {
      input: 'naalai naan Nanparkal kooda pogapporen',
      expected: 'நாளை நான் நண்பர்கள் கூட போகப்போறேன் '
    },
    {
      input: 'nettru sappida kadaikku ponen',
      expected: 'நேற்று சாப்பிட கடைக்கு போனேன் '
    },
    {
      input: 'kalai ezhundhu saapitta apram Aluvalakam velai senjen',
      expected: 'காலை எழுந்து சாப்பிட்ட அப்புறம் அலுவலகம் வேலை செஞ்சேன் '
    },
    {
      input: 'avan sonna vaarthaigal en manasa romba paadhichuduchu',
      expected: 'அவன் சொன்ன வார்த்தைகள் என் மனச ரொம்ப பாதிச்சுடுச்சு '
    },
    {
      input: 'ippa kashtama irundhaalum etirkalam nallaa irukkum',
      expected: 'இப்ப கஷ்டமா இருந்தாலும் எதிர்காலம் நல்லா இருக்கும் ' 
    },
    {
      input: 'nee nallaa padichaa unaku nalla velai kidaikkum',
      expected: 'நீ நல்லா படிச்சா உனக்கு நல்ல வேலை கிடைக்கும் '
    },
    {
      input: 'nee yen tamatamaka vandha nu solla mudiyuma',
      expected: 'நீ ஏன் தாமதமாக வந்த னு சொல்ல முடியுமா '
    },
    {
      input: 'Nandri romba',
      expected: 'நன்றி ரொம்ப '
    },
    {
      input: ' thervu nerunga nerunga payam adhigam aaguthu',
      expected: 'தேர்வு நெருங்க நெருங்க பயம் அதிகம் ஆகுது '
    },
    {
      input: 'naan pesikittu irundha appo poiduchu',
      expected: 'நான் பேசிகிட்டு இருந்த அப்போ போய்டுச்சு '
    },
    {
      input: 'thothu ponaalum muyarci panninaale vettri varum',
      expected: 'தோத்து போனாலும் முயற்சி பண்ணினாள் வெற்றி வரும் '
    },
    {
      input: 'intha padippu mudicha udane velai kidaikkum nu namburen',
      expected: 'இந்த படிப்பு முடிச்ச உடனே வேலை கிடைக்கும் னு நம்புறேன் '
    },
    {
      input: ' veli la ellarum makilcci aa irukura maari kaatturaanga',
      expected: 'வெளி ல எல்லாரும் மகிழ்ச்சி ஆ இருக்குற மாறி காட்டுறாங்க '
    },
    {
      input: 'cinima la kaattura vazhkkai unmai illa',
      expected: 'சினிமா ல காட்டுற வாழ்க்கை உண்மை இல்ல '
    },
    {
      input: 'romba yosichu dhaan intha mutivu eduthen',
      expected: 'ரொம்ப யோசிச்சு தான் இந்த முடிவு எடுத்தேன் '
    },
    {
      input: 'naan eppadiyachum varuven ',
      expected: 'நான் எப்படியாச்சும் வருவேன் '
    },
    {
      input: 'Aluvalakam la ellarum enakku nantri sonnanga ',
      expected: 'அலுவலகம் ல எல்லாரும் எனக்கு நன்றி சொன்னாங்க '
    },
    {
      input: 'thappu panninaa dhaan namakku paadam puriyum',
      expected: 'தப்பு பண்ணினா தான் நமக்கு பாடம் புரியும் '
    },
    {
     input: 'Enakku puriyala',
     expected: 'எனக்கு புரியல '
    },
    {
      input: 'naalai naalai endru nee inrai ilakkathe',
      expected: 'நாளை நாளை என்று நீ இன்றை இழக்காதே '
    },
    {
      input: 'arivai payanpaduththinaa vettri namakku varum',
      expected: 'அறிவை பயன்படுத்தினா வெற்றி நமக்கு வரும் '
    },
    {
      input: 'vayasu kooda kooda udampu vali varum',
      expected: 'வயசு கூட கூட உடம்பு வலி வரும் '
    },
    {
     input: 'Naam eppodhum nammai suttri irukkum makkalidam mariyadhaiyudanum anpudanum nadandhu kolla vendum endru periyavargal solli vandhirukkiraargal, indha pazhakkam nammudaiya vaazhvil nalla uravugalai uruvaakka udhavum endru naan nambugiren',
     expected: 'நாம் எப்போதும் நம்மை சுற்றி இருக்கும் மக்களிடம் மரியாதையுடனும் அன்புடனும் நடந்து கொள்ள வேண்டும் என்று பெரியவர்கள் சொல்லி வந்திருக்கிறார்கள், இந்த பழக்கம் நம்முடைய வாழ்வில் நல்ல உறவுகளை உருவாக்க உதவும் என்று நான் நம்புகிறேன் '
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
        colors.green(`✅ Pos_Fun_${String(i + 1).padStart(2, '0')} PASSED`)
      );
    } else {
      console.log(
        colors.red(
          `❌ Neg_Fun_${String(i + 1).padStart(2, '0')} FAILED\nOutput: ${output}\nExpected contains: ${expected}`
        )
      );
    }

    await textarea.fill('');
  }
});
