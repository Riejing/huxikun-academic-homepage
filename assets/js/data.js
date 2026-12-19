/* ==========================================================================
   Site content (bilingual)
   --------------------------------------------------------------------------
   This is a DEMO dataset. The person, publications, news, courses and links
   below are fictional placeholders. Replace them with your own information.

   Every text field that visitors read has a { zh, en } pair:
     zh = 简体中文    en = English

   Tip: set meta.demo to false once you have replaced the sample content.
   ========================================================================== */

window.SITE_DATA = {
  meta: {
    demo: true,
    updated: "2026-12-19",
    updatedLabel: { zh: "2026 年 12 月", en: "December 2026" }
  },

  profile: {
    name: { zh: "hxk", en: "hxk" },
    monogram: "H",
    title: { zh: "电子科学学院 副教授", en: "Associate Professor · School of Electronic Science" },
    affiliation: {
      zh: "电子科学学院",
      en: "School of Electronic Science"
    },
    tagline: {
      zh: "让自动目标识别系统在复杂场景中看得清、认得准、可解释、能部署。",
      en: "Building automatic target recognition systems that recognize reliably, explain their decisions, and deploy in complex real-world scenes."
    },
    bio: {
      zh: "我是电子科学学院副教授，主要研究方向为自动目标识别（ATR）。我的课题组围绕多源感知与目标特性、复杂场景智能识别、轻量化部署与系统评测展开研究，融合 SAR、光学与红外等多源观测和深度学习方法，并与科研院所及行业伙伴合作，推动识别算法从实验室走向真实平台。加入电子科学学院之前，我在示例理工大学获得博士学位，并曾在示例研究院从事博士后研究。",
      en: "I am an Associate Professor at the School of Electronic Science, working on automatic target recognition (ATR). Our group studies multi-source sensing and target characteristics, intelligent recognition in complex scenes, and lightweight deployment and system evaluation. We combine SAR, optical, and infrared observations with deep learning, and work with research institutes and industry partners to move recognition algorithms from the laboratory to real platforms. Before joining the School of Electronic Science, I completed my PhD at Example Institute of Technology and held a postdoctoral position at the Example Research Institute."
    },
    email: "hxk@example.edu",
    location: { zh: "中国 · 示例市", en: "Example City, China" },
    office: { zh: "电子科学学院 示例楼 305 室", en: "Room 305, School of Electronic Science" },
    officeHours: {
      zh: "每周三 14:00–16:00（请提前预约）",
      en: "Wednesdays 14:00–16:00 (by appointment)"
    },
    interests: [
      { zh: "自动目标识别", en: "Automatic target recognition" },
      { zh: "多源信息融合", en: "Multi-source information fusion" },
      { zh: "智能感知与场景理解", en: "Intelligent perception & scene understanding" },
      { zh: "可解释人工智能", en: "Explainable AI" },
      { zh: "轻量化部署", en: "Lightweight deployment" },
      { zh: "复杂场景鲁棒性", en: "Robustness in complex scenes" }
    ]
  },

  socials: [
    {
      id: "email",
      icon: "mail",
      label: { zh: "邮箱", en: "Email" },
      url: "mailto:hxk@example.edu",
      handle: { zh: "hxk@example.edu", en: "hxk@example.edu" }
    },
    {
      id: "scholar",
      icon: "scholar",
      label: { zh: "Google Scholar", en: "Google Scholar" },
      url: "https://example.org/scholar",
      handle: { zh: "示例主页链接", en: "Placeholder profile link" }
    },
    {
      id: "orcid",
      icon: "orcid",
      label: { zh: "ORCID", en: "ORCID" },
      url: "https://example.org/orcid",
      handle: { zh: "0000-0000-0000-0000", en: "0000-0000-0000-0000" }
    },
    {
      id: "github",
      icon: "github",
      label: { zh: "GitHub", en: "GitHub" },
      url: "https://github.com/",
      handle: { zh: "@hxk", en: "@hxk" }
    },
    {
      id: "linkedin",
      icon: "linkedin",
      label: { zh: "LinkedIn", en: "LinkedIn" },
      url: "https://www.linkedin.com/",
      handle: { zh: "in/hxk", en: "in/hxk" }
    }
  ],

  research: [
    {
      id: "multisource-target",
      icon: "satellite",
      label: { zh: "主题 01 · 感知与特性", en: "Theme 01 · Sensing & characteristics" },
      title: { zh: "多源感知与目标特性", en: "Multi-source Sensing and Target Characteristics" },
      cardText: {
        zh: "融合 SAR、光学与红外等多源观测，研究弱小目标增强、跨模态配准与目标特性建模，为复杂环境下的稳定识别提供高质量输入。",
        en: "Fusing SAR, optical, and infrared observations to enhance small dim targets, align cross-modal information, and model target characteristics for reliable recognition in complex environments."
      },
      summary: {
        zh: "真实场景中的目标往往在尺度、姿态、遮挡和成像条件上高度多变，单一传感器难以提供稳定、完整的信息。我关注如何融合 SAR、光学、红外等多源观测，在分辨率、辐射特性与噪声机制不一致的条件下提取互补的目标特征；研究弱小目标增强、跨模态配准、目标特性建模与多源检测方法，让系统在复杂环境中依然“看得清、看得全”。",
        en: "Real-world targets vary widely in scale, pose, occlusion, and imaging conditions, and any single sensor provides only a partial picture. I study how to fuse SAR, optical, and infrared observations so that complementary target features can be extracted despite differences in resolution, radiometry, and noise. The work covers small dim target enhancement, cross-modal registration, target characteristic modelling, and multi-source detection—so that systems can see clearly and completely in complex environments."
      },
      questions: [
        {
          zh: "多源观测在分辨率、视角与成像机制差异显著时，如何实现可靠配准与特征互补？",
          en: "How can multi-source observations be registered reliably and combined complementarily when resolution, viewpoint, and imaging mechanisms differ sharply?"
        },
        {
          zh: "弱小目标在低信噪比、复杂杂波与部分缺失条件下，如何保持稳定的检测与特征表达？",
          en: "How can small dim targets retain stable detection and feature representation under low signal-to-noise ratios, heavy clutter, and partial missing data?"
        }
      ],
      methods: {
        zh: "多源图像配准、跨模态特征融合、弱小目标增强、注意力网络、可解释特征分析、SAR / 光学 / 红外联合建模",
        en: "Multi-source image registration, cross-modal feature fusion, small dim target enhancement, attention networks, interpretable feature analysis, joint SAR/optical/infrared modelling"
      },
      scale: {
        zh: "像素级目标到场景级区域；单帧到多时相序列",
        en: "Pixel-level targets to scene-level regions; single frames to multi-temporal sequences"
      },
      keywords: {
        zh: ["多源融合", "SAR", "红外弱小目标", "跨模态配准", "特征增强", "目标特性建模"],
        en: ["Multi-source fusion", "SAR", "Infrared small targets", "Cross-modal registration", "Feature enhancement", "Target characteristics"]
      },
      figure: {
        src: "research-multisource.svg",
        alt: {
          zh: "示意图：SAR、光学与红外多源观测图层叠加，并标出弱小目标检测框",
          en: "Illustration of SAR, optical, and infrared observation layers with bounding boxes around small dim targets"
        },
        caption: {
          zh: "多源观测与弱小目标感知：从互补信息到稳定检测（占位示意图，请替换为你的真实研究图）。",
          en: "Multi-source observation and small dim target perception: from complementary information to reliable detection (placeholder illustration; replace with a real figure from your work)."
        }
      }
    },
    {
      id: "intelligent-recognition",
      icon: "target",
      label: { zh: "主题 02 · 识别与理解", en: "Theme 02 · Recognition & understanding" },
      title: { zh: "智能识别与场景理解", en: "Intelligent Recognition and Scene Understanding" },
      cardText: {
        zh: "面向遮挡、小样本、域偏移与开放环境，研究鲁棒、可解释的目标检测与识别方法，让模型不仅“认得出”，也“说得清”。",
        en: "Developing robust and interpretable detection and recognition methods for occlusion, few-shot settings, domain shift, and open-world environments—so models do not only recognize, but also explain."
      },
      summary: {
        zh: "真实部署环境很少与训练集同分布：目标可能被遮挡、尺度变化剧烈，新的类别和新的场景层出不穷。我研究面向复杂场景的鲁棒目标检测与识别方法，包括遮挡与域偏移下的特征学习、小样本与开放集识别、检测识别与场景理解的联合建模，以及模型决策的可解释性与可靠性评估。目标是在数据与算力受限的条件下，让识别模型依然可信、可用、可验证。",
        en: "Deployment environments rarely match the training distribution: targets may be occluded, scales vary dramatically, and new classes and scenes keep appearing. I study robust detection and recognition for complex scenes—feature learning under occlusion and domain shift, few-shot and open-set recognition, joint modelling of detection, recognition, and scene understanding, and the interpretability and reliability of model decisions. The goal is to keep recognition models trustworthy, usable, and verifiable even when data and compute are limited."
      },
      questions: [
        {
          zh: "面对遮挡、域偏移与开放环境，如何学习稳定而不依赖虚假相关的目标表征？",
          en: "Under occlusion, domain shift, and open-world conditions, how can models learn stable target representations that do not rely on spurious correlations?"
        },
        {
          zh: "如何让深度识别模型的判断依据可解释、可验证，并可靠地识别其不确定性？",
          en: "How can the evidence behind deep recognition models be made interpretable and verifiable, with reliable uncertainty estimates?"
        }
      ],
      methods: {
        zh: "鲁棒深度学习、小样本与开放集识别、域自适应、可解释人工智能、不确定性估计、场景图与上下文建模",
        en: "Robust deep learning, few-shot and open-set recognition, domain adaptation, explainable AI, uncertainty estimation, scene graphs and context modelling"
      },
      scale: {
        zh: "目标级到场景级；闭集到开放世界",
        en: "Target level to scene level; closed-set to open-world settings"
      },
      keywords: {
        zh: ["鲁棒识别", "遮挡与域偏移", "小样本学习", "开放集识别", "可解释 AI", "不确定性估计"],
        en: ["Robust recognition", "Occlusion & domain shift", "Few-shot learning", "Open-set recognition", "Explainable AI", "Uncertainty estimation"]
      },
      figure: {
        src: "research-recognition.svg",
        alt: {
          zh: "示意图：复杂场景中的目标检测框、类别置信度与精确率—召回率曲线",
          en: "Illustration of target bounding boxes with class confidence scores in a cluttered scene, alongside a precision–recall curve"
        },
        caption: {
          zh: "复杂场景中的目标识别：检测框、置信度与可靠性评估（占位示意图，请替换为你的真实研究图）。",
          en: "Target recognition in complex scenes: bounding boxes, confidence, and reliability assessment (placeholder illustration; replace with a real figure)."
        }
      }
    },
    {
      id: "deployment-evaluation",
      icon: "cpu",
      label: { zh: "主题 03 · 部署与评测", en: "Theme 03 · Deployment & evaluation" },
      title: { zh: "轻量化部署与系统评测", en: "Lightweight Deployment and System Evaluation" },
      cardText: {
        zh: "通过模型压缩、硬件感知搜索与开放环境基准，打通从算法到边缘平台的最后一公里，让 ATR 系统在真实任务中稳定运行。",
        en: "Bridging algorithms and edge platforms through model compression, hardware-aware search, and open-world benchmarks so that ATR systems run reliably in real missions."
      },
      summary: {
        zh: "自动目标识别算法只有真正部署到机载、车载或边缘计算平台，才能发挥价值。我研究面向资源受限平台的轻量化目标检测与识别方法，包括结构化剪枝、知识蒸馏与硬件感知架构搜索；同时构建覆盖复杂环境与开放条件的评测基准，从精度、延迟、能耗、鲁棒性与可信性多个维度衡量系统表现，推动 ATR 从“刷榜指标”走向“可信可用”。",
        en: "Automatic target recognition algorithms only create value when they run on airborne, vehicle-borne, or edge computing platforms. I study lightweight detection and recognition for resource-constrained devices, including structured pruning, knowledge distillation, and hardware-aware architecture search. In parallel, we build benchmarks for complex and open-world conditions that evaluate accuracy, latency, energy, robustness, and trustworthiness together—moving ATR from leaderboard scores toward dependable deployment."
      },
      questions: [
        {
          zh: "在算力、功耗与存储严格受限的边缘平台上，如何兼顾识别精度与实时性？",
          en: "On edge platforms with tight limits on compute, power, and memory, how can recognition accuracy and real-time performance be balanced?"
        },
        {
          zh: "如何设计贴近真实任务的评测协议，全面衡量模型在开放环境中的鲁棒性与可信性？",
          en: "How can evaluation protocols reflect real missions and measure robustness and trustworthiness in open-world environments?"
        }
      ],
      methods: {
        zh: "模型剪枝与蒸馏、硬件感知神经架构搜索、边缘推理优化、基准数据集构建、鲁棒性评测、系统集成与验证",
        en: "Model pruning and distillation, hardware-aware neural architecture search, edge inference optimisation, benchmark construction, robustness evaluation, system integration and validation"
      },
      scale: {
        zh: "模型级到系统级；单平台到多平台协同",
        en: "Model level to system level; single platforms to multi-platform collaboration"
      },
      keywords: {
        zh: ["轻量化模型", "知识蒸馏", "边缘推理", "硬件感知搜索", "鲁棒性评测", "可信部署"],
        en: ["Lightweight models", "Knowledge distillation", "Edge inference", "Hardware-aware search", "Robustness evaluation", "Trustworthy deployment"]
      },
      figure: {
        src: "research-deployment.svg",
        alt: {
          zh: "示意图：从模型压缩到边缘平台部署的流程，以及延迟与精度的权衡曲线",
          en: "Illustration of a pipeline from model compression to edge deployment, alongside a latency–accuracy trade-off chart"
        },
        caption: {
          zh: "从算法到边缘平台：轻量化流程与延迟—精度权衡（占位示意图，请替换为你的真实研究图）。",
          en: "From algorithm to edge platform: a lightweight pipeline and latency–accuracy trade-offs (placeholder illustration; replace with a real figure)."
        }
      }
    }
  ],

  vision: {
    quote: {
      zh: "我希望构建可靠、可解释、可部署的自动目标识别理论与方法，让智能感知系统在复杂多变的真实环境中看得清、认得准、说得明、用得上，为相关领域的智能化发展提供扎实的技术支撑。",
      en: "I aim to build automatic target recognition theories and methods that are reliable, interpretable, and deployable—so that intelligent perception systems can see clearly, recognize accurately, explain their decisions, and work in complex real-world environments."
    },
    pillars: [
      {
        title: { zh: "多源融合感知", en: "Perception that fuses multiple sources" },
        text: {
          zh: "融合 SAR、光学、红外等多源观测，让弱小目标和复杂场景被稳定感知。",
          en: "Fusing SAR, optical, and infrared observations so that small targets and complex scenes are perceived reliably."
        }
      },
      {
        title: { zh: "可信智能识别", en: "Recognition people can trust" },
        text: {
          zh: "发展鲁棒、可解释、可验证的识别模型，让每一个判断都有依据、可检验。",
          en: "Developing robust, interpretable, and verifiable recognition models so that every decision has evidence and can be checked."
        }
      },
      {
        title: { zh: "边缘落地可用", en: "Deployment that works in the field" },
        text: {
          zh: "以轻量化部署和开放环境评测打通算法到平台的最后一公里。",
          en: "Closing the gap from algorithms to platforms through lightweight deployment and open-world evaluation."
        }
      }
    ]
  },

  publications: [
    {
      id: "hxk2026-fusion",
      badge: "IEEE TGRS",
      title: {
        zh: "面向复杂场景的多源遥感目标协同感知与识别",
        en: "Collaborative multi-source remote sensing target perception and recognition in complex scenes"
      },
      authors: [
        { name: { zh: "hxk", en: "hxk" }, self: true },
        { name: { zh: "王澜", en: "Lan Wang" } },
        { name: { zh: "赵宇", en: "Yu Zhao" } },
        { name: { zh: "孙琪", en: "Qi Sun" } }
      ],
      venue: {
        zh: "IEEE Transactions on Geoscience and Remote Sensing",
        en: "IEEE Transactions on Geoscience and Remote Sensing"
      },
      year: 2026,
      month: { zh: "6 月", en: "Jun" },
      volume: "64",
      pages: "5600116",
      topics: ["multisource-target", "intelligent-recognition"],
      doi: "https://example.org/doi/10.0000/tgrs.2026.5600116",
      pdf: "https://example.org/pdf/hxk2026-fusion.pdf",
      code: "https://example.org/code/multisource-atr",
      featured: true,
      selectedIn: ["multisource-target"],
      bibtex: `@article{hxk2026fusion,
  title   = {Collaborative multi-source remote sensing target perception and recognition in complex scenes},
  author  = {hxk and Wang, Lan and Zhao, Yu and Sun, Qi},
  journal = {IEEE Transactions on Geoscience and Remote Sensing},
  year    = {2026},
  volume  = {64},
  pages   = {5600116},
  doi     = {10.0000/tgrs.2026.5600116},
  note    = {Sample entry}
}`
    },
    {
      id: "hxk2025-sar",
      badge: "ISPRS",
      title: {
        zh: "融合 SAR 与光学影像的弱小目标特征增强与检测",
        en: "Feature enhancement and detection of small dim targets by fusing SAR and optical imagery"
      },
      authors: [
        { name: { zh: "hxk", en: "hxk" }, self: true },
        { name: { zh: "刘涵", en: "Han Liu" } },
        { name: { zh: "孙琪", en: "Qi Sun" } }
      ],
      venue: {
        zh: "ISPRS Journal of Photogrammetry and Remote Sensing",
        en: "ISPRS Journal of Photogrammetry and Remote Sensing"
      },
      year: 2025,
      month: { zh: "11 月", en: "Nov" },
      volume: "219",
      pages: "45–62",
      topics: ["multisource-target"],
      doi: "https://example.org/doi/10.0000/isprs.2025.045",
      pdf: "https://example.org/pdf/hxk2025-sar.pdf",
      code: "https://example.org/code/sar-optical-enhancement",
      featured: true,
      selectedIn: ["multisource-target"],
      bibtex: `@article{hxk2025sar,
  title   = {Feature enhancement and detection of small dim targets by fusing SAR and optical imagery},
  author  = {hxk and Liu, Han and Sun, Qi},
  journal = {ISPRS Journal of Photogrammetry and Remote Sensing},
  year    = {2025},
  volume  = {219},
  pages   = {45--62},
  doi     = {10.0000/isprs.2025.045},
  note    = {Sample entry}
}`
    },
    {
      id: "hxk2025-robust",
      badge: "IEEE TIP",
      title: {
        zh: "遮挡与域偏移下的鲁棒目标识别：基准与一致性正则方法",
        en: "Robust target recognition under occlusion and domain shift: a benchmark and consistency-regularized approach"
      },
      authors: [
        { name: { zh: "hxk", en: "hxk" }, self: true },
        { name: { zh: "周敏", en: "Min Zhou" } },
        { name: { zh: "李若溪", en: "Ruoxi Li" } }
      ],
      venue: { zh: "IEEE Transactions on Image Processing", en: "IEEE Transactions on Image Processing" },
      year: 2025,
      month: { zh: "5 月", en: "May" },
      volume: "34",
      pages: "2381–2395",
      topics: ["intelligent-recognition"],
      doi: "https://example.org/doi/10.0000/tip.2025.2381",
      pdf: "https://example.org/pdf/hxk2025-robust.pdf",
      code: "https://example.org/code/robust-atr",
      featured: true,
      selectedIn: ["intelligent-recognition"],
      bibtex: `@article{hxk2025robust,
  title   = {Robust target recognition under occlusion and domain shift: a benchmark and consistency-regularized approach},
  author  = {hxk and Zhou, Min and Li, Ruoxi},
  journal = {IEEE Transactions on Image Processing},
  year    = {2025},
  volume  = {34},
  pages   = {2381--2395},
  doi     = {10.0000/tip.2025.2381},
  note    = {Sample entry}
}`
    },
    {
      id: "hxk2024-edge",
      badge: "IEEE TAES",
      title: {
        zh: "面向边缘平台的轻量化目标检测：结构化剪枝与硬件感知搜索",
        en: "Lightweight target detection for edge platforms: structured pruning and hardware-aware architecture search"
      },
      authors: [
        { name: { zh: "hxk", en: "hxk" }, self: true },
        { name: { zh: "吴桐", en: "Tong Wu" } },
        { name: { zh: "赵宇", en: "Yu Zhao" } }
      ],
      venue: {
        zh: "IEEE Transactions on Aerospace and Electronic Systems",
        en: "IEEE Transactions on Aerospace and Electronic Systems"
      },
      year: 2024,
      month: { zh: "8 月", en: "Aug" },
      volume: "60",
      pages: "4128–4143",
      topics: ["deployment-evaluation", "intelligent-recognition"],
      doi: "https://example.org/doi/10.0000/taes.2024.4128",
      pdf: "https://example.org/pdf/hxk2024-edge.pdf",
      code: "https://example.org/code/edge-detection",
      featured: true,
      selectedIn: ["deployment-evaluation"],
      bibtex: `@article{hxk2024edge,
  title   = {Lightweight target detection for edge platforms: structured pruning and hardware-aware architecture search},
  author  = {hxk and Wu, Tong and Zhao, Yu},
  journal = {IEEE Transactions on Aerospace and Electronic Systems},
  year    = {2024},
  volume  = {60},
  pages   = {4128--4143},
  doi     = {10.0000/taes.2024.4128},
  note    = {Sample entry}
}`
    },
    {
      id: "hxk2024-bench",
      badge: "Pattern Recognit",
      title: {
        zh: "开放环境下的自动目标识别评测：从闭集精度到可信部署",
        en: "Evaluating automatic target recognition in the open world: from closed-set accuracy to trustworthy deployment"
      },
      authors: [
        { name: { zh: "hxk", en: "hxk" }, self: true },
        { name: { zh: "王澜", en: "Lan Wang" } }
      ],
      venue: { zh: "Pattern Recognition", en: "Pattern Recognition" },
      year: 2024,
      month: { zh: "4 月", en: "Apr" },
      volume: "148",
      pages: "110152",
      topics: ["deployment-evaluation"],
      doi: "https://example.org/doi/10.0000/patcog.2024.110152",
      pdf: "https://example.org/pdf/hxk2024-bench.pdf",
      code: "",
      featured: false,
      selectedIn: ["deployment-evaluation"],
      bibtex: `@article{hxk2024bench,
  title   = {Evaluating automatic target recognition in the open world: from closed-set accuracy to trustworthy deployment},
  author  = {hxk and Wang, Lan},
  journal = {Pattern Recognition},
  year    = {2024},
  volume  = {148},
  pages   = {110152},
  doi     = {10.0000/patcog.2024.110152},
  note    = {Sample entry}
}`
    },
    {
      id: "hxk2023-xai",
      badge: "IEEE TGRS",
      title: {
        zh: "可解释的深度目标识别：归因一致性如何反映模型可靠性",
        en: "Explainable deep target recognition: how attribution consistency reflects model reliability"
      },
      authors: [
        { name: { zh: "hxk", en: "hxk" }, self: true },
        { name: { zh: "周敏", en: "Min Zhou" } },
        { name: { zh: "刘涵", en: "Han Liu" } }
      ],
      venue: {
        zh: "IEEE Transactions on Geoscience and Remote Sensing",
        en: "IEEE Transactions on Geoscience and Remote Sensing"
      },
      year: 2023,
      month: { zh: "10 月", en: "Oct" },
      volume: "61",
      pages: "5623415",
      topics: ["intelligent-recognition"],
      doi: "https://example.org/doi/10.0000/tgrs.2023.5623415",
      pdf: "https://example.org/pdf/hxk2023-xai.pdf",
      code: "https://example.org/code/explainable-atr",
      featured: false,
      selectedIn: ["intelligent-recognition"],
      bibtex: `@article{hxk2023xai,
  title   = {Explainable deep target recognition: how attribution consistency reflects model reliability},
  author  = {hxk and Zhou, Min and Liu, Han},
  journal = {IEEE Transactions on Geoscience and Remote Sensing},
  year    = {2023},
  volume  = {61},
  pages   = {5623415},
  doi     = {10.0000/tgrs.2023.5623415},
  note    = {Sample entry}
}`
    },
    {
      id: "hxk2022-infra",
      badge: "IEEE JSTARS",
      title: {
        zh: "红外弱小目标检测的时空注意力网络",
        en: "A spatio-temporal attention network for infrared small target detection"
      },
      authors: [
        { name: { zh: "hxk", en: "hxk" }, self: true },
        { name: { zh: "孙琪", en: "Qi Sun" } }
      ],
      venue: {
        zh: "IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing",
        en: "IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing"
      },
      year: 2022,
      month: { zh: "9 月", en: "Sep" },
      volume: "15",
      pages: "7812–7826",
      topics: ["multisource-target"],
      doi: "https://example.org/doi/10.0000/jstars.2022.7812",
      pdf: "https://example.org/pdf/hxk2022-infra.pdf",
      code: "",
      featured: false,
      selectedIn: [],
      bibtex: `@article{hxk2022infra,
  title   = {A spatio-temporal attention network for infrared small target detection},
  author  = {hxk and Sun, Qi},
  journal = {IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing},
  year    = {2022},
  volume  = {15},
  pages   = {7812--7826},
  doi     = {10.0000/jstars.2022.7812},
  note    = {Sample entry}
}`
    },
    {
      id: "hxk2021-fewshot",
      badge: "Remote Sens",
      title: {
        zh: "小样本目标识别的原型校准与元学习方法",
        en: "Few-shot target recognition with prototype calibration and meta-learning"
      },
      authors: [
        { name: { zh: "hxk", en: "hxk" }, self: true },
        { name: { zh: "李若溪", en: "Ruoxi Li" } }
      ],
      venue: { zh: "Remote Sensing", en: "Remote Sensing" },
      year: 2021,
      month: { zh: "12 月", en: "Dec" },
      volume: "13",
      pages: "5120",
      topics: ["intelligent-recognition"],
      doi: "https://example.org/doi/10.0000/rs.2021.5120",
      pdf: "https://example.org/pdf/hxk2021-fewshot.pdf",
      code: "https://example.org/code/fewshot-atr",
      featured: false,
      selectedIn: [],
      bibtex: `@article{hxk2021fewshot,
  title   = {Few-shot target recognition with prototype calibration and meta-learning},
  author  = {hxk and Li, Ruoxi},
  journal = {Remote Sensing},
  year    = {2021},
  volume  = {13},
  pages   = {5120},
  doi     = {10.0000/rs.2021.5120},
  note    = {Sample entry}
}`
    }
  ],

  news: [
    {
      id: "news-2026-11",
      date: "2026-11-18",
      tag: "paper",
      text: {
        zh: "论文《面向复杂场景的多源遥感目标协同感知与识别》发表于 IEEE Transactions on Geoscience and Remote Sensing，探讨多源观测下的目标协同感知与识别。",
        en: "Our paper “Collaborative multi-source remote sensing target perception and recognition in complex scenes” is out in IEEE Transactions on Geoscience and Remote Sensing."
      },
      link: "https://example.org/news/2026/11/tgrs-paper"
    },
    {
      id: "news-2026-10",
      date: "2026-10-02",
      tag: "talk",
      text: {
        zh: "课题组在示例自动目标识别研讨会上作特邀报告，分享复杂场景下的鲁棒识别研究进展。",
        en: "The group gave an invited talk at the Example Symposium on Automatic Target Recognition, sharing recent work on robust recognition in complex scenes."
      },
      link: ""
    },
    {
      id: "news-2026-09",
      date: "2026-09-05",
      tag: "award",
      text: {
        zh: "获示例青年学者基金资助，用于开展“复杂环境下的可信自动目标识别”研究。",
        en: "Awarded an Example Early-Career Scholar Grant for work on trustworthy automatic target recognition in complex environments."
      },
      link: ""
    },
    {
      id: "news-2026-06",
      date: "2026-06-20",
      tag: "service",
      text: {
        zh: "担任示例目标识别与智能感知会议程序委员会委员。",
        en: "Joined the programme committee of the Example Conference on Target Recognition and Intelligent Perception."
      },
      link: ""
    },
    {
      id: "news-2026-03",
      date: "2026-03-12",
      tag: "paper",
      text: {
        zh: "论文《遮挡与域偏移下的鲁棒目标识别：基准与一致性正则方法》被 IEEE Transactions on Image Processing 接收。",
        en: "Our paper “Robust target recognition under occlusion and domain shift” was accepted by IEEE Transactions on Image Processing."
      },
      link: "https://example.org/news/2026/03/tip-paper"
    },
    {
      id: "news-2025-12",
      date: "2025-12-08",
      tag: "talk",
      text: {
        zh: "在示例智能感知与信息融合论坛作口头报告，介绍多源目标感知与轻量化部署的最新进展。",
        en: "Presented recent advances in multi-source target perception and lightweight deployment at the Example Forum on Intelligent Perception and Information Fusion."
      },
      link: ""
    },
    {
      id: "news-2025-09",
      date: "2025-09-16",
      tag: "team",
      text: {
        zh: "课题组迎来新一届研究生与本科科研助理，开启新学年组会。",
        en: "The group welcomed a new cohort of graduate students and undergraduate research assistants for the new academic year."
      },
      link: ""
    },
    {
      id: "news-2025-04",
      date: "2025-04-22",
      tag: "paper",
      text: {
        zh: "论文《融合 SAR 与光学影像的弱小目标特征增强与检测》发表于 ISPRS Journal of Photogrammetry and Remote Sensing。",
        en: "Our paper “Feature enhancement and detection of small dim targets by fusing SAR and optical imagery” appeared in the ISPRS Journal of Photogrammetry and Remote Sensing."
      },
      link: "https://example.org/news/2025/04/isprs-paper"
    }
  ],

  teaching: {
    courses: [
      {
        id: "ese-301",
        code: "ESE 301",
        level: { zh: "本科高年级", en: "Upper-level undergraduate" },
        title: { zh: "自动目标识别导论", en: "Introduction to Automatic Target Recognition" },
        description: {
          zh: "从目标特性、成像机理与检测识别框架出发，介绍自动目标识别的基本问题、典型方法与评价指标。课程以多源观测案例贯穿，学生将完成一个从数据预处理到识别系统评测的完整小项目。",
          en: "Starting from target characteristics, imaging mechanisms, and detection–recognition frameworks, students learn the core problems, representative methods, and evaluation metrics of automatic target recognition. A semester-long project follows a multi-source case from data preprocessing to system evaluation."
        },
        role: { zh: "主讲教师", en: "Instructor" },
        term: { zh: "2025 秋 · 2026 秋", en: "Fall 2025 · Fall 2026" },
        tags: {
          zh: ["目标检测", "特征提取", "系统评测"],
          en: ["Object detection", "Feature extraction", "System evaluation"]
        }
      },
      {
        id: "ese-512",
        code: "ESE 512",
        level: { zh: "研究生", en: "Graduate" },
        title: { zh: "多源信息融合与目标检测", en: "Multi-source Information Fusion and Target Detection" },
        description: {
          zh: "面向研究生的方法课程，围绕 SAR、光学与红外等多源观测，训练图像配准、特征融合、弱小目标检测与多模态学习流程。课程强调从问题建模到实验验证的完整研究闭环。",
          en: "A methods course for graduate students built around SAR, optical, and infrared observations. Students practise image registration, feature fusion, small dim target detection, and multimodal learning, from problem formulation to experimental validation."
        },
        role: { zh: "主讲教师", en: "Instructor" },
        term: { zh: "2026 春", en: "Spring 2026" },
        tags: {
          zh: ["多源融合", "跨模态学习", "弱小目标检测"],
          en: ["Multi-source fusion", "Cross-modal learning", "Small dim target detection"]
        }
      },
      {
        id: "ese-408",
        code: "ESE 408",
        level: { zh: "本科高年级", en: "Upper-level undergraduate" },
        title: { zh: "模式识别与机器学习", en: "Pattern Recognition and Machine Learning" },
        description: {
          zh: "课程连接经典模式识别与当代深度学习方法，涵盖特征表示、分类器设计、卷积与注意力网络、模型解释与不确定性分析。学生通过目标识别案例，学习判断模型何时可信、结果应如何解读。",
          en: "The course connects classical pattern recognition with modern deep learning: feature representation, classifier design, convolutional and attention networks, model interpretation, and uncertainty analysis. Through target recognition cases, students learn when a model can be trusted and how to read its results."
        },
        role: { zh: "主讲教师", en: "Instructor" },
        term: { zh: "2025 春", en: "Spring 2025" },
        tags: {
          zh: ["模式识别", "深度学习", "模型解释"],
          en: ["Pattern recognition", "Deep learning", "Model interpretation"]
        }
      },
      {
        id: "ese-310",
        code: "ESE 310",
        level: { zh: "本科基础", en: "Introductory undergraduate" },
        title: { zh: "数字图像处理", en: "Digital Image Processing" },
        description: {
          zh: "面向本科生的图像处理入门课程，覆盖图像增强、滤波与复原、形态学处理、图像分割与特征描述。课程鼓励学生从真实图像问题出发，理解算法假设并用实验验证效果。",
          en: "An introductory image processing course covering image enhancement, filtering and restoration, morphological processing, segmentation, and feature description. Students start from real image problems, examine algorithmic assumptions, and validate results experimentally."
        },
        role: { zh: "合讲教师", en: "Co-instructor" },
        term: { zh: "2024 秋", en: "Fall 2024" },
        tags: {
          zh: ["图像增强", "图像分割", "特征描述"],
          en: ["Image enhancement", "Image segmentation", "Feature description"]
        }
      }
    ],
    lectures: [
      {
        year: "2026",
        title: {
          zh: "面向复杂场景的可信自动目标识别",
          en: "Trustworthy automatic target recognition in complex scenes"
        },
        venue: {
          zh: "示例自动目标识别研讨会 · 特邀报告",
          en: "Example Symposium on Automatic Target Recognition · Invited talk"
        }
      },
      {
        year: "2025",
        title: {
          zh: "多源融合与轻量化目标检测的若干进展",
          en: "Recent advances in multi-source fusion and lightweight target detection"
        },
        venue: {
          zh: "示例智能感知与信息融合论坛 · 口头报告",
          en: "Example Forum on Intelligent Perception and Information Fusion · Oral presentation"
        }
      },
      {
        year: "2025",
        title: {
          zh: "从实验室到边缘平台：目标识别系统落地实践",
          en: "From lab to edge: deploying target recognition systems in practice"
        },
        venue: {
          zh: "示例电子科学学院联合工作坊",
          en: "Joint workshop, School of Electronic Science"
        }
      },
      {
        year: "2024",
        title: {
          zh: "可解释目标识别入门",
          en: "Getting started with explainable target recognition"
        },
        venue: {
          zh: "研究生方法训练营 · 工作坊",
          en: "Graduate Methods Bootcamp · Workshop"
        }
      }
    ]
  },

  pages: {
    zh: [
      { key: "home", title: "首页", desc: "hxk · 电子科学学院副教授，研究方向为自动目标识别", icon: "file-text" },
      { key: "research", title: "研究", desc: "多源感知与目标特性、智能识别与场景理解、轻量化部署与系统评测", icon: "layers" },
      { key: "publications", title: "论文", desc: "自动目标识别方向的期刊论文与代表性成果，可按主题和年份筛选", icon: "book" },
      { key: "teaching", title: "教学", desc: "自动目标识别、多源信息融合、模式识别与图像处理课程", icon: "scholar" },
      { key: "news", title: "新闻", desc: "论文发表、学术报告、获奖与团队动态", icon: "calendar" },
      { key: "contact", title: "联系", desc: "邮箱、办公地址、办公时间与社交链接", icon: "mail" }
    ],
    en: [
      { key: "home", title: "Home", desc: "hxk · Associate Professor, School of Electronic Science · Automatic Target Recognition", icon: "file-text" },
      { key: "research", title: "Research", desc: "Multi-source sensing and target characteristics, intelligent recognition, and lightweight deployment", icon: "layers" },
      { key: "publications", title: "Publications", desc: "Journal articles and selected work on automatic target recognition, filterable by topic and year", icon: "book" },
      { key: "teaching", title: "Teaching", desc: "Courses on automatic target recognition, multi-source fusion, pattern recognition, and image processing", icon: "scholar" },
      { key: "news", title: "News", desc: "Publications, talks, awards, and group updates", icon: "calendar" },
      { key: "contact", title: "Contact", desc: "Email, office address, office hours, and social links", icon: "mail" }
    ]
  },

  ui: {
    zh: {
      skip: "跳到正文",
      search: {
        trigger: "搜索",
        title: "站内搜索",
        placeholder: "搜索页面、研究方向、论文或新闻…",
        emptyTitle: "没有找到相关内容",
        emptyText: "试试更短的关键词，或切换到另一种语言搜索。",
        types: { page: "页面", research: "研究", publication: "论文", news: "新闻", course: "课程" },
        keys: "↑↓ 选择 · Enter 打开 · Esc 关闭",
        hint: "输入关键词搜索全站内容"
      },
      theme: {
        system: "主题：跟随系统",
        light: "主题：亮色",
        dark: "主题：暗色",
        switchTo: "点击切换为："
      },
      demo: "<strong>演示站点</strong>：人物、论文与链接均为虚构示例，请在 <code>assets/js/data.js</code> 中替换为你的真实资料。",
      demoClose: "关闭提示",
      copy: "复制",
      copied: "已复制",
      copyEmail: "复制邮箱",
      emailCopied: "邮箱地址已复制",
      bibCopy: "复制 BibTeX",
      bibCopied: "BibTeX 已复制",
      bibCopyFail: "复制失败，请手动选择文本复制",
      pubShown: "显示 {shown} / {total} 篇",
      pubEmptyTitle: "没有符合条件的论文",
      pubEmptyText: "请尝试其他主题或年份。",
      tags: { paper: "论文", talk: "报告", award: "获奖", service: "学术服务", team: "团队" },
      newsCount: "{n} 条动态",
      readMore: "查看详情",
      mailOpened: "正在打开你的邮件客户端…",
      backToTop: "返回顶部",
      focusLink: "了解详情",
      research: { questions: "核心问题", methods: "方法", scale: "尺度", selectedPubs: "代表性论文", figure: "图示" }
    },
    en: {
      skip: "Skip to content",
      search: {
        trigger: "Search",
        title: "Site search",
        placeholder: "Search pages, research, publications, or news…",
        emptyTitle: "No matching results",
        emptyText: "Try a shorter keyword, or switch to the other language to search there.",
        types: { page: "Page", research: "Research", publication: "Publication", news: "News", course: "Course" },
        keys: "↑↓ to select · Enter to open · Esc to close",
        hint: "Type to search across the site"
      },
      theme: {
        system: "Theme: System",
        light: "Theme: Light",
        dark: "Theme: Dark",
        switchTo: "Click to switch to: "
      },
      demo: "<strong>Demo site</strong>: the person, publications, and links are fictional placeholders. Replace them with your own content in <code>assets/js/data.js</code>.",
      demoClose: "Dismiss notice",
      copy: "Copy",
      copied: "Copied",
      copyEmail: "Copy email",
      emailCopied: "Email address copied",
      bibCopy: "Copy BibTeX",
      bibCopied: "BibTeX copied",
      bibCopyFail: "Copy failed. Please select and copy the text manually.",
      pubShown: "Showing {shown} of {total}",
      pubEmptyTitle: "No publications match these filters",
      pubEmptyText: "Try another topic or year.",
      tags: { paper: "Publication", talk: "Talk", award: "Award", service: "Service", team: "Team" },
      newsCount: "{n} updates",
      readMore: "Read more",
      mailOpened: "Opening your email app…",
      backToTop: "Back to top",
      focusLink: "Explore theme",
      research: { questions: "Key questions", methods: "Methods", scale: "Scale", selectedPubs: "Selected publications", figure: "Figure" }
    }
  }
};
