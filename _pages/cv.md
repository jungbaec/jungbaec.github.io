---
layout: page
permalink: /cv/
title: CV
nav: true
nav_order: 2
cv_pdf: /assets/pdf/JungbaeChun_CV.pdf
---

<div class="cv-actions">
  <a class="btn btn-sm z-depth-0" href="{{ page.cv_pdf | relative_url }}" target="_blank" rel="noopener">
    <i class="fa-solid fa-file-pdf"></i> Download PDF
  </a>
</div>

<div class="cv-embed">
  <iframe src="{{ page.cv_pdf | relative_url }}#view=FitH" title="CV of Jungbae Chun" loading="lazy"></iframe>
</div>

<p class="cv-fallback">If the CV does not display above, <a href="{{ page.cv_pdf | relative_url }}" target="_blank" rel="noopener">open the PDF directly</a>.</p>
