---
title: "R3DP: Real-Time 3D-Aware Policy for Embodied Manipulation"
collection: publications
category: conferences
permalink: /publication/r3dp
order: 1                      # display order on the homepage
date: 2026-09-01              # used for sorting on the Publications page; only the year is shown
venue: 'European Conference on Computer Vision (ECCV)'
venue_short: 'ECCV 2026'
award: 'Oral'
authors: 'Yuhao Zhang*, <b>Wanxi Dong*</b>, Yue Shi*, Yi Liang*, Jingnan Gao, Qiaochu Yang, Yaxing Lyu, Zhixuan Liang, Yibin Liu, Congsheng Xu, Xianda Guo, Wei Sui, Yaohui Jin, Xiaokang Yang, Yanyan Xu, Yao Mu'
teaser: 'r3dp.jpg'                # architecture (Fig. 2) + Put Apple Cabinet head-camera depth: RGB / VGGT / TFPNet (Fig. 4), from the project page
teaser_padded: true              # white-background figure: add a white margin inside the card
excerpt: 'A real-time 3D-aware manipulation policy that brings VGGT geometry into Diffusion Policy with a fast–slow design.'
citation: 'Yuhao Zhang*, <b>Wanxi Dong*</b>, Yue Shi*, Yi Liang*, et al. (2026). &quot;R3DP: Real-Time 3D-Aware Policy for Embodied Manipulation.&quot; <i>European Conference on Computer Vision (ECCV)</i>, Oral.'
paperurl: 'https://arxiv.org/abs/2603.14498'
projecturl: 'https://dazazh.github.io/r3dp-project-page/'
codeurl: 'https://github.com/dazazh/R3DP'
modelurl: 'https://huggingface.co/wxdong/R3DP'
---

Visuomotor policies that rely on 2D image features often lack the 3D spatial awareness needed for precise manipulation. R3DP integrates features from the VGGT 3D foundation model into the perception module of Diffusion Policy. A fast–slow system runs the heavy 3D encoder at a lower rate and propagates features in between, speeding up vision-encoder inference while keeping the 3D features temporally consistent. In real-world manipulation tasks, R3DP improves efficiency while preserving manipulation performance.
