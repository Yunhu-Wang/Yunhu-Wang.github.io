/* ==========================================================================
   content.js — 个人主页的「内容文件」
   --------------------------------------------------------------------------
   【小白修改说明】
   1. 只改英文双引号 " " 里面的文字；不要改外面的符号。
   2. 每篇论文用一对大括号 { ... } 包起来，论文之间用英文逗号 , 隔开。
   3. 字符串内部如果要用双引号，请改用单引号 '，例如 'Advanced Mathematics'。
   4. 改完保存（Ctrl + S），双击 index.html 刷新查看。
   5. 如果网页变空白：多半是漏了逗号、引号或大括号。把最近改的地方检查一遍，
      或看同目录下的「使用说明.md」。
   6. 不想碰代码？双击 editor.html，用表单修改后导出新的 content.js 覆盖本文件。
   ========================================================================== */

const SITE = {

  /* ---------- 1. 基本信息 ---------- */
  profile: {
    name: "Yunhu Wang",
    role: "Professor of Mathematics · Supervisor of Master's and Doctoral Students",
    department: "College of Science, Shanghai Maritime University",
    location: "Shanghai, China",
    email: "yhwang_smu@shmtu.edu.cn",
    // 首页大标题下方的一句话简介
    tagline: "I work in soliton theory and integrable systems, studying exact solutions, integrability structures, and nonlinear wave dynamics through symbolic computation.",
    lastUpdated: "December 2026"
  },

  /* ---------- 2. 研究介绍 ---------- */
  researchIntro: [
    "My research sits at the intersection of nonlinear mathematical physics, integrable systems, and symbolic computation. I am interested in how nonlinear evolution equations—the mathematics behind waves in fluids and other continuous media—can be solved exactly, and in what those solutions reveal about wave interactions.",
    "This work spans Bell-polynomial and bilinear methods, Bäcklund transformations, symmetry analysis, and computer-algebra tools. More recent projects extend these themes to time-fractional equations and physics-informed neural networks for strongly nonlinear waves."
  ],

  researchKeywords: [
    "Soliton theory",
    "Integrable systems",
    "Symbolic computation",
    "Nonlinear waves",
    "Fractional PDEs",
    "Physics-informed modeling"
  ],

  /* ---------- 3. 研究方向（4 个主题） ---------- */
  researchThemes: [
    {
      title: "Integrability & symbolic computation",
      description: "Testing and exploiting integrability through Bell polynomials, bilinear forms, Lax pairs, conservation laws, and computer-algebra packages such as PDEBellII."
    },
    {
      title: "Exact solutions & Bäcklund transformations",
      description: "Constructing solitons, lumps, rational solutions, and periodic waves with consistent tanh expansion, consistent Riccati expansion, and bilinear or Bäcklund methods."
    },
    {
      title: "Nonlinear wave interactions",
      description: "Understanding soliton–cnoidal waves, lump–stripe patterns, fusion and fission phenomena, and quasi-periodic-to-soliton transitions."
    },
    {
      title: "Fractional & data-driven models",
      description: "Extending symmetry and conservation-law analysis to time-fractional equations, and using physics-informed neural networks to model nonlinear evolution and internal solitary waves."
    }
  ],

  /* ---------- 4. 论文列表 ----------
     每篇论文的格式：
     {
       year: 2026,                                  // 年份（数字，不加引号）
       title: "论文标题",
       authors: "作者1, 作者2 and Yunhu Wang",       // 你的名字会自动加粗
       journal: "期刊名称",
       details: "卷(期), 页码或文章号",
       doi: "10.xxxx/xxxxx",                        // 有 DOI 就填 doi
       tags: []                                     // 可选标签，如 ["ESI Highly Cited"]、["In Chinese"]
     }

     如果论文没有 DOI，把 doi 那一行换成：
       url: "https://完整的论文链接",
     ------------------------------------------------------------------ */

  publications: [

    // ==================== 2026 ====================
    {
      year: 2026,
      title: "Physics-informed modeling of strongly nonlinear internal solitary waves via the Gardner–Kawahara equation",
      authors: "Rui Zhao and Yunhu Wang",
      journal: "Physical Review E",
      details: "114, 065308",
      doi: "10.1103/7XCZ-CZMK",
      tags: []
    },
    {
      year: 2026,
      title: "Physics-informed neural networks with Riccati-type pseudopotential constraints for solving nonlinear evolution equations",
      authors: "Junchao Wan, Hui Wang and Yunhu Wang",
      journal: "Chaos: An Interdisciplinary Journal of Nonlinear Science",
      details: "36, 093145",
      doi: "10.1063/5.0348469",
      tags: []
    },
    {
      year: 2026,
      title: "Wronskian solutions and linear superposition of the (2+1)-dimensional Hirota–Satsuma–Ito equation",
      authors: "Mengli Li, Wang Tan, Yunhu Wang and Hui Wang",
      journal: "The European Physical Journal B",
      details: "99, 133",
      doi: "10.1140/epjb/s10051-026-01244-w",
      tags: []
    },
    {
      year: 2026,
      title: "Nonlinearization, Bäcklund transformation, and quasi-periodic waves solutions of a seventh-order breaking soliton mKdV equation",
      authors: "Zhuoya Chen and Yunhu Wang",
      journal: "Wave Motion",
      details: "147, 103799",
      doi: "10.1016/j.wavemoti.2026.103799",
      tags: []
    },
    {
      year: 2026,
      title: "Symmetry analysis and fractional effects of the (2+1)-dimensional time-fractional Bogoyavlensky–Konoplechenko equation",
      authors: "Hui Wang, Tao Ling and Yunhu Wang",
      journal: "Physics Letters A",
      details: "585, 131671",
      doi: "10.1016/j.physleta.2026.131671",
      tags: []
    },

    // ==================== 2025 ====================
    {
      year: 2025,
      title: "The (2+1)-dimensional generalized fifth-order KdV equation in its time-fractional form: Lie point symmetries, exact solutions and conservation laws",
      authors: "Tao Ling, Hui Wang and Yunhu Wang",
      journal: "Modern Physics Letters B",
      details: "40(5), 2650007",
      doi: "10.1142/S0217984926500077",
      tags: []
    },
    {
      year: 2025,
      title: "Wronskian determinant solutions for the (3+1)-dimensional Hirota–Satsuma–Ito-like equation",
      authors: "Wang Tan, Yunhu Wang and Yizhi Zhou",
      journal: "The European Physical Journal Special Topics",
      details: "234, 5653–5664",
      doi: "10.1140/epjs/s11734-025-01860-0",
      tags: []
    },
    {
      year: 2025,
      title: "Numerical simulation on multi-periodic wave solutions for the (2+1)-dimensional generalized Nizhnik–Novikov–Veselov equation",
      authors: "Yutao Gong and Yunhu Wang",
      journal: "The European Physical Journal Plus",
      details: "140, 626",
      doi: "10.1140/epjp/s13360-025-06567-8",
      tags: []
    },
    {
      year: 2025,
      title: "Bilinear Bäcklund transformation method to the quasi-periodic wave solutions of the associated Camassa–Holm equation",
      authors: "Wanting Tang, Hui Wang and Yunhu Wang",
      journal: "Applied Mathematics Letters",
      details: "171, 109671",
      doi: "10.1016/j.aml.2025.109671",
      tags: []
    },
    {
      year: 2025,
      title: "The (2+1)-dimensional time-fractional Kundu–Mukherjee–Naskar equation: Lie point symmetries, exact solutions and conservation laws",
      authors: "Tao Ling, Hui Wang and Yunhu Wang",
      journal: "Chinese Journal of Physics",
      details: "96, 700–715",
      doi: "10.1016/j.cjph.2025.05.004",
      tags: []
    },
    {
      year: 2025,
      title: "Numerical investigation on the 3-periodic wave solutions of (1+1)-dimensional and (2+1)-dimensional integrable equations",
      authors: "Yutao Gong, Yunhu Wang and Huanhe Dong",
      journal: "Chaos, Solitons & Fractals",
      details: "199, 116609",
      doi: "10.1016/j.chaos.2025.116609",
      tags: []
    },
    {
      year: 2025,
      title: "Quasiperiodic-to-soliton conversions and their mechanisms of the (3+1)-dimensional generalized Kadomtsev–Petviashvili equation",
      authors: "Shuang Zhao, Hui Wang and Yunhu Wang",
      journal: "Wave Motion",
      details: "134, 103505",
      doi: "10.1016/j.wavemoti.2025.103505",
      tags: []
    },

    // ==================== 2024 ====================
    {
      year: 2024,
      title: "Nonlinear wave solutions and dynamics analysis of the generalized (2+1)-dimensional Boiti–Leon–Manna–Pempinelli equation",
      authors: "Junxiu Sun and Yunhu Wang",
      journal: "Mathematica Applicata",
      details: "37(4), 1103–1113",
      url: "https://d.wanfangdata.com.cn/periodical/yingysx202404021",
      articleNumber: "1001-9847(2024)04-1103-11",
      tags: ["In Chinese"]
    },
    {
      year: 2024,
      title: "Optimal system, symmetry reductions and exact solutions of the (2+1)-dimensional seventh-order Caudrey–Dodd–Gibbon–KP equation",
      authors: "Mengyao Qin, Yunhu Wang and Manwai Yuen",
      journal: "Symmetry",
      details: "16(4), 403",
      doi: "10.3390/sym16040403",
      tags: []
    },
    {
      year: 2024,
      title: "The (2+1)-dimensional generalized Benjamin–Ono equation: Nonlocal symmetry, CTE solvability and interaction solutions",
      authors: "Yueying Wu and Yunhu Wang",
      journal: "Applied Mathematics Letters",
      details: "153, 109060",
      doi: "10.1016/j.aml.2024.109060",
      tags: []
    },
    {
      year: 2024,
      title: "Localized wave solutions and interactions of the (2+1)-dimensional Hirota–Satsuma–Ito equation",
      authors: "Qiankun Gong, Hui Wang and Yunhu Wang",
      journal: "Chinese Physics B",
      details: "33(4), 040505",
      doi: "10.1088/1674-1056/ad1f4c",
      tags: []
    },

    // ==================== 2023 ====================
    {
      year: 2023,
      title: "Lump solutions, interaction solutions and breather solutions of generalized (3+1)-dimensional KdV equations",
      authors: "Minghui Yu and Yunhu Wang",
      journal: "Applied Mathematics and Mechanics",
      details: "44(8), 1007–1016",
      doi: "10.21656/1000-0887.430353",
      tags: ["In Chinese"]
    },

    // ==================== 2022 ====================
    {
      year: 2022,
      title: "Harmonic solutions and weak solutions of two-dimensional rotational incompressible Euler equations",
      authors: "Yang Chen, Yunhu Wang and Man-Wai Yuen",
      journal: "Partial Differential Equations in Applied Mathematics",
      details: "5, 100336",
      doi: "10.1016/j.padiff.2022.100336",
      tags: []
    },

    // ==================== 2021 ====================
    {
      year: 2021,
      title: "Lump-type solutions, interaction solutions, and periodic lump solutions of the generalized (3+1)-dimensional Burgers equation",
      authors: "Chun-Na Gao and Yunhu Wang",
      journal: "Modern Physics Letters B",
      details: "35(6), 2150107",
      doi: "10.1142/S0217984921501074",
      tags: []
    },
    {
      year: 2021,
      title: "Nonautonomous lump solutions for a variable-coefficient Kadomtsev–Petviashvili equation",
      authors: "Yunhu Wang",
      journal: "Applied Mathematics Letters",
      details: "119, 107201",
      doi: "10.1016/j.aml.2021.107201",
      tags: []
    },

    // ==================== 2019 ====================
    {
      year: 2019,
      title: "Construction of rational solutions for the (2+1)-dimensional Broer–Kaup system",
      authors: "Yunhu Wang",
      journal: "Modern Physics Letters B",
      details: "33(30), 1950377",
      doi: "10.1142/S0217984919503779",
      tags: []
    },
    {
      year: 2019,
      title: "Exact solutions to the bidirectional SK–Ramani equation",
      authors: "Jia-Hui Zou and Yunhu Wang",
      journal: "Communications in Mathematical Research",
      details: "35(4), 289–300",
      doi: "10.13447/j.1674-5647.2019.04.01",
      tags: []
    },
    {
      year: 2019,
      title: "Lump-stripe interaction solutions to the potential Yu–Toda–Sasa–Fukuyama equation",
      authors: "Tao Fang and Yunhu Wang",
      journal: "Analysis and Mathematical Physics",
      details: "9(3), 1481–1495",
      doi: "10.1007/s13324-018-0255-3",
      tags: []
    },
    {
      year: 2019,
      title: "High-order lump-type solutions and their interaction solutions to a (3+1)-dimensional nonlinear evolution equation",
      authors: "Tao Fang, Hui Wang, Yunhu Wang and Wen-Xiu Ma",
      journal: "Communications in Theoretical Physics",
      details: "71, 927–934",
      doi: "10.1088/0253-6102/71/8/927",
      tags: []
    },
    {
      year: 2019,
      title: "Lump-type solution, rogue wave, fusion and fission phenomena for the (2+1)-dimensional Caudrey–Dodd–Gibbon–Kotera–Sawada equation",
      authors: "Tao Fang, Chun-Na Gao, Hui Wang and Yunhu Wang",
      journal: "Modern Physics Letters B",
      details: "33(18), 1950198",
      doi: "10.1142/S0217984919501987",
      tags: []
    },

    // ==================== 2018 ====================
    {
      year: 2018,
      title: "Lump-type solutions and lump solutions for the (2+1)-dimensional generalized Bogoyavlensky–Konopelchenko equation",
      authors: "Qiang Li, Temuer Chaolu and Yunhu Wang",
      journal: "Computers & Mathematics with Applications",
      details: "77(8), 2077–2085",
      doi: "10.1016/j.camwa.2018.12.011",
      tags: []
    },
    {
      year: 2018,
      title: "Lump solutions of a new extended (2+1)-dimensional Boussinesq equation",
      authors: "Hui Wang, Yunhu Wang, Wen-Xiu Ma and Chaolu Temuer",
      journal: "Modern Physics Letters B",
      details: "32(31), 1850376",
      doi: "10.1142/S0217984918503761",
      tags: []
    },
    {
      year: 2018,
      title: "Interaction solutions for a dimensionally reduced Hirota bilinear equation",
      authors: "Tao Fang and Yunhu Wang",
      journal: "Computers & Mathematics with Applications",
      details: "76, 1476–1485",
      doi: "10.1016/j.camwa.2018.05.043",
      tags: []
    },
    {
      year: 2018,
      title: "A coupled KdV system: consistent tanh expansion, soliton–cnoidal wave solutions and nonlocal symmetries",
      authors: "Yunhu Wang and Hui Wang",
      journal: "Chinese Journal of Physics",
      details: "56(2), 598–604",
      doi: "10.1016/j.cjph.2018.02.009",
      tags: []
    },
    {
      year: 2018,
      title: "Interaction solutions for a reduced extended (3+1)-dimensional Jimbo–Miwa equation",
      authors: "Yunhu Wang, Hui Wang, Huan-He Dong, Hong-Sheng Zhang and Chaolu Temuer",
      journal: "Nonlinear Dynamics",
      details: "92(2), 487–497",
      doi: "10.1007/s11071-018-4070-z",
      tags: []
    },
    {
      year: 2018,
      title: "Interaction solutions of a (2+1)-dimensional dispersive long wave system",
      authors: "Hui Wang, Yunhu Wang and Huan-He Dong",
      journal: "Computers & Mathematics with Applications",
      details: "75(8), 2625–2628",
      doi: "10.1016/j.camwa.2017.12.032",
      tags: []
    },

    // ==================== 2017 ====================
    {
      year: 2017,
      title: "Exact interaction solutions of an extended (2+1)-dimensional shallow water wave equation",
      authors: "Yunhu Wang, Hui Wang, Hong-Sheng Zhang and Chaolu Temuer",
      journal: "Communications in Theoretical Physics",
      details: "68(2), 165–169",
      doi: "10.1088/0253-6102/68/2/165",
      tags: []
    },
    {
      year: 2017,
      title: "Nonlocal symmetry, CRE solvability and soliton–cnoidal solutions of the (2+1)-dimensional modified KdV–Calogero–Bogoyavlenkskii–Schiff equation",
      authors: "Yunhu Wang and Hui Wang",
      journal: "Nonlinear Dynamics",
      details: "89(1), 235–241",
      doi: "10.1007/s11071-017-3449-6",
      tags: []
    },
    {
      year: 2017,
      title: "CRE solvability and soliton–cnoidal wave interaction solutions of the dissipative (2+1)-dimensional AKNS equation",
      authors: "Hui Wang and Yunhu Wang",
      journal: "Applied Mathematics Letters",
      details: "69, 161–167",
      doi: "10.1016/j.aml.2017.02.007",
      tags: []
    },

    // ==================== 2016 ====================
    {
      year: 2016,
      title: "Bell polynomials approach for two higher-order KdV-type equations in fluids",
      authors: "Yunhu Wang and Yong Chen",
      journal: "Nonlinear Analysis: Real World Applications",
      details: "31, 533–551",
      doi: "10.1016/j.nonrwa.2016.03.005",
      tags: []
    },

    // ==================== 2014 ====================
    {
      year: 2014,
      title: "Lax pair, conservation laws, and multi-shock wave solutions of the DJKM equation with Bell polynomials and symbolic computation",
      authors: "Yunhu Wang, Hui Wang and Temuer Chaolu",
      journal: "Nonlinear Dynamics",
      details: "78(2), 1101–1107",
      doi: "10.1007/s11071-014-1499-6",
      tags: []
    },
    {
      year: 2014,
      title: "On the integrability of the (1+1)-dimensional and (2+1)-dimensional Ito equations",
      authors: "Yunhu Wang",
      journal: "Mathematical Methods in the Applied Sciences",
      details: "38(1), 138–144",
      doi: "10.1002/mma.3056",
      tags: []
    },
    {
      year: 2014,
      title: "Symmetry analysis and CTE solvability for the (2+1)-dimensional Boiti–Leon–Pempinelli equation",
      authors: "Yunhu Wang and Hui Wang",
      journal: "Physica Scripta",
      details: "89(12), 125203",
      doi: "10.1088/0031-8949/89/12/125203",
      tags: []
    },
    {
      year: 2014,
      title: "Integrability for the generalised variable-coefficient fifth-order Korteweg–de Vries equation with Bell polynomials",
      authors: "Yunhu Wang, Temuer Chaolu and Yun-Qing Yang",
      journal: "Applied Mathematics Letters",
      details: "29, 13–19",
      doi: "10.1016/j.aml.2013.10.007",
      tags: []
    },
    {
      year: 2014,
      title: "CTE method to the interaction solutions of Boussinesq–Burgers equations",
      authors: "Yunhu Wang",
      journal: "Applied Mathematics Letters",
      details: "38, 100–105",
      doi: "10.1016/j.aml.2014.07.014",
      tags: []
    },
    {
      year: 2014,
      title: "PDEBellII: A Maple package for finding bilinear forms, bilinear Bäcklund transformations, Lax pairs and conservation laws of the KdV-type equations",
      authors: "Qian Miao, Yunhu Wang, Yong Chen and Yun-Qing Yang",
      journal: "Computer Physics Communications",
      details: "185, 357–367",
      doi: "10.1016/j.cpc.2013.09.005",
      tags: []
    },
    {
      year: 2014,
      title: "Riccati-type Bäcklund transformations of nonisospectral and generalized variable-coefficient KdV equations",
      authors: "Yun-Qing Yang, Yunhu Wang, Xin Li and Xue-Ping Cheng",
      journal: "Chinese Physics B",
      details: "23(3), 030506",
      doi: "10.1088/1674-1056/23/3/030506",
      tags: []
    },

    // ==================== 2013 ====================
    {
      year: 2013,
      title: "A symmetry-preserving difference scheme for high dimensional nonlinear evolution equations",
      authors: "Xiang-Peng Xin, Yong Chen and Yunhu Wang",
      journal: "Chinese Physics B",
      details: "22(6), 060201",
      doi: "10.1088/1674-1056/22/6/060201",
      tags: []
    },
    {
      year: 2013,
      title: "The integrability of an extended fifth-order KdV equation with Riccati-type pseudopotential",
      authors: "Yunhu Wang and Yong Chen",
      journal: "Pramana – Journal of Physics",
      details: "81(5), 737–746",
      doi: "10.1007/s12043-013-0607-3",
      tags: []
    },
    {
      year: 2013,
      title: "Binary Bell polynomials manipulations on the integrability of a generalized (2+1)-dimensional Korteweg–de Vries equation",
      authors: "Yunhu Wang and Yong Chen",
      journal: "Journal of Mathematical Analysis and Applications",
      details: "400(2), 624–634",
      doi: "10.1016/j.jmaa.2012.11.028",
      tags: []
    },
    {
      year: 2013,
      title: "Integrability of extended (2+1)-dimensional shallow water wave equation with Bell polynomials",
      authors: "Yunhu Wang and Yong Chen",
      journal: "Chinese Physics B",
      details: "22(5), 050509",
      doi: "10.1088/1674-1056/22/5/050509",
      tags: []
    },

    // ==================== 2012 ====================
    {
      year: 2012,
      title: "Conservation laws and self-consistent sources for a super integrable equation hierarchy",
      authors: "Yunhu Wang and Yong Chen",
      journal: "Communications in Nonlinear Science and Numerical Simulation",
      details: "17, 2292–2298",
      doi: "10.1016/j.cnsns.2011.09.034",
      tags: []
    },
    {
      year: 2012,
      title: "Non-local symmetry of the Lax equation related to Riccati-type pseudopotential",
      authors: "Yunhu Wang, Yong Chen and Xiang-Peng Xin",
      journal: "Chinese Physics Letters",
      details: "29(12), 120503",
      doi: "10.1088/0256-307X/29/12/120503",
      tags: []
    },
    {
      year: 2012,
      title: "Bäcklund transformations and solutions of a generalized Kadomtsev–Petviashvili equation",
      authors: "Yunhu Wang and Yong Chen",
      journal: "Communications in Theoretical Physics",
      details: "57(2), 217–222",
      doi: "10.1088/0253-6102/57/2/10",
      tags: []
    },
    {
      year: 2012,
      title: "Integrability of the modified generalised Vakhnenko equation",
      authors: "Yunhu Wang and Yong Chen",
      journal: "Journal of Mathematical Physics",
      details: "53, 123504",
      doi: "10.1063/1.4764845",
      tags: []
    },

    // ==================== 2011 ====================
    {
      year: 2011,
      title: "Binary Bell polynomials, bilinear approach to exact periodic wave solutions of (2+1)-dimensional nonlinear evolution equations",
      authors: "Yunhu Wang and Yong Chen",
      journal: "Communications in Theoretical Physics",
      details: "56(4), 672–678",
      doi: "10.1088/0253-6102/56/4/14",
      tags: []
    },

    // ==================== 2010 ====================
    {
      year: 2010,
      title: "Painlevé property of the modified C-KdV equation and its exact solutions",
      authors: "Hui Wang, Huan-He Dong, Yunhu Wang and Xin-Zeng Wang",
      journal: "Chinese Physics B",
      details: "19(6), 060202",
      doi: "10.1088/1674-1056/19/6/060202",
      tags: []
    },
    {
      year: 2010,
      title: "Two families generalization of AKNS hierarchies and their Hamiltonian structures",
      authors: "Yunhu Wang, Xiang-Qian Liang and Hui Wang",
      journal: "Modern Physics Letters B",
      details: "24(8), 791–805",
      doi: "10.1142/S021798491002286X",
      tags: []
    },
    {
      year: 2010,
      title: "Two new expanding Lie algebras and their integrable models",
      authors: "Yunhu Wang, Huan-He Dong, Bai-Ying He and Hui Wang",
      journal: "Communications in Theoretical Physics",
      details: "53(4), 619–623",
      doi: "10.1088/0253-6102/53/4/06",
      tags: []
    }

  ]
};
