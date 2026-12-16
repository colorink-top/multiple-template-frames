const pages = [
    {
        "head1": "Just One Page PDF",
        "head2": "Single page PDF",
        "head3": "",
        "head4": "",
        "head5": "",
        "head6": "",
        "type": "content",
        "section1": "Just One Page PDF",
        "section2": "Single page PDF",
        "section3": "",
        "section4": "",
        "section5": "",
        "section6": ""
    },
    {
        "head1": "Article print",
        "head2": "",
        "head3": "",
        "head4": "",
        "head5": "",
        "head6": "",
        "type": "content",
        "section1": "Article print",
        "section2": "",
        "section3": "",
        "section4": "",
        "section5": "",
        "section6": ""
    },
    {
        "head1": "Custom template",
        "head2": "Single page PDF",
        "head3": "Front cover template",
        "head4": "",
        "head5": "",
        "head6": "",
        "type": "content",
        "section1": "Custom template",
        "section2": "Single page PDF",
        "section3": "Front cover template",
        "section4": "",
        "section5": "",
        "section6": ""
    }
]

const title = "Just One Page PDF(an awesome web page to PDF tool)"

const pdfInfo = {
  pages,
  margin: {
    top: 60,
    right: 60,
    bottom: 60,
    left: 60
  },
  "height": 1123.1875,
  "width": 796.796875
}

const documentInfo = {
  title: 'Just One Page PDF',
  url: 'https://www.colorink.top/test.html',
  origin: 'https://www.colorink.top',
  hostname: 'colorink.top'
}

window.globalMockData = {
  pdfInfo,
  documentInfo
}
