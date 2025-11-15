'use client';

import { useState, useEffect } from 'react';

export default function Page() {
    const [activeSection, setActiveSection] = useState('about');
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const academicUpdates = [
        {
            date: '2025-11-15',
            type: '会议参与',
            title: '参加具身智能前沿进展及产业应用会议（第二期）',
            venue: '江苏省信息技术应用学会 | 南京',
            status: '已参加',
            images: ['/icig-conference.jpg', '/20251115_1.jpg'],
            description:
                '参加由江苏省信息技术应用学会主办的具身智能前沿进展及产业应用会议，与业界专家学者交流最新研究成果和技术发展趋势。',
        },
    ];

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
            venue: 'Applied Intelligence, 2025, 55(11): 775',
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
            <style jsx data-oid="6d:3ug4">{`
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
            <div className="min-h-screen academic-gradient relative" data-oid="c4c6a1y">
                {/* 简洁的背景装饰 */}
                <div
                    className="absolute inset-0 overflow-hidden pointer-events-none"
                    data-oid="x3s_dg_"
                >
                    <div
                        className="absolute top-20 right-20 w-32 h-32 bg-blue-100/30 rounded-full animate-subtle-float"
                        data-oid="2h8up7u"
                    ></div>
                    <div
                        className="absolute bottom-40 left-20 w-24 h-24 bg-slate-100/40 rounded-full animate-subtle-float"
                        style={{ animationDelay: '2s' }}
                        data-oid="4vnippn"
                    ></div>
                    <div
                        className="absolute top-1/2 right-1/3 w-16 h-16 bg-indigo-100/30 rounded-full animate-subtle-float"
                        style={{ animationDelay: '1s' }}
                        data-oid="uu.fyp9"
                    ></div>
                </div>
                {/* Header */}
                <header
                    className="glass-effect shadow-lg border-b border-white/20 sticky top-0 z-50"
                    data-oid="zbklj3f"
                >
                    <div className="max-w-6xl mx-auto px-6 py-4" data-oid="y7mzolk">
                        <nav className="flex justify-between items-center" data-oid="zxhsyhp">
                            <div
                                className="text-2xl font-bold text-gradient-subtle"
                                data-oid="ge0wkwd"
                            >
                                丁斋生 博士
                            </div>
                            <div className="hidden md:flex space-x-8" data-oid=".4x4oil">
                                {['about', 'research', 'publications', 'updates'].map((section) => (
                                    <button
                                        key={section}
                                        onClick={() => setActiveSection(section)}
                                        className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                                            activeSection === section
                                                ? 'bg-blue-600 text-white font-medium shadow-lg'
                                                : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'
                                        }`}
                                        data-oid="lgn26bk"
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

                <main className="max-w-6xl mx-auto px-6 py-12" data-oid="8yq7p39">
                    <div
                        className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                        data-oid="a0mmo_:"
                    >
                        {/* About Section */}
                        {activeSection === 'about' && (
                            <div className="grid md:grid-cols-3 gap-12" data-oid=":4h2-hl">
                                <div className="md:col-span-1" data-oid="s5kg06w">
                                    <div
                                        className="glass-effect rounded-2xl shadow-xl p-8 text-center subtle-hover"
                                        data-oid="3_o47hd"
                                    >
                                        <div
                                            className="w-32 h-32 rounded-full mx-auto mb-6 overflow-hidden border-4 border-blue-200 shadow-lg"
                                            data-oid=":54j9yb"
                                        >
                                            <img
                                                src="/profile-photo.jpg"
                                                alt="丁斋生博士"
                                                className="object-cover h-[140px] w-[137px]"
                                                data-oid="o5kgm82"
                                            />
                                        </div>
                                        <h1
                                            className="text-2xl font-bold text-slate-800 mb-2"
                                            data-oid="vbaqjta"
                                        >
                                            丁斋生
                                        </h1>
                                        <p
                                            className="text-slate-600 mb-4 font-medium"
                                            data-oid="rk22wpl"
                                        >
                                            人工智能研究者
                                        </p>
                                        <div
                                            className="space-y-2 text-sm text-slate-500"
                                            data-oid="_x_fj5u"
                                        >
                                            <p data-oid="-_e52.t">📧 dzs@jsnu.edu.cn</p>
                                            <p data-oid="ees5bpx">
                                                🏢 江苏师范大学电气工程及自动化学院
                                            </p>
                                            <p data-oid="a-w0e.e">📍 徐州市铜山区</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="md:col-span-2 space-y-8" data-oid="vtd4.3d">
                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="poe:2fi"
                                    >
                                        <h2
                                            className="text-2xl font-bold text-slate-800 mb-6"
                                            data-oid="t_erxdi"
                                        >
                                            个人简介
                                        </h2>
                                        <div
                                            className="prose prose-slate max-w-none"
                                            data-oid="by80x.q"
                                        >
                                            <p
                                                className="text-slate-600 leading-relaxed mb-4"
                                                data-oid="27:tdq3"
                                            >
                                                江苏师范大学电气学院讲师，主要从事计算机视觉、多模态融合、医学图像处理、目标跟踪等方向的研究工作。
                                                在过去的几年中，我专注于深度学习算法的理论研究与实际应用，特别是在多模态图像融合和医学图像处理领域取得了重要进展。目前已发表SCI论文30余篇，其中Q1区论文10余篇。
                                            </p>
                                            <p
                                                className="text-slate-600 leading-relaxed"
                                                data-oid=":-k0us."
                                            ></p>
                                        </div>
                                    </div>

                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="_8d72_k"
                                    >
                                        <h2
                                            className="text-2xl font-bold text-slate-800 mb-6"
                                            data-oid="753m94:"
                                        >
                                            教育背景
                                        </h2>
                                        <div className="space-y-4" data-oid="9rtkfa9">
                                            <div
                                                className="border-l-4 border-blue-400 pl-6"
                                                data-oid=".1e8z:l"
                                            >
                                                <h3
                                                    className="font-semibold text-slate-800"
                                                    data-oid="e4lsp5j"
                                                >
                                                    博士学位 - 信息与通信工程
                                                </h3>
                                                <p className="text-slate-600" data-oid="0monfdy">
                                                    云南大学 | 2017-2023
                                                </p>
                                            </div>
                                            <div
                                                className="border-l-4 border-green-400 pl-6"
                                                data-oid="izpek:h"
                                            >
                                                <h3
                                                    className="font-semibold text-slate-800"
                                                    data-oid="afmyrqe"
                                                >
                                                    学士学位 - 测控技术与仪器
                                                </h3>
                                                <p className="text-slate-600" data-oid="5l88:87">
                                                    华东理工大学 | 2013-2017
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="xypir6-"
                                    >
                                        <h2
                                            className="text-2xl font-bold text-slate-800 mb-6"
                                            data-oid="8i2lh3u"
                                        >
                                            工作经历
                                        </h2>
                                        <div className="space-y-4" data-oid="22ydx00">
                                            <div
                                                className="border-l-4 border-purple-400 pl-6"
                                                data-oid="6g4lw35"
                                            >
                                                <h3
                                                    className="font-semibold text-slate-800"
                                                    data-oid="16y:zsi"
                                                >
                                                    讲师 - 电气工程及自动化学院
                                                </h3>
                                                <p className="text-slate-600" data-oid="euiwc5o">
                                                    江苏师范大学 | 2023年至今
                                                </p>
                                                <p
                                                    className="text-slate-500 text-sm mt-2"
                                                    data-oid="dzmwwqj"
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
                            <div className="space-y-8" data-oid="-4th81w">
                                <h1
                                    className="text-4xl font-bold text-slate-800 mb-8"
                                    data-oid="w20ww5l"
                                >
                                    研究方向
                                </h1>
                                <div className="grid md:grid-cols-2 gap-8" data-oid="uvvps1p">
                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="25ka_e2"
                                    >
                                        <div
                                            className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="07cj0.e"
                                        >
                                            <span className="text-2xl" data-oid="9_hxr.b">
                                                🦾
                                            </span>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid="f:9y5rg"
                                        >
                                            具身智能
                                        </h3>
                                        <p className="text-slate-600 mb-4" data-oid="s5cf5_b">
                                            研究智能体在物理环境中的感知、决策和行动能力，实现机器人与环境的智能交互。
                                        </p>
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="fwm:m04"
                                        >
                                            <li data-oid="iq2_3op">• 机器人运动规划与控制</li>
                                            <li data-oid="j:bz_n0">• 环境感知与建模</li>
                                            <li data-oid="bn1vs96">• 人机协作与交互</li>
                                            <li data-oid="3tn5omc">• 强化学习在机器人中的应用</li>
                                        </ul>
                                    </div>

                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="3_4e7s4"
                                    >
                                        <div
                                            className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="4bfslbl"
                                        >
                                            <span className="text-2xl" data-oid="teiaodq">
                                                👁️
                                            </span>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid="_0zzf_l"
                                        >
                                            计算机视觉
                                        </h3>
                                        <p className="text-slate-600 mb-4" data-oid=".fo1x7j">
                                            图像识别、目标检测、语义分割等视觉理解任务的算法研究与应用开发。
                                        </p>
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="__p7qsf"
                                        >
                                            <li data-oid="piu8:tt">• 深度卷积神经网络设计</li>
                                            <li data-oid="b4ws73o">• 目标检测与跟踪算法</li>
                                            <li data-oid="fdj6kp-">• 图像语义分割技术</li>
                                            <li data-oid="kt-3:n1">• 视觉SLAM与三维重建</li>
                                        </ul>
                                    </div>

                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid=":po5vd8"
                                    >
                                        <div
                                            className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="bjak_us"
                                        >
                                            <span className="text-2xl" data-oid="2quy3:3">
                                                🔗
                                            </span>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid="rtvwmzn"
                                        >
                                            多模态融合
                                        </h3>
                                        <p className="text-slate-600 mb-4" data-oid="mf8omnl">
                                            研究视觉、文本、音频等多种模态信息的有效融合方法，构建统一的多模态理解框架。
                                        </p>
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="ktzxtva"
                                        >
                                            <li data-oid="m:kqz3w">• 视觉-语言联合建模</li>
                                            <li data-oid="c_gb2w:">• 跨模态注意力机制</li>
                                            <li data-oid="-9acokm">• 多模态特征对齐技术</li>
                                            <li data-oid="qnpbnzv">• 统一多模态表示学习</li>
                                        </ul>
                                    </div>

                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="kmg.sqt"
                                    >
                                        <div
                                            className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="0cdw5i0"
                                        >
                                            <span className="text-2xl" data-oid="9_jmhm3">
                                                🎓
                                            </span>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid="v64wtgp"
                                        >
                                            知识蒸馏
                                        </h3>
                                        <p className="text-slate-600 mb-4" data-oid="2zg--:t">
                                            研究大型模型向小型模型的知识转移技术，实现模型压缩与性能保持的平衡。
                                        </p>
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="11ry15h"
                                        >
                                            <li data-oid="u-rw9w5">• 教师-学生网络架构设计</li>
                                            <li data-oid="-9o2_qb">• 特征级知识蒸馏方法</li>
                                            <li data-oid="2kp6avb">• 在线知识蒸馏技术</li>
                                            <li data-oid="wv8oy3g">• 跨域知识迁移学习</li>
                                        </ul>
                                    </div>
                                </div>

                                {/* Research Highlights Section */}
                                <div className="mt-12" data-oid="dr-vtoz">
                                    <h2
                                        className="text-2xl font-bold text-slate-800 mb-6"
                                        data-oid="bq8ywac"
                                    >
                                        研究亮点
                                    </h2>
                                    <div
                                        className="bg-gradient-to-r from-blue-50 to-slate-50 rounded-2xl p-8 border border-blue-100"
                                        data-oid="y9qsjvm"
                                    >
                                        <div
                                            className="grid md:grid-cols-4 gap-6"
                                            data-oid="zo-mi_e"
                                        >
                                            <div className="text-center" data-oid="r7ib.bt">
                                                <div
                                                    className="text-3xl font-bold text-blue-600 mb-2"
                                                    data-oid="g26ya38"
                                                >
                                                    20+
                                                </div>
                                                <div className="text-slate-600" data-oid="kjts-.n">
                                                    SCI论文发表
                                                </div>
                                            </div>
                                            <div className="text-center" data-oid="xqda1k3">
                                                <div
                                                    className="text-3xl font-bold text-green-600 mb-2"
                                                    data-oid="ihxzp4d"
                                                >
                                                    5+
                                                </div>
                                                <div className="text-slate-600" data-oid="-sz2g12">
                                                    Q1区高质量论文
                                                </div>
                                            </div>
                                            <div className="text-center" data-oid="l8.av4v">
                                                <div
                                                    className="text-3xl font-bold text-purple-600 mb-2"
                                                    data-oid="u44icn5"
                                                >
                                                    3+
                                                </div>
                                                <div className="text-slate-600" data-oid="-7ah63f">
                                                    国家级项目参与
                                                </div>
                                            </div>
                                            <div className="text-center" data-oid="lcrztwn">
                                                <div
                                                    className="text-3xl font-bold text-orange-600 mb-2"
                                                    data-oid="vjnv62v"
                                                >
                                                    5+
                                                </div>
                                                <div className="text-slate-600" data-oid="aorsrg2">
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
                            <div className="space-y-8" data-oid="xz0i7:3">
                                <h1
                                    className="text-4xl font-bold text-slate-800 mb-8"
                                    data-oid="38ui0k6"
                                >
                                    学术成果
                                </h1>
                                <div className="space-y-6" data-oid="a34epjp">
                                    {publications.map((pub, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                            data-oid="hj25uej"
                                        >
                                            <div
                                                className="flex items-start justify-between mb-4"
                                                data-oid="jklq3nb"
                                            >
                                                <div
                                                    className="flex items-center space-x-2"
                                                    data-oid="8be2q4b"
                                                >
                                                    <span
                                                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                                                        data-oid="namm:16"
                                                    >
                                                        {pub.type}
                                                    </span>
                                                    {pub.impact && (
                                                        <span
                                                            className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                                                            data-oid="vr9vele"
                                                        >
                                                            {pub.impact}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <h3
                                                className="text-xl font-bold text-slate-800 mb-2"
                                                data-oid="2fm1bz_"
                                            >
                                                {pub.title}
                                            </h3>
                                            <p className="text-slate-600 mb-2" data-oid="9-s2okk">
                                                作者：{pub.authors}
                                            </p>
                                            <p
                                                className="text-slate-500 text-sm"
                                                data-oid="_mdbiuy"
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
                            <div className="space-y-8" data-oid="kv8vkid">
                                <div
                                    className="flex items-center justify-between"
                                    data-oid="_mwk:_c"
                                >
                                    <h1
                                        className="text-4xl font-bold text-slate-800"
                                        data-oid="dj7.b7p"
                                    >
                                        学术动态
                                    </h1>
                                    <div
                                        className="flex items-center space-x-2 text-sm text-slate-500"
                                        data-oid="i8fc_d5"
                                    >
                                        <div
                                            className="w-2 h-2 bg-green-400 rounded-full animate-pulse"
                                            data-oid="w7oftt1"
                                        ></div>
                                        <span data-oid="0vs7md6">实时更新</span>
                                    </div>
                                </div>

                                <div className="space-y-6" data-oid="3qzc94d">
                                    {academicUpdates.length > 0 ? (
                                        academicUpdates.map((update, index) => (
                                            <div
                                                key={index}
                                                className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover animate-fade-in"
                                                data-oid="gbv:v9e"
                                            >
                                                {/* 头部信息 */}
                                                <div
                                                    className="flex items-start justify-between mb-6"
                                                    data-oid="m6r4-lp"
                                                >
                                                    <div
                                                        className="flex items-center space-x-3"
                                                        data-oid="f5o:aqx"
                                                    >
                                                        <div
                                                            className={`w-3 h-3 rounded-full ${
                                                                update.status === '已参加'
                                                                    ? 'bg-green-400'
                                                                    : update.status === '即将进行'
                                                                      ? 'bg-yellow-400'
                                                                      : 'bg-blue-400'
                                                            }`}
                                                            data-oid="g.dsc5r"
                                                        ></div>
                                                        <span
                                                            className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                                                            data-oid="3naemui"
                                                        >
                                                            {update.type}
                                                        </span>
                                                        <span
                                                            className={`px-4 py-2 rounded-full text-sm font-medium ${
                                                                update.status === '已参加'
                                                                    ? 'bg-green-100 text-green-700'
                                                                    : update.status === '即将进行'
                                                                      ? 'bg-yellow-100 text-yellow-700'
                                                                      : 'bg-blue-100 text-blue-700'
                                                            }`}
                                                            data-oid="jv.hk_2"
                                                        >
                                                            {update.status}
                                                        </span>
                                                    </div>
                                                    <span
                                                        className="text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full"
                                                        data-oid="3_:.nlq"
                                                    >
                                                        {update.date}
                                                    </span>
                                                </div>

                                                {/* 主要内容区域 */}
                                                <div className="space-y-6" data-oid="fu866:q">
                                                    {/* 会议信息 */}
                                                    <div className="space-y-4" data-oid="qqak5ab">
                                                        <h3
                                                            className="text-xl font-bold text-slate-800 leading-tight"
                                                            data-oid="53z53ei"
                                                        >
                                                            {update.title}
                                                        </h3>

                                                        <div
                                                            className="flex items-center space-x-2 text-slate-600"
                                                            data-oid="uoykzha"
                                                        >
                                                            <span
                                                                className="text-lg"
                                                                data-oid=":5sku6b"
                                                            >
                                                                📍
                                                            </span>
                                                            <p
                                                                className="font-medium"
                                                                data-oid="1x-h--9"
                                                            >
                                                                {update.venue}
                                                            </p>
                                                        </div>

                                                        <div
                                                            className="bg-slate-50 rounded-lg p-4 border-l-4 border-blue-500"
                                                            data-oid=":wj-9z8"
                                                        >
                                                            <p
                                                                className="text-slate-700 leading-relaxed"
                                                                data-oid="rie4t_f"
                                                            >
                                                                {update.description}
                                                            </p>
                                                        </div>

                                                        {/* 会议标签 */}
                                                        <div
                                                            className="flex flex-wrap gap-2"
                                                            data-oid="2sfqt-u"
                                                        >
                                                            <span
                                                                className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium"
                                                                data-oid="5leiki2"
                                                            >
                                                                具身智能
                                                            </span>
                                                            <span
                                                                className="px-3 py-1 bg-purple-50 text-purple-600 rounded-full text-xs font-medium"
                                                                data-oid="qnowzoc"
                                                            >
                                                                产业应用
                                                            </span>
                                                            <span
                                                                className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-medium"
                                                                data-oid="aw60p2n"
                                                            >
                                                                学术交流
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {/* 会议图片展示 */}
                                                    {update.images && update.images.length > 0 && (
                                                        <div data-oid="r6r1sd0">
                                                            <h4
                                                                className="text-lg font-semibold text-slate-800 mb-4 flex items-center"
                                                                data-oid="7da4nwo"
                                                            >
                                                                <span
                                                                    className="text-xl mr-2"
                                                                    data-oid="nbj42vt"
                                                                >
                                                                    📸
                                                                </span>
                                                                会议现场
                                                            </h4>
                                                            <div
                                                                className="grid md:grid-cols-2 gap-4"
                                                                data-oid="-cavha5"
                                                            >
                                                                {update.images.map(
                                                                    (image, imgIndex) => (
                                                                        <div
                                                                            key={imgIndex}
                                                                            className="relative overflow-hidden rounded-xl shadow-lg group"
                                                                            data-oid="sq488i."
                                                                        >
                                                                            <img
                                                                                src={image}
                                                                                alt={`会议现场照片 ${imgIndex + 1}`}
                                                                                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                                                                data-oid="4ez_bg."
                                                                            />

                                                                            <div
                                                                                className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                                                                data-oid="rp5b6g3"
                                                                            ></div>
                                                                            <div
                                                                                className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-sm rounded-full px-2 py-1 text-xs text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                                                                data-oid=":l4kxuk"
                                                                            >
                                                                                {imgIndex === 0
                                                                                    ? '会议现场'
                                                                                    : '学术交流'}
                                                                            </div>
                                                                        </div>
                                                                    ),
                                                                )}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div
                                            className="bg-white rounded-2xl shadow-lg p-16 text-center"
                                            data-oid="ia1-_q6"
                                        >
                                            {/* 沙漏图标容器 */}
                                            <div
                                                className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full mx-auto mb-8 flex items-center justify-center"
                                                data-oid="d4hne.h"
                                            >
                                                <div className="relative" data-oid=":.lv-oz">
                                                    <span
                                                        className="text-3xl animate-pulse"
                                                        data-oid=".f49d-9"
                                                    >
                                                        ⏳
                                                    </span>
                                                    <div
                                                        className="absolute inset-0 animate-spin-slow opacity-30"
                                                        data-oid="abs681q"
                                                    >
                                                        <span
                                                            className="text-3xl"
                                                            data-oid="0z6pk5e"
                                                        >
                                                            ⌛
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* 主标题 */}
                                            <h3
                                                className="text-2xl font-bold text-slate-800 mb-4"
                                                data-oid="vha7z.l"
                                            >
                                                内容正在更新中
                                            </h3>

                                            {/* 副标题 */}
                                            <p
                                                className="text-lg text-slate-600 mb-6"
                                                data-oid="90j64t3"
                                            >
                                                学术动态内容正在整理中
                                            </p>

                                            {/* 详细说明 */}
                                            <div className="max-w-md mx-auto" data-oid=":bh4zlm">
                                                <p
                                                    className="text-slate-500 leading-relaxed mb-4"
                                                    data-oid="3kbrk_:"
                                                >
                                                    我们正在收集和整理最新的学术动态信息，包括论文发表、会议报告、项目进展等内容。
                                                </p>
                                                <p
                                                    className="text-slate-500 leading-relaxed"
                                                    data-oid=".8x3.8i"
                                                >
                                                    敬请期待精彩内容的更新！
                                                </p>
                                            </div>

                                            {/* 装饰性元素 */}
                                            <div
                                                className="flex justify-center items-center space-x-2 mt-8"
                                                data-oid="cb0kkbm"
                                            >
                                                <div
                                                    className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                                                    data-oid="v9uycll"
                                                ></div>
                                                <div
                                                    className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                                                    style={{ animationDelay: '0.1s' }}
                                                    data-oid="8_62ao9"
                                                ></div>
                                                <div
                                                    className="w-2 h-2 bg-green-400 rounded-full animate-bounce"
                                                    style={{ animationDelay: '0.2s' }}
                                                    data-oid="scolyw4"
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
                <footer className="bg-white/80 border-t border-slate-200 mt-20" data-oid="ngjackl">
                    <div className="max-w-6xl mx-auto px-6 py-8" data-oid="widbwo4">
                        <div className="text-center text-slate-500" data-oid="8hfrisp">
                            <p data-oid="g0va6w-">
                                © 2025 丁斋生博士个人学术网站 | 最后更新：2025年7月15日
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
