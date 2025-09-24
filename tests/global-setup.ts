import { chromium, FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
  const { baseURL } = config.projects[0].use;
  
  console.log('🌐 Global setup: Checking production environment...');
  
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  try {
    // Check if the production site is accessible
    const response = await page.goto(baseURL!, { waitUntil: 'networkidle' });
    
    if (!response || !response.ok()) {
      throw new Error(`Production site not accessible: ${response?.status()}`);
    }
    
    console.log('✅ Production site is accessible');
    
    // Check for basic functionality
    await page.waitForSelector('h1', { timeout: 10000 });
    console.log('✅ Basic page structure is present');
    
    // Check for i18n functionality
    const title = await page.textContent('h1');
    if (title && title.length > 0) {
      console.log('✅ Content is loading properly');
    }
    
  } catch (error) {
    console.error('❌ Global setup failed:', error);
    throw error;
  } finally {
    await browser.close();
  }
}

export default globalSetup;
