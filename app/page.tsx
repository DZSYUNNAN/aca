'use client';

import { useState, useEffect } from 'react';

export default function Page() {
    const [activeSection, setActiveSection] = useState('about');
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const academicUpdates = [];

    const publications = [
        {
            title: 'ACL-Net: Attribute-aware Contrastive Learning Network for Medical Image Fusion',
            authors:
                'Liu, Yanyu and Hou, Ruichao and Ding, Zhaisheng and Zhou, Dongming and Cao, Jinde',
            venue: 'IEEE Signal Processing Letters, 2025',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 3.201',
        },
        {
            title: 'Fighting against forest fire: A lightweight real-time detection approach for forest fire based on synthetic images',
            authors:
                'Wang, Guanbo and Li, Haiyan and Xiao, Qing and Yu, Pengfei and Ding, Zhaisheng and Wang, Zongshan and Xie, Shidong',
            venue: 'Expert Systems with Applications, 2025',
            type: '期刊论文',
            impact: 'SCI Q1, IF: 8.665',
        },
        {
            title: 'SCDFuse: A semantic complementary distillation framework for joint infrared and visible image fusion and denoising',
            authors:
                'Xie, Shidong and Li, Haiyan and Zang, Yongsheng and Cao, Jinde and Zhou, Dongming and Tan, Mingchuan and Ding, Zhaisheng and Wang, Guanbo',
            venue: 'Knowledge-Based Systems, 2025',
            type: '期刊论文',
            impact: 'SCI Q1, IF: 8.139',
        },
        {
            title: 'FADSiamNet: feature affinity drift siamese network for RGB-T target tracking',
            authors:
                'Li, Haiyan and Cao, Yonghui and Guo, Lei and Chen, Quan and Ding, Zhaisheng and Xie, Shidong',
            venue: 'International Journal of Machine Learning and Cybernetics, 2025',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 4.377',
        },
        {
            title: 'X modality assisting RGBT object tracking',
            authors:
                'Ding, Zhaisheng and Li, Haiyan and Hou, Ruichao and Liu, Yanyu and Xie, Shidong',
            venue: 'Applied Intelligence, 2025',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 5.019',
        },
        {
            title: 'M4FNet: Multimodal medical image fusion network via multi-receptive-field and multi-scale feature integration',
            authors:
                'Ding, Zhaisheng and Li, Haiyan and Guo, Yi and Zhou, Dongming and Liu, Yanyu and Xie, Shidong',
            venue: 'Computers in Biology and Medicine, 2023',
            type: '期刊论文',
            impact: 'SCI Q1, IF: 7.700',
        },
        {
            title: 'An improved hybrid network with a transformer module for medical image fusion',
            authors:
                'Liu, Yanyu and Zang, Yongsheng and Zhou, Dongming and Cao, Jinde and Nie, Rencan and Hou, Ruichao and Ding, Zhaisheng and Mei, Jiatian',
            venue: 'IEEE Journal of Biomedical and Health Informatics, 2023',
            type: '期刊论文',
            impact: 'SCI Q1, IF: 7.021',
        },
        {
            title: 'A robust infrared and visible image fusion framework via multi-receptive-field attention and color visual perception',
            authors:
                'Ding, Zhaisheng and Li, Haiyan and Zhou, Dongming and Liu, Yanyu and Hou, Ruichao',
            venue: 'Applied Intelligence, 2023',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 5.019',
        },
        {
            title: 'Green fluorescent protein and phase contrast image fusion via Spectral TV filter-based decomposition',
            authors:
                'Liu, Yanyu and Zhou, Dongming and Nie, Rencan and Hou, Ruichao and Ding, Zhaisheng and Xia, Weidai and Li, Miao',
            venue: 'Biomedical Signal Processing and Control, 2023',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 5.076',
        },
        {
            title: 'PSMFF: A progressive series-parallel modality feature filtering framework for infrared and visible image fusion',
            authors:
                'Xie, Shidong and Li, Haiyan and Wang, Zhengyu and Zhou, Dongming and Ding, Zhaisheng and Liu, Yanyu',
            venue: 'Digital Signal Processing, 2023',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 2.871',
        },
        {
            title: 'Multi-spectral color vision fusion jointly with two-stream feature interaction and color transformation network',
            authors:
                'Ding, Zhaisheng and Li, Haiyan and Zhou, Dongming and Liu, Yanyu and Hou, Ruichao',
            venue: 'Digital Signal Processing, 2023',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 2.871',
        },
        {
            title: 'TSE_Fuse: Two stage enhancement method using attention mechanism and feature-linking model for infrared and visible image fusion',
            authors:
                'Liu, Yanyu and Zhou, Dongming and Nie, Rencan and Ding, Zhaisheng and Guo, Yanbu and Ruan, Xiaoli and Xia, Weidai and Hou, Ruichao',
            venue: 'Digital Signal Processing, 2022',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 2.871',
        },
        {
            title: 'Siamese networks and multi-scale local extrema scheme for multimodal brain medical image fusion',
            authors:
                'Ding, Zhaisheng and Zhou, Dongming and Li, Haiyan and Hou, Ruichao and Liu, Yanyu',
            venue: 'Biomedical Signal Processing and Control, 2021',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 5.076',
        },
        {
            title: 'Multimodal medical image fusion based on the spectral total variation and local structural patch measurement',
            authors:
                'Liu, Yanyu and Hou, Ruichao and Zhou, Dongming and Nie, Rencan and Ding, Zhaisheng and Guo, Yanbu and Zhao, Li',
            venue: 'International Journal of Imaging Systems and Technology, 2021',
            type: '期刊论文',
            impact: 'SCI Q3, IF: 2.177',
        },
        {
            title: 'CMFA_Net: A cross-modal feature aggregation network for infrared-visible image fusion',
            authors:
                'Ding, Zhaisheng and Li, Haiyan and Zhou, Dongming and Li, Hongsong and Liu, Yanyu and Hou, Ruichao',
            venue: 'Infrared Physics & Technology, 2021',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 3.300',
        },
        {
            title: 'Brain Medical Image Fusion Based on Dual-Branch CNNs in NSST Domain',
            authors:
                'Ding, Zhaisheng and Zhou, Dongming and Nie, Rencan and Hou, Ruichao and Liu, Yanyu',
            venue: 'BioMed Research International, 2020',
            type: '期刊论文',
            impact: 'SCI Q3, IF: 3.246',
        },
        {
            title: 'Construction of high dynamic range image based on gradient information transformation',
            authors:
                'Liu, Yanyu and Zhou, Dongming and Nie, Rencan and Hou, Ruichao and Ding, Zhaisheng',
            venue: 'IET Image Processing, 2020',
            type: '期刊论文',
            impact: 'SCI Q3, IF: 2.310',
        },
        {
            title: 'Robust spiking cortical model and total-variational decomposition for multimodal medical image fusion',
            authors:
                'Liu, Yanyu and Zhou, Dongming and Nie, Rencan and Hou, Ruichao and Ding, Zhaisheng and Guo, Yanbu and Zhou, Jinwei',
            venue: 'Biomedical Signal Processing and Control, 2020',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 5.076',
        },
        {
            title: 'Brain CT and MRI medical image fusion scheme Using NSST And Dictionary Learning',
            authors:
                'Liu, Yanyu and Zhou, Dongming and Nie, Rencan and Hou, Ruichao and Ding, Zhaisheng and Xie, Rusheng',
            venue: '2018 IEEE 4th International Conference on Computer and Communications (ICCC), 2018',
            type: '会议论文',
            impact: 'EI检索',
        },
    ];

    return (
        <>
            <style jsx data-oid="io8zoip">{`
                @keyframes spin-slow {
                    from {
                        transform: rotate(0deg);
                    }
                    to {
                        transform: rotate(360deg);
                    }
                }
                .animate-spin-slow {
                    animation: spin-slow 3s linear infinite;
                }
                @keyframes subtle-float {
                    0%,
                    100% {
                        transform: translateY(0px);
                    }
                    50% {
                        transform: translateY(-3px);
                    }
                }
                .animate-subtle-float {
                    animation: subtle-float 4s ease-in-out infinite;
                }
                @keyframes fade-in {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fade-in {
                    animation: fade-in 0.6s ease-out;
                }
                .glass-effect {
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }
                .subtle-hover {
                    transition: all 0.3s ease;
                }
                .subtle-hover:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
                }
                .academic-gradient {
                    background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
                }
                .text-gradient-subtle {
                    background: linear-gradient(135deg, #1e40af 0%, #3730a3 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }
            `}</style>
            <div className="min-h-screen academic-gradient relative" data-oid="xx3twwk">
                {/* 简洁的背景装饰 */}
                <div
                    className="absolute inset-0 overflow-hidden pointer-events-none"
                    data-oid="k::kx9:"
                >
                    <div
                        className="absolute top-20 right-20 w-32 h-32 bg-blue-100/30 rounded-full animate-subtle-float"
                        data-oid="8z6:e:5"
                    ></div>
                    <div
                        className="absolute bottom-40 left-20 w-24 h-24 bg-slate-100/40 rounded-full animate-subtle-float"
                        style={{ animationDelay: '2s' }}
                        data-oid="r5:e6ky"
                    ></div>
                    <div
                        className="absolute top-1/2 right-1/3 w-16 h-16 bg-indigo-100/30 rounded-full animate-subtle-float"
                        style={{ animationDelay: '1s' }}
                        data-oid="0aebvwa"
                    ></div>
                </div>
                {/* Header */}
                <header
                    className="glass-effect shadow-lg border-b border-white/20 sticky top-0 z-50"
                    data-oid="sz-buhp"
                >
                    <div className="max-w-6xl mx-auto px-6 py-4" data-oid="61r2hpu">
                        <nav className="flex justify-between items-center" data-oid="zig3i.2">
                            <div
                                className="text-2xl font-bold text-gradient-subtle"
                                data-oid="dan39lr"
                            >
                                丁斋生 博士
                            </div>
                            <div className="hidden md:flex space-x-8" data-oid="xf46:7e">
                                {['about', 'research', 'publications', 'updates'].map((section) => (
                                    <button
                                        key={section}
                                        onClick={() => setActiveSection(section)}
                                        className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                                            activeSection === section
                                                ? 'bg-blue-600 text-white font-medium shadow-lg'
                                                : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'
                                        }`}
                                        data-oid="fulaf9v"
                                    >
                                        {section === 'about' && '关于我'}
                                        {section === 'research' && '研究方向'}
                                        {section === 'publications' && '学术成果'}
                                        {section === 'updates' && '学术动态'}
                                    </button>
                                ))}
                            </div>
                        </nav>
                    </div>
                </header>

                <main className="max-w-6xl mx-auto px-6 py-12" data-oid="x-pe2i7">
                    <div
                        className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                        data-oid=":oqfrpj"
                    >
                        {/* About Section */}
                        {activeSection === 'about' && (
                            <div className="grid md:grid-cols-3 gap-12" data-oid="a:yuah.">
                                <div className="md:col-span-1" data-oid="p-4n30e">
                                    <div
                                        className="glass-effect rounded-2xl shadow-xl p-8 text-center subtle-hover"
                                        data-oid="-l6x5c1"
                                    >
                                        <div
                                            className="w-32 h-32 rounded-full mx-auto mb-6 overflow-hidden border-4 border-blue-200 shadow-lg"
                                            data-oid="kwf3isq"
                                        >
                                            <img
                                                src="/profile-photo.jpg"
                                                alt="丁斋生博士"
                                                className="object-cover h-[140px] w-[137px]"
                                                data-oid="y0__4le"
                                            />
                                        </div>
                                        <h1
                                            className="text-2xl font-bold text-slate-800 mb-2"
                                            data-oid="_gewlx1"
                                        >
                                            丁斋生
                                        </h1>
                                        <p
                                            className="text-slate-600 mb-4 font-medium"
                                            data-oid="p4ppmzo"
                                        >
                                            人工智能研究者
                                        </p>
                                        <div
                                            className="space-y-2 text-sm text-slate-500"
                                            data-oid="xmv3ps4"
                                        >
                                            <p data-oid="7qua:3-">📧 dzs@jsnu.edu.cn</p>
                                            <p data-oid="d_4d:fz">
                                                🏢 江苏师范大学电气工程及自动化学院
                                            </p>
                                            <p data-oid="5o0t95m">📍 徐州市铜山区</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="md:col-span-2 space-y-8" data-oid="hsbt14z">
                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="99r8igo"
                                    >
                                        <h2
                                            className="text-2xl font-bold text-slate-800 mb-6"
                                            data-oid="vnid.y4"
                                        >
                                            个人简介
                                        </h2>
                                        <div
                                            className="prose prose-slate max-w-none"
                                            data-oid="5ur3a.6"
                                        >
                                            <p
                                                className="text-slate-600 leading-relaxed mb-4"
                                                data-oid="q60:fat"
                                            >
                                                江苏师范大学电气学院讲师，主要从事计算机视觉、多模态融合、医学图像处理、目标跟踪等方向的研究工作。
                                                在过去的几年中，我专注于深度学习算法的理论研究与实际应用，特别是在多模态图像融合和医学图像处理领域取得了重要进展。目前已发表SCI论文30余篇，其中Q1区论文10余篇。
                                            </p>
                                            <p
                                                className="text-slate-600 leading-relaxed"
                                                data-oid="jo:xnhz"
                                            ></p>
                                        </div>
                                    </div>

                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="z8vag73"
                                    >
                                        <h2
                                            className="text-2xl font-bold text-slate-800 mb-6"
                                            data-oid="a.zjobc"
                                        >
                                            教育背景
                                        </h2>
                                        <div className="space-y-4" data-oid="qyfbg64">
                                            <div
                                                className="border-l-4 border-blue-400 pl-6"
                                                data-oid="f..p90y"
                                            >
                                                <h3
                                                    className="font-semibold text-slate-800"
                                                    data-oid="6is:7m."
                                                >
                                                    博士学位 - 信息与通信工程
                                                </h3>
                                                <p className="text-slate-600" data-oid="tcbcc0.">
                                                    云南大学 | 2017-2023
                                                </p>
                                            </div>
                                            <div
                                                className="border-l-4 border-green-400 pl-6"
                                                data-oid="abiayl1"
                                            >
                                                <h3
                                                    className="font-semibold text-slate-800"
                                                    data-oid="71jkonr"
                                                >
                                                    学士学位 - 测控技术与仪器
                                                </h3>
                                                <p className="text-slate-600" data-oid="u248i29">
                                                    华东理工大学 | 2013-2017
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="5e:v6xa"
                                    >
                                        <h2
                                            className="text-2xl font-bold text-slate-800 mb-6"
                                            data-oid="-7utuim"
                                        >
                                            工作经历
                                        </h2>
                                        <div className="space-y-4" data-oid="a8vk4c-">
                                            <div
                                                className="border-l-4 border-purple-400 pl-6"
                                                data-oid="ufnjnhx"
                                            >
                                                <h3
                                                    className="font-semibold text-slate-800"
                                                    data-oid="v6fy3pj"
                                                >
                                                    讲师 - 电气工程及自动化学院
                                                </h3>
                                                <p className="text-slate-600" data-oid="zdhqo4.">
                                                    江苏师范大学 | 2023年至今
                                                </p>
                                                <p
                                                    className="text-slate-500 text-sm mt-2"
                                                    data-oid="x:yrxe7"
                                                >
                                                    主要从事计算机视觉、多模态融合、医学图像处理等方向的教学与科研工作
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Research Section */}
                        {activeSection === 'research' && (
                            <div className="space-y-8" data-oid="-ou4lmh">
                                <h1
                                    className="text-4xl font-bold text-slate-800 mb-8"
                                    data-oid="8ygbxq_"
                                >
                                    研究方向
                                </h1>
                                <div className="grid md:grid-cols-2 gap-8" data-oid="l7uqogc">
                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="n6d53_z"
                                    >
                                        <div
                                            className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="aa843q5"
                                        >
                                            <span className="text-2xl" data-oid="9ikndwr">
                                                🦾
                                            </span>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid="frs4uvz"
                                        >
                                            具身智能
                                        </h3>
                                        <p className="text-slate-600 mb-4" data-oid="gkne5c.">
                                            研究智能体在物理环境中的感知、决策和行动能力，实现机器人与环境的智能交互。
                                        </p>
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="sbuhz29"
                                        >
                                            <li data-oid="l0u5ryt">• 机器人运动规划与控制</li>
                                            <li data-oid="9hle63y">• 环境感知与建模</li>
                                            <li data-oid="rvsi:nz">• 人机协作与交互</li>
                                            <li data-oid="sbkgtzq">• 强化学习在机器人中的应用</li>
                                        </ul>
                                    </div>

                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="1.20yab"
                                    >
                                        <div
                                            className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="oup78d."
                                        >
                                            <span className="text-2xl" data-oid="juo.xjf">
                                                👁️
                                            </span>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid="_psf9h5"
                                        >
                                            计算机视觉
                                        </h3>
                                        <p className="text-slate-600 mb-4" data-oid="g8ywp-u">
                                            图像识别、目标检测、语义分割等视觉理解任务的算法研究与应用开发。
                                        </p>
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="5ppun2f"
                                        >
                                            <li data-oid="o-5ff0c">• 深度卷积神经网络设计</li>
                                            <li data-oid="5nlajnt">• 目标检测与跟踪算法</li>
                                            <li data-oid="qey7i30">• 图像语义分割技术</li>
                                            <li data-oid="ff63cz8">• 视觉SLAM与三维重建</li>
                                        </ul>
                                    </div>

                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="n_4io_z"
                                    >
                                        <div
                                            className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="g0rjk3a"
                                        >
                                            <span className="text-2xl" data-oid="c2-odh2">
                                                🔗
                                            </span>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid="_k-z4rk"
                                        >
                                            多模态融合
                                        </h3>
                                        <p className="text-slate-600 mb-4" data-oid="yes60hi">
                                            研究视觉、文本、音频等多种模态信息的有效融合方法，构建统一的多模态理解框架。
                                        </p>
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="ap9_1cz"
                                        >
                                            <li data-oid=":zp8phh">• 视觉-语言联合建模</li>
                                            <li data-oid="::qba48">• 跨模态注意力机制</li>
                                            <li data-oid="34orpj.">• 多模态特征对齐技术</li>
                                            <li data-oid="xh0_p1u">• 统一多模态表示学习</li>
                                        </ul>
                                    </div>

                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="ohtwn73"
                                    >
                                        <div
                                            className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="d-_leke"
                                        >
                                            <span className="text-2xl" data-oid="uxc.jp4">
                                                🎓
                                            </span>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid="s3-yu.q"
                                        >
                                            知识蒸馏
                                        </h3>
                                        <p className="text-slate-600 mb-4" data-oid="elpqco0">
                                            研究大型模型向小型模型的知识转移技术，实现模型压缩与性能保持的平衡。
                                        </p>
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="2fuog.s"
                                        >
                                            <li data-oid="ll.qfc:">• 教师-学生网络架构设计</li>
                                            <li data-oid="gea4x3v">• 特征级知识蒸馏方法</li>
                                            <li data-oid="dyg097v">• 在线知识蒸馏技术</li>
                                            <li data-oid=".g2-wp:">• 跨域知识迁移学习</li>
                                        </ul>
                                    </div>
                                </div>

                                {/* Research Highlights Section */}
                                <div className="mt-12" data-oid="6h8ktj9">
                                    <h2
                                        className="text-2xl font-bold text-slate-800 mb-6"
                                        data-oid="y9bb94z"
                                    >
                                        研究亮点
                                    </h2>
                                    <div
                                        className="bg-gradient-to-r from-blue-50 to-slate-50 rounded-2xl p-8 border border-blue-100"
                                        data-oid="g2p0ooi"
                                    >
                                        <div
                                            className="grid md:grid-cols-4 gap-6"
                                            data-oid="y187cz-"
                                        >
                                            <div className="text-center" data-oid="nub85xu">
                                                <div
                                                    className="text-3xl font-bold text-blue-600 mb-2"
                                                    data-oid="6qhtu0f"
                                                >
                                                    20+
                                                </div>
                                                <div className="text-slate-600" data-oid="fb0zo4d">
                                                    SCI论文发表
                                                </div>
                                            </div>
                                            <div className="text-center" data-oid="bpbkul5">
                                                <div
                                                    className="text-3xl font-bold text-green-600 mb-2"
                                                    data-oid="hthw7a6"
                                                >
                                                    5+
                                                </div>
                                                <div className="text-slate-600" data-oid="hb2r5v3">
                                                    Q1区高质量论文
                                                </div>
                                            </div>
                                            <div className="text-center" data-oid="rzwb0:6">
                                                <div
                                                    className="text-3xl font-bold text-purple-600 mb-2"
                                                    data-oid="27nvnnz"
                                                >
                                                    3+
                                                </div>
                                                <div className="text-slate-600" data-oid="l:fvbyx">
                                                    国家级项目参与
                                                </div>
                                            </div>
                                            <div className="text-center" data-oid="2e8kalb">
                                                <div
                                                    className="text-3xl font-bold text-orange-600 mb-2"
                                                    data-oid="gs2pprt"
                                                >
                                                    5+
                                                </div>
                                                <div className="text-slate-600" data-oid="5u92y49">
                                                    顶级期刊论文
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Publications Section */}
                        {activeSection === 'publications' && (
                            <div className="space-y-8" data-oid="2ezcaeq">
                                <h1
                                    className="text-4xl font-bold text-slate-800 mb-8"
                                    data-oid="m09likp"
                                >
                                    学术成果
                                </h1>
                                <div className="space-y-6" data-oid="v8ewt3y">
                                    {publications.map((pub, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                            data-oid="zu9vj.r"
                                        >
                                            <div
                                                className="flex items-start justify-between mb-4"
                                                data-oid="uuepbwl"
                                            >
                                                <div
                                                    className="flex items-center space-x-2"
                                                    data-oid="k8fmmug"
                                                >
                                                    <span
                                                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                                                        data-oid="lvwtb54"
                                                    >
                                                        {pub.type}
                                                    </span>
                                                    {pub.impact && (
                                                        <span
                                                            className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                                                            data-oid="_szh3yo"
                                                        >
                                                            {pub.impact}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <h3
                                                className="text-xl font-bold text-slate-800 mb-2"
                                                data-oid="3e._hjo"
                                            >
                                                {pub.title}
                                            </h3>
                                            <p className="text-slate-600 mb-2" data-oid="o0p9pof">
                                                作者：{pub.authors}
                                            </p>
                                            <p
                                                className="text-slate-500 text-sm"
                                                data-oid="qruev0f"
                                            >
                                                {pub.venue}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Updates Section */}
                        {activeSection === 'updates' && (
                            <div className="space-y-8" data-oid="lpabbw9">
                                <div
                                    className="flex items-center justify-between"
                                    data-oid="9lnc_a6"
                                >
                                    <h1
                                        className="text-4xl font-bold text-slate-800"
                                        data-oid="0guw5db"
                                    >
                                        学术动态
                                    </h1>
                                    <div
                                        className="flex items-center space-x-2 text-sm text-slate-500"
                                        data-oid="_swmrl5"
                                    >
                                        <div
                                            className="w-2 h-2 bg-green-400 rounded-full animate-pulse"
                                            data-oid="jnlj1lz"
                                        ></div>
                                        <span data-oid="0:vqxre">实时更新</span>
                                    </div>
                                </div>

                                <div className="space-y-6" data-oid="r8g_sry">
                                    {academicUpdates.length > 0 ? (
                                        academicUpdates.map((update, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all hover:scale-[1.02]"
                                                data-oid="oqym2l-"
                                            >
                                                <div
                                                    className="flex items-start justify-between mb-4"
                                                    data-oid="2:-jom9"
                                                >
                                                    <div
                                                        className="flex items-center space-x-3"
                                                        data-oid="44atta_"
                                                    >
                                                        <div
                                                            className={`w-3 h-3 rounded-full ${
                                                                update.status === '已发表'
                                                                    ? 'bg-green-400'
                                                                    : update.status === '即将进行'
                                                                      ? 'bg-yellow-400'
                                                                      : 'bg-blue-400'
                                                            }`}
                                                            data-oid=":rdau:9"
                                                        ></div>
                                                        <span
                                                            className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium"
                                                            data-oid="utdrht1"
                                                        >
                                                            {update.type}
                                                        </span>
                                                    </div>
                                                    <span
                                                        className="text-sm text-slate-500"
                                                        data-oid="oazad6h"
                                                    >
                                                        {update.date}
                                                    </span>
                                                </div>
                                                <h3
                                                    className="text-xl font-bold text-slate-800 mb-2"
                                                    data-oid="19sng9i"
                                                >
                                                    {update.title}
                                                </h3>
                                                <p
                                                    className="text-slate-600 mb-2"
                                                    data-oid="fa4hq54"
                                                >
                                                    {update.venue}
                                                </p>
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid="09xj0s0"
                                                >
                                                    <span
                                                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                            update.status === '已发表'
                                                                ? 'bg-green-100 text-green-700'
                                                                : update.status === '即将进行'
                                                                  ? 'bg-yellow-100 text-yellow-700'
                                                                  : 'bg-blue-100 text-blue-700'
                                                        }`}
                                                        data-oid="j3wo_.4"
                                                    >
                                                        {update.status}
                                                    </span>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div
                                            className="bg-white rounded-2xl shadow-lg p-16 text-center"
                                            data-oid="x6tv4n9"
                                        >
                                            {/* 沙漏图标容器 */}
                                            <div
                                                className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full mx-auto mb-8 flex items-center justify-center"
                                                data-oid="munth5f"
                                            >
                                                <div className="relative" data-oid="nepsvhg">
                                                    <span
                                                        className="text-3xl animate-pulse"
                                                        data-oid="z8x1zdx"
                                                    >
                                                        ⏳
                                                    </span>
                                                    <div
                                                        className="absolute inset-0 animate-spin-slow opacity-30"
                                                        data-oid="-r407ar"
                                                    >
                                                        <span
                                                            className="text-3xl"
                                                            data-oid="4s8vq2j"
                                                        >
                                                            ⌛
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* 主标题 */}
                                            <h3
                                                className="text-2xl font-bold text-slate-800 mb-4"
                                                data-oid="zkz:3jl"
                                            >
                                                内容正在更新中
                                            </h3>

                                            {/* 副标题 */}
                                            <p
                                                className="text-lg text-slate-600 mb-6"
                                                data-oid="e0bvxbk"
                                            >
                                                学术动态内容正在整理中
                                            </p>

                                            {/* 详细说明 */}
                                            <div className="max-w-md mx-auto" data-oid="ih4f3hu">
                                                <p
                                                    className="text-slate-500 leading-relaxed mb-4"
                                                    data-oid="u:__202"
                                                >
                                                    我们正在收集和整理最新的学术动态信息，包括论文发表、会议报告、项目进展等内容。
                                                </p>
                                                <p
                                                    className="text-slate-500 leading-relaxed"
                                                    data-oid="he7rh.f"
                                                >
                                                    敬请期待精彩内容的更新！
                                                </p>
                                            </div>

                                            {/* 装饰性元素 */}
                                            <div
                                                className="flex justify-center items-center space-x-2 mt-8"
                                                data-oid="g613ak3"
                                            >
                                                <div
                                                    className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                                                    data-oid="re6peh4"
                                                ></div>
                                                <div
                                                    className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                                                    style={{ animationDelay: '0.1s' }}
                                                    data-oid="1gt-vls"
                                                ></div>
                                                <div
                                                    className="w-2 h-2 bg-green-400 rounded-full animate-bounce"
                                                    style={{ animationDelay: '0.2s' }}
                                                    data-oid="5:5qmqs"
                                                ></div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </main>

                {/* Footer */}
                <footer className="bg-white/80 border-t border-slate-200 mt-20" data-oid="__9-kn:">
                    <div className="max-w-6xl mx-auto px-6 py-8" data-oid="7sf8yz:">
                        <div className="text-center text-slate-500" data-oid="mb2d24z">
                            <p data-oid="5ygubf.">
                                © 2025 丁斋生博士个人学术网站 | 最后更新：2025年7月15日
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
