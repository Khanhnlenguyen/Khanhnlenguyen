<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg">
    <img src="assets/header.svg" width="100%" alt="Nguyễn Lê Nguyên Khánh">
  </picture>
</h1>

I am Khanh, an undergraduate pursuing an engineering degree in Computer Science at the Industrial University of Ho Chi Minh City (IUH). My interests lie where the foundations of computing meet practical software and intelligent systems. I am currently studying AI models, natural language processing, computer vision, game development and software testing.

Looking ahead, I aim to earn a master's degree in Computer Science and build a career in teaching and research. I hope to contribute to computer science education while continuing to learn, investigate new ideas and develop practical applications.

## Research

**MeterReadAI: Segmenting and reading water meters with YOLO and CRNN**<br>
First author · SSRC 2026, the student research conference of the Faculty of Information Technology, IUH · **Excellent Presentation Award**<br>
[Paper (Vietnamese)](https://ssrc.fit.iuh.edu.vn/conf/article/view/500) · [Code](https://github.com/GiaThinh110605/MeterReadAI) · [Demo](https://huggingface.co/spaces/Thinh11062005/MeterReadAI) (sleeps when idle, press Restart to wake it)

Water meters are hard to read from a photo. The digits are small, the glass reflects light, and a wheel can stop halfway between two numbers. We split the task in two: YOLO11n-seg finds the digit window, then a CRNN reads the number inside it.

- **Data:** 57,939 images merged from three public datasets, used to compare seven segmentation models.
- **Cropped digits:** the CRNN reads the whole number correctly in 95.96% and 89.96% of cases on two test sets.
- **Full photo:** the integer part is right in 65.6–72.0% of 125 images, so in our app a person confirms every reading. Closing that gap is our next step.

## My projects

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/Khanhnlenguyen/EnjoyChemistry"><img src="assets/enjoychemistry.svg" width="100%" alt="Enjoy Chemistry: a horned boss dragon bursts out of the phone in augmented reality"></a>
      <h3><a href="https://github.com/Khanhnlenguyen/EnjoyChemistry">Enjoy Chemistry</a></h3>
      <p>An Android game that scans paper chemistry cards and stands the molecule on your desk in AR. Six ONNX models run on the phone, backed by a FastAPI server.</p>
      <p><b>Solo</b> · Unity 6, C#, PyTorch, FastAPI, Docker</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/Khanhnlenguyen/vietnamese-absa-language-apps"><img src="assets/review-scorer.svg" width="100%" alt="App Review Sentiment Analysis: a red pen underlines a Vietnamese review on the web page and writes the marks 5, ? and 2, beside a heat map of 20 apps"></a>
      <h3><a href="https://github.com/Khanhnlenguyen/vietnamese-absa-language-apps">App Review Sentiment Analysis</a></h3>
      <p>Scores lessons, app and cost in Vietnamese reviews, slang and emoji included, and underlines the words that moved each score. Its observatory tracks 622,000 reviews of 20 language apps and the 83,000 complaints among them.</p>
      <p><b>Team of 3</b> · PyTorch, ViSoBERT, scikit-learn, JavaScript<br><a href="https://khanhnlenguyen.github.io/vietnamese-absa-language-apps/">Live demo</a></p>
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
      <p><b>Team of 3</b> · YOLOv8, ONNX Runtime Web, JavaScript<br><a href="https://pcb-defect-detection.netlify.app/">Live demo</a></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/Khanhnlenguyen/llm-prompt-robustness"><img src="assets/llm-robustness.svg" width="100%" alt="LLM Prompt Robustness: a map of 400 attacks where 64 leaks fall to 10 and then 3 as two defences switch on"></a>
      <h3><a href="https://github.com/Khanhnlenguyen/llm-prompt-robustness">LLM Prompt Robustness</a></h3>
      <p>Attacks 8 language models with 50 adversarial prompts and scores what leaks. Adding an input guard and an output filter cut the recorded leaks from 64 to 3 out of 400.</p>
      <p><b>Team of 2</b> · Ollama, OpenRouter, LoRA, WebGPU<br><a href="https://llm-prompt-robustness.netlify.app/">Live demo</a></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/Khanhnlenguyen/vietnamese-toxic-comment-classification"><img src="assets/toxic-comments.svg" width="100%" alt="Toxic Comment Classification: comments pass a scanning gate and get stamped clean, spam, offensive or hate"></a>
      <h3><a href="https://github.com/Khanhnlenguyen/vietnamese-toxic-comment-classification">Toxic Comment Classification</a></h3>
      <p>Collected 58,561 comments from Google Play and YouTube, labelled them with an LLM, had two people re-check 500, and compared 7 models from TF-IDF to PhoBERT.</p>
      <p><b>Team of 3</b> · PyTorch, PhoBERT, XLM-RoBERTa, TextCNN</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/Khanhnlenguyen/gstar-bookstore"><img src="assets/gstar-bookstore.svg" width="100%" alt="G-STAR Bookstore: open books fly around two phones while the star mascot jumps"></a>
      <h3><a href="https://github.com/Khanhnlenguyen/gstar-bookstore">G-STAR Bookstore</a></h3>
      <p>An online bookshop with accent-free search, discount codes, order tracking and an admin area. A test has 12 buyers race for the last 3 copies to prove stock never oversells.</p>
      <p><b>Solo</b> · Next.js, React, TypeScript, PostgreSQL<br><a href="https://gstar-bookstore.vercel.app/">Live demo</a></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/Khanhnlenguyen/software-testing-qa-project"><img src="assets/moc-coffee-house.svg" width="100%" alt="Mộc Coffee House: a coffee bean cracks the phone screen, the connection drops, and the shop still keeps exactly one order"></a>
      <h3><a href="https://github.com/Khanhnlenguyen/software-testing-qa-project">Mộc Coffee House</a></h3>
      <p>A drinks-ordering site built to be tested: unit, API, end-to-end, accessibility and mutation tests, including a connection that drops right after the order is placed.</p>
      <p><b>Solo</b> · Node.js, Playwright, Stryker, axe-core, .NET</p>
    </td>
  </tr>
</table>

## Tools & Tech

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
    <img src="https://img.shields.io/badge/SQL_Server-E38C00?style=for-the-badge" height="25" alt="SQL Server">
    <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" height="25" alt="PostgreSQL">
    <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" height="25" alt="Docker">
    <img src="https://img.shields.io/badge/Playwright-E2574C?style=for-the-badge" height="25" alt="Playwright">
    </td>
  </tr>
</table>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/thanks-dark.svg">
    <img src="assets/thanks.svg" width="100%" alt="Thank You! You made it to the end.">
  </picture>
</p>

<p align="center">
  <img src="https://komarev.com/ghpvc/?username=Khanhnlenguyen&style=flat&color=007ec6" alt="Profile views">
</p>
