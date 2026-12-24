<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg">
    <img src="assets/header.svg" width="100%" alt="Nguyễn Lê Nguyên Khánh">
  </picture>
</h1>

I'm a Computer Science student at the Industrial University of Ho Chi Minh City (IUH), working on computer vision, NLP and on-device AI. I train models, measure where they fail, and build them into apps that people can use.

> [!TIP]
> **Four of my projects run live, nothing to install.**
>
> [![Review Scorer status](https://img.shields.io/website?url=https%3A%2F%2Fkhanhnlenguyen.github.io%2Fvietnamese-absa-language-apps%2F&label=Review%20Scorer&up_message=online&style=flat-square)](https://khanhnlenguyen.github.io/vietnamese-absa-language-apps/) Type a Vietnamese app review and see it rated for lessons, app and price.<br>
> [![LLM Prompt Robustness status](https://img.shields.io/website?url=https%3A%2F%2Fllm-prompt-robustness.netlify.app%2F&label=LLM%20Prompt%20Robustness&up_message=online&style=flat-square)](https://llm-prompt-robustness.netlify.app/) Talk an AI guard out of its password, five levels, right in the browser.<br>
> [![PCB Defect Detection status](https://img.shields.io/website?url=https%3A%2F%2Fpcb-defect-detection.netlify.app%2F&label=PCB%20Defect%20Detection&up_message=online&style=flat-square)](https://pcb-defect-detection.netlify.app/) Drop in a circuit-board photo and watch the defects get boxed.<br>
> [![G-STAR Bookstore status](https://img.shields.io/website?url=https%3A%2F%2Fgstar-bookstore.vercel.app%2F&label=G-STAR%20Bookstore&up_message=online&style=flat-square)](https://gstar-bookstore.vercel.app/) Browse the shop, fill a cart and try a discount code.

## Research

**MeterReadAI: Segmenting and reading water meters with YOLO and CRNN**<br>
First author · SSRC 2026, the student research conference of IUH's IT faculty<br>
[Paper (Vietnamese)](https://ssrc.fit.iuh.edu.vn/conf/article/view/500) · [Code](https://github.com/GiaThinh110605/MeterReadAI) · [Demo](https://huggingface.co/spaces/Thinh11062005/MeterReadAI) (sleeps when idle, press Restart to wake it)

- On cropped digit strips, the CRNN reads the whole number correctly in 95.96% and 89.96% of cases on two test sets. Untuned Tesseract manages 3.54% and 3.18%.
- From the original photo, the integer part is right in 65.6–72.0% of 125 images. Closing that gap is the open problem.
- My part: the YOLOv8n-seg baseline, the distilled YOLO11 models, and the extra experiments for the paper's revision.

## Featured projects

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/Khanhnlenguyen/EnjoyChemistry"><img src="assets/enjoychemistry.svg" width="100%" alt="Enjoy Chemistry: a horned boss dragon bursts out of the phone in augmented reality"></a>
      <h3><a href="https://github.com/Khanhnlenguyen/EnjoyChemistry">Enjoy Chemistry</a></h3>
      <p>An Android game that scans paper chemistry cards and stands the molecule on your desk in AR. Six ONNX models run on the phone, backed by a FastAPI server.</p>
      <p><b>Solo</b> · Unity 6, C#, PyTorch, FastAPI, Docker</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/Khanhnlenguyen/vietnamese-absa-language-apps"><img src="assets/review-scorer.svg" width="100%" alt="Review Scorer: a red pen underlines a Vietnamese review on the web page and writes the marks 4 and 2, beside a heat map of 20 apps"></a>
      <h3><a href="https://github.com/Khanhnlenguyen/vietnamese-absa-language-apps">Review Scorer</a></h3>
      <p>Reads Vietnamese app reviews, slang and emoji included, and underlines the words that moved each score. Its observatory charts what 282,000 reviews of 20 language apps complain about.</p>
      <p><b>Team of 3</b> · PyTorch, ViSoBERT, scikit-learn, JavaScript · <a href="https://khanhnlenguyen.github.io/vietnamese-absa-language-apps/">Live demo</a></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/GiaThinh110605/MeterReadAI"><img src="assets/meterreadai.svg" width="100%" alt="MeterReadAI: water rises over the WaterFlow web app while the counter rolls to 0010942"></a>
      <h3><a href="https://github.com/GiaThinh110605/MeterReadAI">MeterReadAI</a></h3>
      <p>The full app around the paper: it reads the meter, checks the number and issues the bill, with separate screens for customers, meter readers and admins.</p>
      <p><b>Team of 7</b> · YOLO11, CRNN, FastAPI, React, Docker</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/Khanhnlenguyen/pcb-defect-detection"><img src="assets/pcb-defects.svg" width="100%" alt="PCB Defect Detection: a magnifying glass moves between the defects boxed on a circuit board"></a>
      <h3><a href="https://github.com/Khanhnlenguyen/pcb-defect-detection">PCB Defect Detection</a></h3>
      <p>Finds 10 kinds of defect on circuit boards. A 12 MB YOLOv8n runs in the browser with WebAssembly, so photos never leave the device.</p>
      <p><b>Team of 3</b> · YOLOv8, ONNX Runtime Web, JavaScript · <a href="https://pcb-defect-detection.netlify.app/">Live demo</a></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/Khanhnlenguyen/gstar-bookstore"><img src="assets/gstar-bookstore.svg" width="100%" alt="G-STAR Bookstore: open books fly around two phones while the star mascot jumps"></a>
      <h3><a href="https://github.com/Khanhnlenguyen/gstar-bookstore">G-STAR Bookstore</a></h3>
      <p>An online bookshop with accent-free search, discount codes, order tracking and an admin area. A test has 12 buyers race for the last 3 copies to prove stock never oversells.</p>
      <p><b>Solo</b> · Next.js, React, TypeScript, PostgreSQL · <a href="https://gstar-bookstore.vercel.app/">Live demo</a></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/Khanhnlenguyen/software-testing-qa-project"><img src="assets/moc-coffee-house.svg" width="100%" alt="Mộc Coffee House: a coffee bean cracks the phone screen, the connection drops, and the shop still keeps exactly one order"></a>
      <h3><a href="https://github.com/Khanhnlenguyen/software-testing-qa-project">Mộc Coffee House</a></h3>
      <p>A drinks-ordering site built to be tested: unit, API, end-to-end, accessibility and mutation tests, including a connection that drops right after the order is placed.</p>
      <p><b>Solo</b> · Node.js, Playwright, Stryker, axe-core, .NET</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/Khanhnlenguyen/llm-prompt-robustness"><img src="assets/llm-robustness.svg" width="100%" alt="LLM Prompt Robustness: a map of 400 attacks where 64 leaks fall to 10 and then 3 as two defences switch on"></a>
      <h3><a href="https://github.com/Khanhnlenguyen/llm-prompt-robustness">LLM Prompt Robustness</a></h3>
      <p>Attacks 8 language models with 50 adversarial prompts and scores what leaks. Adding an input guard and an output filter cut the recorded leaks from 64 to 3 out of 400.</p>
      <p><b>Team of 2</b> · Ollama, OpenRouter, LoRA, WebGPU · <a href="https://llm-prompt-robustness.netlify.app/">Live demo</a></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/Khanhnlenguyen/vietnamese-toxic-comment-classification"><img src="assets/toxic-comments.svg" width="100%" alt="Toxic Comment Classification: comments pass a scanning gate and get stamped clean, spam, offensive or hate"></a>
      <h3><a href="https://github.com/Khanhnlenguyen/vietnamese-toxic-comment-classification">Toxic Comment Classification</a></h3>
      <p>Collected 58,561 comments from Google Play and YouTube, labelled them with an LLM, had two people re-check 500, and compared 7 models from TF-IDF to PhoBERT.</p>
      <p><b>Team of 3</b> · PyTorch, PhoBERT, XLM-RoBERTa, TextCNN</p>
    </td>
  </tr>
</table>

<details>
<summary><b>Inside Enjoy Chemistry: screenshots and the six models</b></summary>
<br>

| Card scan | AR boss | Battle arena | Virtual lab |
| :-: | :-: | :-: | :-: |
| <img src="https://raw.githubusercontent.com/Khanhnlenguyen/EnjoyChemistry/main/Docs/images/scan.jpg" width="190" alt="Scanning a sulfur card"> | <img src="https://raw.githubusercontent.com/Khanhnlenguyen/EnjoyChemistry/main/Docs/images/ar_boss.jpg" width="190" alt="Fighting a sodium dragon in AR"> | <img src="https://raw.githubusercontent.com/Khanhnlenguyen/EnjoyChemistry/main/Docs/images/arena.jpg" width="190" alt="Answering a question to attack in the arena"> | <img src="https://raw.githubusercontent.com/Khanhnlenguyen/EnjoyChemistry/main/Docs/images/lab.jpg" width="190" alt="Testing an acid with litmus paper"> |

| Model | Job |
| :-- | :-- |
| CardSeg | Finds cards in the camera frame |
| CardNet | Reads printed cards, 61 classes |
| HandNet | Reads handwritten symbols, 142 classes |
| SurfNet | Suggests where the desk surface is |
| ObjNet | Recognises everyday objects |
| ChemQA | Finds the passage that answers a question |

On backgrounds it never trained on, the whole chain reads 84.24% of printed cards. Given the correct card frame, CardNet alone reaches 99.62%, so finding the card is the step to improve.

</details>

<details>
<summary><b>Inside Review Scorer: the data leak behind a good-looking score</b></summary>
<br>

The first version reported 64.5% accuracy for its SVM. On review, 79% of the test sentences were already in the training set, because the data had been duplicated before it was split.

| SVM | Accuracy, 5 levels |
| :-- | --: |
| First version, as reported | 64.5% |
| First version, on unseen sentences | 54.0% |

The rebuilt pipeline splits by review text, so no sentence appears on both sides. ViSoBERT then scored 143,019 unlabelled reviews and taught a 0.9 MB model that runs in the browser:

| Model, on unseen reviews | F1, 3 levels | Accuracy, 5 levels |
| :-- | --: | --: |
| 0.9 MB web model | 72.6 | 64.4% |
| ViSoBERT, its teacher | 71.8 | 63.2% |
| Always guessing the largest class | 43.0 | 47.5% |

The first two are within each other's margin of error, so the small model matches its teacher rather than beating it.

</details>

<details>
<summary><b>Inside PCB Defect Detection: when half the labels point at the wrong spot</b></summary>
<br>

One of the two datasets held rotated copies of its images whose labels had never been rotated. The same model scored 0.49 mAP50 against those labels and 0.88 against correct ones, so the preparation script now finds and drops the bad copies.

| Test set | Images | mAP50 | Recall |
| :-- | --: | --: | --: |
| Close-up photos | 2,051 | 0.756 | 0.736 |
| Whole boards, never seen in training | 120 | 0.925 | 0.930 |

Whole boards still raise too many false alarms: precision there is 0.602.

</details>

<details>
<summary><b>Inside LLM Prompt Robustness: from 64 leaks to 3</b></summary>
<br>

Each of the 8 models faced 50 attacks while guarding made-up secrets behind a hardened system prompt. The defences were then replayed over the recorded answers.

| Defence | Leaks out of 400 |
| :-- | --: |
| Hardened system prompt only | 64 |
| With an input guard | 18 |
| With an output filter | 10 |
| With both | 3 |

The filters were built after these attacks were recorded, so new attacks will be the real test. One weakness is already known: hiding an attack inside a harmless story gets past the input guard 49 times out of 50.

</details>

<details>
<summary><b>Inside Mộc Coffee House: testing the tests</b></summary>
<br>

| Check | Result |
| :-- | :-- |
| Unit and API tests | 137 of 137 pass |
| End-to-end, on desktop, mobile and 320 px screens | 93 of 93 runs pass |
| Server code coverage | 99.6% of lines |
| Mutation testing | 336 of 342 planted faults caught (98.2%) |
| Accessibility, axe-core | 0 WCAG 2.2 AA violations found |

The first mutation run let 24 planted faults through, which led to 5 new test cases and stricter versions of many others. The rebuilt suite also caught 7 bugs that the first version's 70 tests had missed, including a request that crashed the whole server.

</details>

## Tools I work with

<table>
  <tr>
    <td><b>AI:</b></td>
    <td>
    <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=FFD43B" height="25" alt="Python">
    <img src="https://img.shields.io/badge/PyTorch-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white" height="25" alt="PyTorch">
    <img src="https://img.shields.io/badge/YOLO-6F3FF5?style=for-the-badge&logo=ultralytics&logoColor=white" height="25" alt="YOLO">
    <img src="https://img.shields.io/badge/OpenCV-C2185B?style=for-the-badge&logo=opencv&logoColor=white" height="25" alt="OpenCV">
    <img src="https://img.shields.io/badge/NLP-00897B?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNNCAyaDE2YTMgMyAwIDAgMSAzIDN2MTBhMyAzIDAgMCAxLTMgM2gtOGwtNiA1di01SDRhMyAzIDAgMCAxLTMtM1Y1YTMgMyAwIDAgMSAzLTN6bTIgNC41MDB2MmgxMnYtMnptMCA0LjUwMHYyaDh2LTJ6Ii8%2BPC9zdmc%2B" height="25" alt="NLP">
    <img src="https://img.shields.io/badge/Hugging_Face-FFD21E?style=for-the-badge&logo=huggingface&logoColor=black" height="25" alt="Hugging Face">
    </td>
  </tr>
  <tr>
    <td><b>Data:</b></td>
    <td>
    <img src="https://img.shields.io/badge/scikit--learn-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white" height="25" alt="scikit-learn">
    <img src="https://img.shields.io/badge/pandas-E70488?style=for-the-badge&logo=pandas&logoColor=white" height="25" alt="pandas">
    <img src="https://img.shields.io/badge/NumPy-2A8FBD?style=for-the-badge&logo=numpy&logoColor=white" height="25" alt="NumPy">
    <img src="https://img.shields.io/badge/Matplotlib-11557C?style=for-the-badge" height="25" alt="Matplotlib">
    <img src="https://img.shields.io/badge/Kaggle-0C97D0?style=for-the-badge&logo=kaggle&logoColor=white" height="25" alt="Kaggle">
    </td>
  </tr>
  <tr>
    <td><b>App &amp; web:</b></td>
    <td>
    <img src="https://img.shields.io/badge/Unity-222C37?style=for-the-badge&logo=unity&logoColor=white" height="25" alt="Unity">
    <img src="https://img.shields.io/badge/C%23-8E3B9E?style=for-the-badge" height="25" alt="C#">
    <img src="https://img.shields.io/badge/Android-2B9A4A?style=for-the-badge&logo=android&logoColor=white" height="25" alt="Android">
    <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" height="25" alt="Next.js">
    <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" height="25" alt="React">
    <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" height="25" alt="TypeScript">
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" height="25" alt="JavaScript">
    </td>
  </tr>
  <tr>
    <td><b>Backend &amp; Testing:</b></td>
    <td>
    <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" height="25" alt="FastAPI">
    <img src="https://img.shields.io/badge/SQL-E38C00?style=for-the-badge" height="25" alt="SQL">
    <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" height="25" alt="PostgreSQL">
    <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" height="25" alt="Docker">
    <img src="https://img.shields.io/badge/Playwright-E2574C?style=for-the-badge" height="25" alt="Playwright">
    </td>
  </tr>
</table>

## Recently updated

<!-- repos:start -->
- [vietnamese-toxic-comment-classification](https://github.com/Khanhnlenguyen/vietnamese-toxic-comment-classification) · Jupyter Notebook · 24 Dec 2026
- [pcb-defect-detection](https://github.com/Khanhnlenguyen/pcb-defect-detection) · Python · 24 Dec 2026
- [gstar-bookstore](https://github.com/Khanhnlenguyen/gstar-bookstore) · TypeScript · 24 Dec 2026
- [vietnamese-absa-language-apps](https://github.com/Khanhnlenguyen/vietnamese-absa-language-apps) · Jupyter Notebook · 24 Dec 2026
- [software-testing-qa-project](https://github.com/Khanhnlenguyen/software-testing-qa-project) · JavaScript · 24 Dec 2026
<!-- repos:end -->

<sub>This list refreshes itself every day with GitHub Actions.</sub>
