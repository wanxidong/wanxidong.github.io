---
permalink: /
title: "About Me"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% include base_path %}

I am a first-year M.S.E. student in Robotics at the GRASP Lab, **University of Pennsylvania**. I received my B.Eng. in Computer Science and Technology from the **Southern University of Science and Technology (SUSTech)**, where I was in the Turing Class honors program.

My research interests lie in **embodied AI and robot learning**, with a current focus on **Vision-Language-Action (VLA) models**, **World Action Models (WAM)**, and **agentic robotics**.

Previously, I was fortunate to work with Prof. Mingyu Ding at UNC Chapel Hill, Prof. Yao Mu at Shanghai Jiao Tong University, and Prof. Feng Zheng at SUSTech.

<div class="contact-row">
  <span class="contact-email"><i class="fas fa-envelope" aria-hidden="true"></i> wxdong [at] engineering [dot] upenn [dot] edu</span>
</div>

## News

<!-- Each item: <span class="news-date">YYYY.MM</span> then the text. Newest first. -->
- <span class="news-date">2026.10</span> **DenseReward** was accepted to the **Oopsie Workshop @ CoRL 2026**.
- <span class="news-date">2026.08</span> Started my M.S.E. in Robotics at the University of Pennsylvania.
- <span class="news-date">2026.06</span> **R3DP** was accepted to **ECCV 2026** as an <span class="pub-award">Oral</span> presentation!
- <span class="news-date">2026.06</span> Graduated from SUSTech with a B.Eng. in Computer Science and Technology.
- <span class="news-date">2026.04</span> Joined **GALAXEA** as a Robotics Engineer Intern.
- <span class="news-date">2025.10</span> Won **1st place** in Track 2 (Human Skeleton Generation) of the **Jittor AI Challenge 2025**.
- <span class="news-date">2025.10</span> **LLplace** was presented at **IROS 2025**.
- <span class="news-date">2025.06</span> Co-organized the **RoboTwin Dual-Arm Collaboration Challenge** at the CVPR 2025 MEIS Workshop.
{: .news-list}

## Publications

<p class="pub-note">* equal contribution</p>

{% assign pubs = site.publications | sort: "order" %}
<div class="home-pubs">
{%- for pub in pubs %}
  {%- assign pub_link = pub.projecturl | default: pub.paperurl %}
  {%- assign teaser_ext = pub.teaser | split: "." | last | downcase %}
  <div class="home-pub{% if pub.cofirst %} home-pub--cofirst{% endif %}">
    <div class="home-pub__media{% if pub.teaser_padded %} home-pub__media--padded{% endif %}">
      {%- if pub_link %}<a href="{{ pub_link }}" tabindex="-1" aria-hidden="true">{% endif %}
      {%- if pub.teaser == nil %}
        <div class="home-pub__placeholder">{{ pub.title | split: ":" | first }}</div>
      {%- elsif teaser_ext == "mp4" or teaser_ext == "webm" %}
        <video src="{{ base_path }}/images/publications/{{ pub.teaser }}" autoplay loop muted playsinline preload="metadata"></video>
      {%- else %}
        <img src="{{ base_path }}/images/publications/{{ pub.teaser }}" alt="{{ pub.title | split: ':' | first }} teaser" loading="lazy">
      {%- endif %}
      {%- if pub_link %}</a>{% endif %}
    </div>
    <div class="home-pub__body">
    <div class="home-pub__title">{% if pub.paperurl %}<a href="{{ pub.paperurl }}">{{ pub.title }}</a>{% else %}{{ pub.title }}{% endif %}</div>
    <div class="home-pub__authors">{{ pub.authors }}</div>
    <div class="home-pub__venue">{{ pub.venue_short }}{% if pub.award %} <span class="award-badge">({{ pub.award }})</span>{% endif %}</div>
    <div class="home-pub__desc">{{ pub.excerpt | markdownify | strip_html | strip }}</div>
    {%- if pub.paperurl or pub.projecturl or pub.codeurl or pub.dataseturl or pub.modelurl %}
    <div class="home-pub__links">
      {%- if pub.paperurl %}<a href="{{ pub.paperurl }}">{% if pub.paperurl contains "arxiv.org" %}<i class="ai ai-arxiv" aria-hidden="true"></i>{% else %}<i class="fas fa-file-lines" aria-hidden="true"></i>{% endif %}Paper</a>{% endif %}
      {%- if pub.projecturl %}<a href="{{ pub.projecturl }}"><span class="link-emoji" aria-hidden="true">🌐</span>Project Page</a>{% endif %}
      {%- if pub.codeurl %}<a href="{{ pub.codeurl }}"><i class="fab fa-github" aria-hidden="true"></i>Code</a>{% endif %}
      {%- if pub.modelurl %}<a href="{{ pub.modelurl }}"><img class="link-icon" src="{{ base_path }}/images/icons/huggingface.svg" alt="" aria-hidden="true">Models</a>{% endif %}
      {%- if pub.dataseturl %}<a href="{{ pub.dataseturl }}"><img class="link-icon" src="{{ base_path }}/images/icons/huggingface.svg" alt="" aria-hidden="true">Dataset</a>{% endif %}
    </div>
    {%- endif %}
    </div>
  </div>
{%- endfor %}
</div>

