---
title: "DenseReward: Dense Reward Learning via Failure Synthesis for Robotic Manipulation"
collection: publications
category: workshops
permalink: /publication/densereward
order: 2
date: 2026-11-12              # used for sorting on the Publications page; only the year is shown
venue: 'CoRL 2026 Workshop: "Oops, I Erred" — Collecting, Curating and Using Imperfect Data for Realistic Scenarios'
venue_short: 'Oopsie Workshop @ CoRL 2026'
authors: 'Yu Fang*, <b>Wanxi Dong*</b>, Jiaqi Liu, Yue Yang, Mingxiao Huo, Yao Mu, Huaxiu Yao, Li Erran Li, Daniel Szafir, Mingyu Ding'
teaser: 'densereward.mp4'         # loop: overview -> sim (success, collision) -> sim (miss, fall; fall sped up 1.9x to match) -> real robot (collision, miss+recover, 3.5x) -> overview
excerpt: 'Dense, frame-level progress rewards for robotic manipulation, learned from automatically synthesized failures.'
citation: 'Yu Fang*, <b>Wanxi Dong*</b>, Jiaqi Liu, Yue Yang, Mingxiao Huo, Yao Mu, Huaxiu Yao, Li Erran Li, Daniel Szafir, Mingyu Ding. (2026). &quot;DenseReward: Dense Reward Learning via Failure Synthesis for Robotic Manipulation.&quot; <i>CoRL 2026 Workshop (Oopsie)</i>.'
paperurl: 'https://arxiv.org/abs/2607.13033'
projecturl: 'https://dense-reward.github.io/'
modelurl: 'https://huggingface.co/densereward/models'
dataseturl: 'https://huggingface.co/datasets/densereward/DenseReward'
---

Sparse success signals make it hard to tell how far a robot is from completing a task. DenseReward builds an automated simulation pipeline in Isaac Sim that decomposes manipulation into five phases and synthesizes failure trajectories through targeted perturbations. From 27k successful and failed trajectories with dense frame-level reward labels, we train a vision-language model that estimates fine-grained task progress from language instructions and temporal visual observations. Used as a reward for MPC and RL, DenseReward raises real-world success rates from 40% to 80% on cup stacking and from 30% to 70% on ball placement.
