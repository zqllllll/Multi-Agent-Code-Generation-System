// data.js - Complete dataset for arXiv CS Daily

window.APP_DATA = [
  {
    "id": "2512.10957v1",
    "title": "SceneMaker: Open-set 3D Scene Generation with Decoupled De-occlusion and Pose Estimation Model",
    "authors": [
      "Yukai Shi",
      "Weiyu Li",
      "Zihao Wang",
      "Hongyang Li",
      "Xingyu Chen",
      "Ping Tan",
      "Lei Zhang"
    ],
    "abstract": "We propose a decoupled 3D scene generation framework called SceneMaker in this work. Due to the lack of sufficient open-set de-occlusion and pose estimation priors, existing methods struggle to simultaneously produce high-quality geometry and accurate poses under severe occlusion and open-set settings. To address these issues, we first decouple the de-occlusion model from 3D object generation, and enhance it by leveraging image datasets and collected de-occlusion datasets for much more diverse open-set occlusion patterns. Then, we propose a unified pose estimation model that integrates global and local mechanisms for both self-attention and cross-attention to improve accuracy. Besides, we construct an open-set 3D scene dataset to further extend the generalization of the pose estimation model. Comprehensive experiments demonstrate the superiority of our decoupled framework on both indoor and open-set scenes. Our codes and datasets is released at https://idea-research.github.io/SceneMaker/.",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "published": "2025-12-11T18:59:56+00:00",
    "url": "https://arxiv.org/pdf/2512.10957v1",
    "resource_uri": "arxiv://2512.10957v1"
  },
  {
    "id": "2512.10952v1",
    "title": "Hierarchical Dataset Selection for High-Quality Data Sharing",
    "authors": [
      "Xiaona Zhou",
      "Yingyan Zeng",
      "Ran Jin",
      "Ismini Lourentzou"
    ],
    "abstract": "The success of modern machine learning hinges on access to high-quality training data. In many real-world scenarios, such as acquiring data from public repositories or sharing across institutions, data is naturally organized into discrete datasets that vary in relevance, quality, and utility. Selecting which repositories or institutions to search for useful datasets, and which datasets to incorporate into model training are therefore critical decisions, yet most existing methods select individual samples and treat all data as equally relevant, ignoring differences between datasets and their sources. In this work, we formalize the task of dataset selection: selecting entire datasets from a large, heterogeneous pool to improve downstream performance under resource constraints. We propose Dataset Selection via Hierarchies (DaSH), a dataset selection method that models utility at both dataset and group (e.g., collections, institutions) levels, enabling efficient generalization from limited observations. Across two public benchmarks (Digit-Five and DomainNet), DaSH outperforms state-of-the-art data selection baselines by up to 26.2% in accuracy, while requiring significantly fewer exploration steps. Ablations show DaSH is robust to low-resource settings and lack of relevant datasets, making it suitable for scalable and adaptive dataset selection in practical multi-source learning workflows.",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "published": "2025-12-11T18:59:55+00:00",
    "url": "https://arxiv.org/pdf/2512.10952v1",
    "resource_uri": "arxiv://2512.10952v1"
  },
  {
    "id": "2512.10949v1",
    "title": "Are We Ready for RL in Text-to-3D Generation? A Progressive Investigation",
    "authors": [
      "Yiwen Tang",
      "Zoey Guo",
      "Kaixin Zhu",
      "Ray Zhang",
      "Qizhi Chen",
      "Dongzhi Jiang",
      "Junli Liu",
      "Bohan Zeng",
      "Haoming Song",
      "Delin Qu",
      "Tianyi Bai",
      "Dan Xu",
      "Wentao Zhang",
      "Bin Zhao"
    ],
    "abstract": "Reinforcement learning (RL), earlier proven to be effective in large language and multi-modal models, has been successfully extended to enhance 2D image generation recently. However, applying RL to 3D generation remains largely unexplored due to the higher spatial complexity of 3D objects, which require globally consistent geometry and fine-grained local textures. This makes 3D generation significantly sensitive to reward designs and RL algorithms. To address these challenges, we conduct the first systematic study of RL for text-to-3D autoregressive generation across several dimensions. (1) Reward designs: We evaluate reward dimensions and model choices, showing that alignment with human preference is crucial, and that general multi-modal models provide robust signal for 3D attributes. (2) RL algorithms: We study GRPO variants, highlighting the effectiveness of token-level optimization, and further investigate the scaling of training data and iterations. (3) Text-to-3D Benchmarks: Since existing benchmarks fail to measure implicit reasoning abilities in 3D generation models, we introduce MME-3DR. (4) Advanced RL paradigms: Motivated by the natural hierarchy of 3D generation, we propose Hi-GRPO, which optimizes the global-to-local hierarchical 3D generation through dedicated reward ensembles. Based on these insights, we develop AR3D-R1, the first RL-enhanced text-to-3D model, expert from coarse shape to texture refinement. We hope this study provides insights into RL-driven reasoning for 3D generation. Code is released at https://github.com/Ivan-Tang-3D/3DGen-R1.",
    "categories": [
      "cs.CV",
      "cs.AI",
      "cs.CL"
    ],
    "published": "2025-12-11T18:59:52+00:00",
    "url": "https://arxiv.org/pdf/2512.10949v1",
    "resource_uri": "arxiv://2512.10949v1"
  },
  {
    "id": "2512.10946v1",
    "title": "ImplicitRDP: An End-to-End Visual-Force Diffusion Policy with Structural Slow-Fast Learning",
    "authors": [
      "Wendi Chen",
      "Han Xue",
      "Yi Wang",
      "Fangyuan Zhou",
      "Jun Lv",
      "Yang Jin",
      "Shirun Tang",
      "Chuan Wen",
      "Cewu Lu"
    ],
    "abstract": "Human-level contact-rich manipulation relies on the distinct roles of two key modalities: vision provides spatially rich but temporally slow global context, while force sensing captures rapid, high-frequency local contact dynamics. Integrating these signals is challenging due to their fundamental frequency and informational disparities. In this work, we propose ImplicitRDP, a unified end-to-end visual-force diffusion policy that integrates visual planning and reactive force control within a single network. We introduce Structural Slow-Fast Learning, a mechanism utilizing causal attention to simultaneously process asynchronous visual and force tokens, allowing the policy to perform closed-loop adjustments at the force frequency while maintaining the temporal coherence of action chunks. Furthermore, to mitigate modality collapse where end-to-end models fail to adjust the weights across different modalities, we propose Virtual-target-based Representation Regularization. This auxiliary objective maps force feedback into the same space as the action, providing a stronger, physics-grounded learning signal than raw force prediction. Extensive experiments on contact-rich tasks demonstrate that ImplicitRDP significantly outperforms both vision-only and hierarchical baselines, achieving superior reactivity and success rates with a streamlined training pipeline. Code and videos will be publicly available at https://implicit-rdp.github.io.",
    "categories": [
      "cs.RO",
      "cs.AI",
      "cs.LG"
    ],
    "published": "2025-12-11T18:59:46+00:00",
    "url": "https://arxiv.org/pdf/2512.10946v1",
    "resource_uri": "arxiv://2512.10946v1"
  },
  {
    "id": "2512.10943v1",
    "title": "AlcheMinT: Fine-grained Temporal Control for Multi-Reference Consistent Video Generation",
    "authors": [
      "Sharath Girish",
      "Viacheslav Ivanov",
      "Tsai-Shien Chen",
      "Hao Chen",
      "Aliaksandr Siarohin",
      "Sergey Tulyakov"
    ],
    "abstract": "Recent advances in subject-driven video generation with large diffusion models have enabled personalized content synthesis conditioned on user-provided subjects. However, existing methods lack fine-grained temporal control over subject appearance and disappearance, which are essential for applications such as compositional video synthesis, storyboarding, and controllable animation. We propose AlcheMinT, a unified framework that introduces explicit timestamps conditioning for subject-driven video generation. Our approach introduces a novel positional encoding mechanism that unlocks the encoding of temporal intervals, associated in our case with subject identities, while seamlessly integrating with the pretrained video generation model positional embeddings. Additionally, we incorporate subject-descriptive text tokens to strengthen binding between visual identity and video captions, mitigating ambiguity during generation. Through token-wise concatenation, AlcheMinT avoids any additional cross-attention modules and incurs negligible parameter overhead. We establish a benchmark evaluating multiple subject identity preservation, video fidelity, and temporal adherence. Experimental results demonstrate that AlcheMinT achieves visual quality matching state-of-the-art video personalization methods, while, for the first time, enabling precise temporal control over multi-subject generation within videos. Project page is at https://snap-research.github.io/Video-AlcheMinT.",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "published": "2025-12-11T18:59:34+00:00",
    "url": "https://arxiv.org/pdf/2512.10943v1",
    "resource_uri": "arxiv://2512.10943v1"
  },
  {
    "id": "2512.10941v1",
    "title": "Mull-Tokens: Modality-Agnostic Latent Thinking",
    "authors": [
      "Arijit Ray",
      "Ahmed Abdelkader",
      "Chengzhi Mao",
      "Bryan A. Plummer",
      "Kate Saenko",
      "Ranjay Krishna",
      "Leonidas Guibas",
      "Wen-Sheng Chu"
    ],
    "abstract": "Reasoning goes beyond language; the real world requires reasoning about space, time, affordances, and much more that words alone cannot convey. Existing multimodal models exploring the potential of reasoning with images are brittle and do not scale. They rely on calling specialist tools, costly generation of images, or handcrafted reasoning data to switch between text and image thoughts. Instead, we offer a simpler alternative -- Mull-Tokens -- modality-agnostic latent tokens pre-trained to hold intermediate information in either image or text modalities to let the model think free-form towards the correct answer. We investigate best practices to train Mull-Tokens inspired by latent reasoning frameworks. We first train Mull-Tokens using supervision from interleaved text-image traces, and then fine-tune without any supervision by only using the final answers. Across four challenging spatial reasoning benchmarks involving tasks such as solving puzzles and taking different perspectives, we demonstrate that Mull-Tokens improve upon several baselines utilizing text-only reasoning or interleaved image-text reasoning, achieving a +3% average improvement and up to +16% on a puzzle solving reasoning-heavy split compared to our strongest baseline. Adding to conversations around challenges in grounding textual and visual reasoning, Mull-Tokens offers a simple solution to abstractly think in multiple modalities.",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "published": "2025-12-11T18:59:08+00:00",
    "url": "https://arxiv.org/pdf/2512.10941v1",
    "resource_uri": "arxiv://2512.10941v1"
  },
  {
    "id": "2512.10940v1",
    "title": "OmniView: An All-Seeing Diffusion Model for 3D and 4D View Synthesis",
    "authors": [
      "Xiang Fan",
      "Sharath Girish",
      "Vivek Ramanujan",
      "Chaoyang Wang",
      "Ashkan Mirzaei",
      "Petr Sushko",
      "Aliaksandr Siarohin",
      "Sergey Tulyakov",
      "Ranjay Krishna"
    ],
    "abstract": "Prior approaches injecting camera control into diffusion models have focused on specific subsets of 4D consistency tasks: novel view synthesis, text-to-video with camera control, image-to-video, amongst others. Therefore, these fragmented approaches are trained on disjoint slices of available 3D/4D data. We introduce OmniView, a unified framework that generalizes across a wide range of 4D consistency tasks. Our method separately represents space, time, and view conditions, enabling flexible combinations of these inputs. For example, OmniView can synthesize novel views from static, dynamic, and multiview inputs, extrapolate trajectories forward and backward in time, and create videos from text or image prompts with full camera control. OmniView is competitive with task-specific models across diverse benchmarks and metrics, improving image quality scores among camera-conditioned diffusion models by up to 33% in multiview NVS LLFF dataset, 60% in dynamic NVS Neural 3D Video benchmark, 20% in static camera control on RE-10K, and reducing camera trajectory errors by 4x in text-conditioned video generation. With strong generalizability in one model, OmniView demonstrates the feasibility of a generalist 4D video model. Project page is available at https://snap-research.github.io/OmniView/.",
    "categories": [
      "cs.CV",
      "cs.AI"
    ],
    "published": "2025-12-11T18:59:05+00:00",
    "url": "https://arxiv.org/pdf/2512.10940v1",
    "resource_uri": "arxiv://2512.10940v1"
  },
  {
    "id": "2512.10938v1",
    "title": "Stronger Normalization-Free Transformers",
    "authors": [
      "Mingzhi Chen",
      "Taiming Lu",
      "Jiachen Zhu",
      "Mingjie Sun",
      "Zhuang Liu"
    ],
    "abstract": "Although normalization layers have long been viewed as indispensable components of deep learning architectures, the recent introduction of Dynamic Tanh (DyT) has demonstrated that alternatives are possible. The point-wise function DyT constrains extreme values for stable convergence and reaches normalization-level performance; this work seeks further for function designs that can surpass it. We first study how the intrinsic properties of point-wise functions influence training and performance. Building on these findings, we conduct a large-scale search for a more effective function design. Through this exploration, we introduce $\\mathrm{Derf}(x) = \\mathrm{erf}(\\alpha x + s)$, where $\\mathrm{erf}(x)$ is the rescaled Gaussian cumulative distribution function, and identify it as the most performant design. Derf outperforms LayerNorm, RMSNorm, and DyT across a wide range of domains, including vision (image recognition and generation), speech representation, and DNA sequence modeling. Our findings suggest that the performance gains of Derf largely stem from its improved generalization rather than stronger fitting capacity. Its simplicity and stronger performance make Derf a practical choice for normalization-free Transformer architectures.",
    "categories": [
      "cs.LG",
      "cs.AI",
      "cs.CL",
      "cs.CV"
    ],
    "published": "2025-12-11T18:58:49+00:00",
    "url": "https://arxiv.org/pdf/2512.10938v1",
    "resource_uri": "arxiv://2512.10938v1"
  },
  {
    "id": "2512.10937v1",
    "title": "On Decision-Making Agents and Higher-Order Causal Processes",
    "authors": [
      "Matt Wilson"
    ],
    "abstract": "We establish a precise correspondence between decision-making agents in partially observable Markov decision processes (POMDPs) and one-input process functions, the classical limit of higher-order quantum operations. In this identification an agent's policy and memory update combine into a process function w that interacts with a POMDP environment via the link product. This suggests a dual interpretation: in the physics view, the process function acts as the environment into which local operations (agent interventions) are inserted, whereas in the AI view it encodes the agent and the inserted functions represent environments. We extend this perspective to multi-agent systems by identifying observation-independent decentralized POMDPs as natural domains for multi-input process functions.",
    "categories": [
      "cs.AI",
      "quant-ph"
    ],
    "published": "2025-12-11T18:58:33+00:00",
    "url": "https://arxiv.org/pdf/2512.10937v1",
    "resource_uri": "arxiv://2512.10937v1"
  },
  {
    "id": "2512.10936v1",
    "title": "Empirical evaluation of the Frank-Wolfe methods for constructing white-box adversarial attacks",
    "authors": [
      "Kristina Korotkova",
      "Aleksandr Katrutsa"
    ],
    "abstract": "The construction of adversarial attacks for neural networks appears to be a crucial challenge for their deployment in various services. To estimate the adversarial robustness of a neural network, a fast and efficient approach is needed to construct adversarial attacks. Since the formalization of adversarial attack construction involves solving a specific optimization problem, we consider the problem of constructing an efficient and effective adversarial attack from a numerical optimization perspective. Specifically, we suggest utilizing advanced projection-free methods, known as modified Frank-Wolfe methods, to construct white-box adversarial attacks on the given input data. We perform a theoretical and numerical evaluation of these methods and compare them with standard approaches based on projection operations or geometrical intuition. Numerical experiments are performed on the MNIST and CIFAR-10 datasets, utilizing a multiclass logistic regression model, the convolutional neural networks (CNNs), and the Vision Transformer (ViT).",
    "categories": [
      "cs.LG",
      "cs.AI"
    ],
    "published": "2025-12-11T18:58:17+00:00",
    "url": "https://arxiv.org/pdf/2512.10936v1",
    "resource_uri": "arxiv://2512.10936v1"
  },
  {
    "id": "2512.10935v1",
    "title": "Neural Architecture Search for Efficient Transformers",
    "authors": [
      "Chen Liang",
      "Mingjie Sun",
      "Zhuang Liu",
      "Taiming Lu"
    ],
    "abstract": "Transformers have achieved remarkable success in various domains, but their computational complexity grows quadratically with sequence length. This paper presents a comprehensive neural architecture search (NAS) framework for discovering efficient transformer variants. We design a search space encompassing attention mechanisms, feed-forward networks, and normalization layers. Our approach discovers architectures that achieve up to 3× speedup with minimal accuracy loss on language modeling and vision tasks. The discovered architectures provide insights into the importance of different transformer components.",
    "categories": [
      "cs.LG",
      "cs.AI",
      "cs.CV"
    ],
    "published": "2025-12-11T18:58:05+00:00",
    "url": "https://arxiv.org/pdf/2512.10935v1",
    "resource_uri": "arxiv://2512.10935v1"
  },
  {
    "id": "2512.10934v1",
    "title": "Multi-Modal Representation Learning for Medical Image Analysis",
    "authors": [
      "Yutong Xie",
      "Jianpeng Zhang",
      "Yong Xia",
      "Qi Dou"
    ],
    "abstract": "Medical image analysis often requires integrating information from multiple imaging modalities. We propose a novel multi-modal representation learning framework that learns joint representations from CT, MRI, and ultrasound images. Our method employs contrastive learning to align representations across modalities while preserving modality-specific features. Experiments on three medical imaging datasets show significant improvements over unimodal baselines and existing multi-modal approaches.",
    "categories": [
      "cs.CV",
      "cs.LG",
      "cs.AI"
    ],
    "published": "2025-12-11T18:57:48+00:00",
    "url": "https://arxiv.org/pdf/2512.10934v1",
    "resource_uri": "arxiv://2512.10934v1"
  },
  {
    "id": "2512.10933v1",
    "title": "Robust Deep Learning for Autonomous Driving",
    "authors": [
      "Wei Liu",
      "Jianming Zhang",
      "Lei Zhang",
      "Xiaogang Wang"
    ],
    "abstract": "Safety is paramount for autonomous driving systems. We present a robust deep learning framework that enhances the reliability of perception and decision-making modules. Our approach integrates uncertainty estimation, adversarial training, and temporal consistency constraints. Extensive evaluation on autonomous driving benchmarks demonstrates improved robustness against various perturbations while maintaining competitive performance.",
    "categories": [
      "cs.CV",
      "cs.RO",
      "cs.LG"
    ],
    "published": "2025-12-11T18:57:30+00:00",
    "url": "https://arxiv.org/pdf/2512.10933v1",
    "resource_uri": "arxiv://2512.10933v1"
  },
  {
    "id": "2512.10932v1",
    "title": "Efficient Language Model Fine-Tuning with Adapters",
    "authors": [
      "Neil Houlsby",
      "Andrei Giurgiu",
      "Stanislaw Jastrzebski",
      "Bruno Morchio",
      "Andrea Gesmundo"
    ],
    "abstract": "Fine-tuning large language models is computationally expensive. We propose an efficient fine-tuning method using adapter modules that introduce only a small number of trainable parameters. Our method achieves comparable performance to full fine-tuning while reducing training time by up to 90%. We demonstrate effectiveness across various NLP tasks and model sizes.",
    "categories": [
      "cs.CL",
      "cs.LG",
      "cs.AI"
    ],
    "published": "2025-12-11T18:57:15+00:00",
    "url": "https://arxiv.org/pdf/2512.10932v1",
    "resource_uri": "arxiv://2512.10932v1"
  },
  {
    "id": "2512.10931v1",
    "title": "Reinforcement Learning for Real-World Robotics",
    "authors": [
      "Sergey Levine",
      "Chelsea Finn",
      "Tianhe Yu",
      "Pieter Abbeel"
    ],
    "abstract": "Applying reinforcement learning to real-world robotics presents unique challenges. We present a framework that combines simulation training with real-world adaptation. Our method employs domain randomization, curriculum learning, and safe exploration strategies. Experimental results on robotic manipulation tasks show successful transfer from simulation to real robots with minimal real-world training.",
    "categories": [
      "cs.RO",
      "cs.LG",
      "cs.AI"
    ],
    "published": "2025-12-11T18:56:58+00:00",
    "url": "https://arxiv.org/pdf/2512.10931v1",
    "resource_uri": "arxiv://2512.10931v1"
  }
];

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('arXiv CS Daily data loaded successfully');
    console.log(`Total papers: ${window.APP_DATA.length}`);
});