## Education

<!-- Each item: optional <img class="entry-logo"> (logo files in images/logos/), then
     <span class="entry-head"><span class="entry-title">first line</span><span class="entry-date">dates</span></span>,
     then further lines. The date comes after the title so that selecting text left-to-right follows what you see. -->
- <img class="entry-logo" src="{{ base_path }}/images/logos/upenn.svg" alt="University of Pennsylvania logo"><span class="entry-head"><span class="entry-title">**University of Pennsylvania** <span class="entry-place">Philadelphia, PA, USA</span></span><span class="entry-date">Aug 2026 – Present</span></span>
  M.S.E. in Robotics, GRASP Lab
- <img class="entry-logo" src="{{ base_path }}/images/logos/sustech.svg" alt="SUSTech logo"><span class="entry-head"><span class="entry-title">**Southern University of Science and Technology** <span class="entry-place">Shenzhen, China</span></span><span class="entry-date">Sep 2022 – Jun 2026</span></span>
  B.Eng. in Computer Science and Technology, Turing Class (Honors Program)
{: .entries .entries--logos}

## Research Experience

- <img class="entry-logo" src="{{ base_path }}/images/logos/unc.svg" alt="UNC Chapel Hill logo"><span class="entry-head"><span class="entry-title">**IDEAL Lab, UNC Chapel Hill** <span class="entry-place">Remote</span></span><span class="entry-date">Mar 2025 – May 2026</span></span>
  Research Assistant, advised by Prof. Mingyu Ding  
  <span class="entry-desc">Dense reward learning for robotic manipulation</span>
- <img class="entry-logo" src="{{ base_path }}/images/logos/sjtu.png" alt="Shanghai Jiao Tong University logo"><span class="entry-head"><span class="entry-title">**Scale Lab, Shanghai Jiao Tong University** <span class="entry-place">Shanghai, China</span></span><span class="entry-date">Mar 2025 – Oct 2025</span></span>
  Research Assistant, advised by Prof. Yao Mu  
  <span class="entry-desc">Real-time 3D-aware visuomotor policies</span>
- <img class="entry-logo" src="{{ base_path }}/images/logos/sustech.svg" alt="SUSTech logo"><span class="entry-head"><span class="entry-title">**VIP Lab, SUSTech** <span class="entry-place">Shenzhen, China</span></span><span class="entry-date">Sep 2023 – Jan 2025</span></span>
  Research Assistant, advised by Prof. Feng Zheng  
  <span class="entry-desc">3D scene understanding, embodied datasets, and VQA</span>
{: .entries .entries--logos}

## Industry Experience

- <img class="entry-logo" src="{{ base_path }}/images/logos/galaxea.png" alt="GALAXEA logo"><span class="entry-head"><span class="entry-title">**GALAXEA** <span class="entry-place">Shenzhen, China</span></span><span class="entry-date">Apr 2026 – Jul 2026</span></span>
  Robotics Engineer Intern  
  <span class="entry-desc">Robot arm bring-up, teleoperation and data collection infrastructure, and VLA policy deployment</span>
{: .entries .entries--logos}

## Competitions

- <span class="entry-head"><span class="entry-title">**Jittor AI Challenge 2025** · <span class="award-badge">1st Place</span></span><span class="entry-date">Oct 2025</span></span>
  Track 2: Human Skeleton Generation  
  <span class="entry-desc">Automatic skeleton rigging and skinning for 3D human meshes</span>
{: .entries}

## Academic Service

- <span class="entry-head"><span class="entry-title">**Core Member**, VapourX · <span class="entry-note">A community advancing embodied intelligence from lab to life</span></span><span class="entry-date">Aug 2025 – Present</span></span>
- <span class="entry-head"><span class="entry-title">**Student Committee Member**, TriFusion Workshop @ SIGGRAPH Asia 2025</span><span class="entry-date">Sep 2025</span></span>
- <span class="entry-head"><span class="entry-title">**Core Organizer**, RoboTwin Dual-Arm Collaboration Challenge @ CVPR 2025 MEIS Workshop</span><span class="entry-date">Jun 2025</span></span>
{: .entries .entries--compact}

## Honors and Awards

- <span class="entry-head"><span class="entry-title">Outstanding Student Award, SUSTech</span><span class="entry-date">2024, 2025</span></span>
- <span class="entry-head"><span class="entry-title">Excellence Freshman Scholarship & President's Special Scholarship, SUSTech</span><span class="entry-date">2022</span></span>
{: .entries .entries--compact}
