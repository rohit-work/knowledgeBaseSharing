/* Browser regression test: npm install --no-save playwright && npx playwright install chromium
   Then node tools/test_study_tools.cjs. Set KB_CHROMIUM_PATH to use an existing Chromium. */
const { chromium } = require('playwright');
const { createServer } = require('node:http');
const { readFile, readdir } = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const server = createServer(async (req,res) => {
  try{
    const p=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
    if(!p.startsWith(root+path.sep))throw Error('invalid path');
    res.setHeader('Content-Type','text/html; charset=utf-8');
    res.end(await readFile(p));
  }catch{res.writeHead(404);res.end();}
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+server.address().port;
 let browser;
 try {
  const executablePath=process.env.KB_CHROMIUM_PATH;
  browser=await chromium.launch({headless:true,...(executablePath?{executablePath}:{}),args:['--no-sandbox','--disable-dev-shm-usage']});
  const context=await browser.newContext({viewport:{width:1440,height:930}});
  const page=await context.newPage(), errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const load=async url=>page.goto(base+'/'+url);
  await load('index.html');
  assert.equal(await page.locator('.doc-card').count(),8);
  assert.equal(await page.locator('#kb-overall-count').innerText(),'0 / 88 topics reviewed');
  await page.locator('#kb-search').fill('Proxy');
  await page.locator('.kb-search-result').first().waitFor();
  assert.match(await page.locator('.kb-search-result').first().innerText(),/Proxy/i);
  await page.locator('#kb-search-level').selectOption('3');
  assert.equal(await page.locator('.kb-search-result:has-text("Level 2")').count(),0);
  await page.locator('#kb-search-guide').selectOption('docs/java-spring-revision-v3.html');
  await page.locator('.kb-search-result').first().waitFor();
  assert.equal(await page.locator('.kb-search-result:not(:has-text("Spring Framework"))').count(),0);
  await page.locator('#kb-search').fill('zzzz-no-such-topic');
  await page.waitForFunction(()=>document.getElementById('kb-search-status').textContent.includes('No matching'));
  await page.locator('#kb-search').fill('');
  await page.waitForFunction(()=>document.getElementById('kb-results').children.length===0);
  await page.locator('#kb-search-guide').selectOption('');
  await page.locator('#kb-search-level').selectOption('');
  await page.locator('#kb-search').fill('CompletableFuture');
  await page.locator('.kb-search-result').first().waitFor();
  const href=await page.locator('.kb-search-result').first().getAttribute('href');
  await page.locator('.kb-search-result').first().click();
  assert(page.url().endsWith(href));
  await page.locator('#'+href.split('#')[1]).waitFor({state:'visible',timeout:10000});
  await page.locator('nav[data-l="2"] a').count();
  if(process.env.KB_SCREENSHOT_DIR){await load('index.html');await page.screenshot({path:path.join(process.env.KB_SCREENSHOT_DIR,'study-home.png'),fullPage:true});}
  const guides=(await readdir(path.join(root,'docs'))).filter(f=>f.endsWith('.html'));
  let total=0;
  for(const [index,f] of guides.entries()){
    await load('docs/'+f+'#L1-quick-revision');
    const rows=page.locator('.kb-recall-list > li');total+=await rows.count();
    const first=rows.first(), cue=first.locator('.kb-cue-text');
    assert(await cue.isVisible());
    await page.getByRole('button',{name:'Start active recall'}).click();
    assert.equal(await page.locator('.kb-cue-text:visible').count(),0);
    await first.getByRole('button',{name:'Reveal answer'}).click();
    assert(await cue.isVisible());
    await page.getByRole('button',{name:'Hide answers',exact:true}).click();
    assert(!(await cue.isVisible()));
    await page.getByRole('button',{name:'Exit active recall'}).click();
    assert(await cue.isVisible());
    await first.locator('.kb-topic-reviewed input').check();
    assert.match(await page.locator('.kb-study-count').innerText(),/^1 \/ /);
    await first.locator('.kb-save').click();
    assert.equal(await first.locator('.kb-save').innerText(),'Saved');
    await page.locator('.kb-study-filter input').check();
    assert(!(await first.isVisible()));
    await page.locator('.kb-study-filter input').uncheck();
    assert(await first.isVisible());
    await page.reload();
    assert(await first.locator('.kb-topic-reviewed input').isChecked());
    assert.equal(await first.locator('.kb-save').innerText(),'Saved');
    if(index===0 && process.env.KB_SCREENSHOT_DIR)await page.screenshot({path:path.join(process.env.KB_SCREENSHOT_DIR,'study-guide.png')});
    console.log(f+': recall, filtering, save and reload passed');
  }
  assert.equal(total,88);
  await load('index.html');
  assert.equal(await page.locator('#kb-overall-count').innerText(),'8 / 88 topics reviewed');
  await page.locator('#kb-saved-summary').click();
  assert.equal(await page.locator('.kb-saved-row').count(),8);
  await page.locator('.kb-saved-row button').first().click();
  assert.equal(await page.locator('.kb-saved-row').count(),7);
  assert.equal(await page.locator('#kb-saved-summary').innerText(),'Saved topics (7)');
  await page.setViewportSize({width:390,height:844});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(process.env.KB_SCREENSHOT_DIR)await page.screenshot({path:path.join(process.env.KB_SCREENSHOT_DIR,'study-mobile-home.png'),fullPage:true});
  await load('docs/java-threading-revision-v5.html#L1-quick-revision');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(process.env.KB_SCREENSHOT_DIR)await page.screenshot({path:path.join(process.env.KB_SCREENSHOT_DIR,'study-mobile-guide.png')});
  await page.emulateMedia({colorScheme:'dark'});
  await page.setViewportSize({width:1440,height:930});
  if(process.env.KB_SCREENSHOT_DIR)await page.screenshot({path:path.join(process.env.KB_SCREENSHOT_DIR,'study-dark-guide.png')});
  assert.deepEqual(errors,[]);
  // Storage write failures must keep in-page progress instead of silently undoing it.
  const blocked=await browser.newContext();
  await blocked.addInitScript(()=>{Storage.prototype.setItem=function(){throw new Error('Storage blocked');};});
  const restricted=await blocked.newPage();
  await restricted.goto(base+'/docs/java-threading-revision-v5.html#L1-quick-revision');
  await restricted.locator('.kb-topic-reviewed input').first().check();
  assert.match(await restricted.locator('.kb-study-count').innerText(),/^1 \/ /);
  assert(await restricted.locator('.kb-study-warning').isVisible());
  await restricted.locator('.kb-save').first().click();
  assert.equal(await restricted.locator('.kb-save').first().innerText(),'Saved');
  await blocked.close();
  console.log('Global search, 88 topics, 8 guides, persistence, bookmarks and mobile checks passed.');
 }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;server.close();});
