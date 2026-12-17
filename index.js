const mockData = window.globalMockData;

const createBlankPage = () => {
  const el = document.createElement("div");
  el.classList.add("page-container");
  el.innerHTML = `
    <div class="header">
      <div class="section"></div>
    </div>
    <div class="content"></div>
    <div class="footer">
      <div>
        <a href="" class="hostname"></a>
      </div>
      <div class="page-num"></div>
    </div>
  `;
  return el;
};

window.joppInit = async (opts) => {
  console.log(opts);
  let isPreview = false
  if (!opts) {
    opts = mockData;
    isPreview = true
  }
  const { pdfInfo, documentInfo } = opts;
  const { pages, width, height, margin } = pdfInfo;
  const { title, url, hostname } = documentInfo;

  const tocPages = pages.filter((page) => page.type === "toc");
  const contentPages = pages.filter((page) => page.type === "content");
  const totalTocPage = tocPages.length;
  const totalContentPage = contentPages.length;

  const rootEl = document.documentElement;
  rootEl.style.setProperty("--marginTop", margin.top + "px");
  rootEl.style.setProperty("--marginRight", margin.right + "px");
  rootEl.style.setProperty("--marginBottom", margin.bottom + "px");
  rootEl.style.setProperty("--marginLeft", margin.left + "px");
  rootEl.style.setProperty("--width", width + "px");
  rootEl.style.setProperty("--height", height + "px");
  if (!isPreview) {
    rootEl.classList.remove('preview')
  }
  document.querySelectorAll(".page-container").forEach((el) => el.remove());

  const pagesEl = document.createElement("div");
  pagesEl.classList.add(".pages-container");

  let contentPageNum = 0;
  let tocPageNum = 0;
  pages.forEach((page, _index) => {
    const pageEl = createBlankPage();
    switch (page.type) {
      case "toc": {
        tocPageNum++;
        pageEl.classList.add("toc-page-container");
        pageEl.innerHTML = "";
        pagesEl.append(pageEl);
        break;
      }
      case "content": {
        contentPageNum++;
        pageEl.classList.add("content-page-container");
        const sectionEl = pageEl.querySelector(".section");
        const pageNumEl = pageEl.querySelector(".page-num");
        const hostnameEl = pageEl.querySelector(".hostname");
        sectionEl.innerText = page.section2;
        hostnameEl.innerText = hostname;
        hostnameEl.href = url;
        pageNumEl.innerText = `${contentPageNum}/${totalContentPage}`;
        pagesEl.append(pageEl);
        break;
      }
      default: {
        pageEl.classList.add("other-page-container");
        pageEl.innerHTML = "";
        pagesEl.append(pageEl);
        break;
      }
    }
  });
  document.body.append(pagesEl);
};

joppInit();
