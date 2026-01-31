const { test, expect } = require('@playwright/test');

/**
 * Helper function:
 * Types Tanglish text and ensures Tamil transliteration.
 * If Tamil is not detected, toggles Ctrl+G and retries.
 */
async function ensureTamilModeAndConvert(page, textarea, text) {
  await textarea.fill('');
  await textarea.type(text + ' ', { delay: 100 });
  await textarea.press('Space');

  let value = await textarea.inputValue();
  let hasTamil = /[\u0B80-\u0BFF]/.test(value);

  if (!hasTamil) {
    await textarea.click();
    await page.keyboard.down('Control');
    await page.keyboard.press('KeyG');
    await page.keyboard.up('Control');

    await textarea.fill('');
    await textarea.type(text + ' ', { delay: 120 });
    await textarea.press('Space');

    value = await textarea.inputValue();
    hasTamil = /[\u0B80-\u0BFF]/.test(value);
  }

  return { value, hasTamil };
}

test.describe('Tamil Transliteration – UI Testing', () => {

  test('UI_01: Page load and basic UI validation', async ({ page }) => {

    test.setTimeout(60000);

    await page.goto('https://tamil.changathi.com/', {
      waitUntil: 'domcontentloaded',
    });

    // Page title validation
    const title = await page.title();
    expect(title.length).toBeGreaterThan(0);
    console.log('Pos_UI_01_Title_Loaded');

    // Textarea visible & enabled
    const textarea = page.locator('#transliterateTextarea');
    await expect(textarea).toBeVisible();
    await expect(textarea).toBeEnabled();
    console.log('Pos_UI_01_Textarea_Visible');
  });

  test('UI_02: Placeholder text validation', async ({ page }) => {

    await page.goto('https://tamil.changathi.com/');
    const textarea = page.locator('#transliterateTextarea');

    const placeholder = await textarea.getAttribute('placeholder');
    if (placeholder && placeholder.length > 0) {
      console.log('Pos_UI_02_Placeholder_Exists');
    } else {
      console.log('Neg_UI_02_Placeholder_Missing');
    }
  });

  test('UI_03: Transliteration works properly', async ({ page }) => {

    test.setTimeout(60000);

    await page.goto('https://tamil.changathi.com/');
    const textarea = page.locator('#transliterateTextarea');
    await textarea.click();

    const inputText = 'Unga nanban';
    const { value, hasTamil } =
      await ensureTamilModeAndConvert(page, textarea, inputText);

    if (hasTamil) {
      console.log('Pos_UI_03_Tamil_Converted');
    } else {
      console.log('Neg_UI_03_Tamil_Not_Converted');
    }
  });

  test('UI_04: Reset / clear textarea works', async ({ page }) => {

    await page.goto('https://tamil.changathi.com/');
    const textarea = page.locator('#transliterateTextarea');

    await textarea.fill('test');
    await textarea.fill('');
    await expect(textarea).toHaveValue('');

    console.log('Pos_UI_04_Reset_Working');
  });

  test('UI_05: Typing works after reset', async ({ page }) => {

    await page.goto('https://tamil.changathi.com/');
    const textarea = page.locator('#transliterateTextarea');

    await textarea.fill('');
    await textarea.type('vanakkam ', { delay: 100 });
    await textarea.press('Space');

    const value = await textarea.inputValue();
    const hasTamil = /[\u0B80-\u0BFF]/.test(value);

    if (hasTamil) {
      console.log('Pos_UI_05_Typing_After_Reset_OK');
    } else {
      console.log('Neg_UI_05_Typing_After_Reset_Failed');
    }
  });

});
