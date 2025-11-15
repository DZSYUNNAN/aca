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
            <style jsx data-oid="gqv9s51">{`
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
            <div className="min-h-screen academic-gradient relative" data-oid="eewk05o">
                {/* 简洁的背景装饰 */}
                <div
                    className="absolute inset-0 overflow-hidden pointer-events-none"
                    data-oid="w0:nltz"
                >
                    <div
                        className="absolute top-20 right-20 w-32 h-32 bg-blue-100/30 rounded-full animate-subtle-float"
                        data-oid="ef16lwb"
                    ></div>
                    <div
                        className="absolute bottom-40 left-20 w-24 h-24 bg-slate-100/40 rounded-full animate-subtle-float"
                        style={{ animationDelay: '2s' }}
                        data-oid="_pa__3-"
                    ></div>
                    <div
                        className="absolute top-1/2 right-1/3 w-16 h-16 bg-indigo-100/30 rounded-full animate-subtle-float"
                        style={{ animationDelay: '1s' }}
                        data-oid="ho6icuo"
                    ></div>
                </div>
                {/* Header */}
                <header
                    className="glass-effect shadow-lg border-b border-white/20 sticky top-0 z-50"
                    data-oid="-0j9q3h"
                >
                    <div className="max-w-6xl mx-auto px-6 py-4" data-oid="8.r:cne">
                        <nav className="flex justify-between items-center" data-oid="wog8htf">
                            <div
                                className="text-2xl font-bold text-gradient-subtle"
                                data-oid="6kesvml"
                            >
                                丁斋生 博士
                            </div>
                            <div className="hidden md:flex space-x-8" data-oid="-ic-qnk">
                                {['about', 'research', 'publications', 'updates'].map((section) => (
                                    <button
                                        key={section}
                                        onClick={() => setActiveSection(section)}
                                        className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                                            activeSection === section
                                                ? 'bg-blue-600 text-white font-medium shadow-lg'
                                                : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'
                                        }`}
                                        data-oid="lhl9flc"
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

                <main className="max-w-6xl mx-auto px-6 py-12" data-oid="f-a1rwy">
                    <div
                        className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                        data-oid="xcx_7qt"
                    >
                        {/* About Section */}
                        {activeSection === 'about' && (
                            <div className="grid md:grid-cols-3 gap-12" data-oid="vv9n8c5">
                                <div className="md:col-span-1" data-oid="y5s98r.">
                                    <div
                                        className="glass-effect rounded-2xl shadow-xl p-8 text-center subtle-hover"
                                        data-oid="pkx:5zu"
                                    >
                                        <div
                                            className="w-32 h-32 rounded-full mx-auto mb-6 overflow-hidden border-4 border-blue-200 shadow-lg"
                                            data-oid="94uwwb4"
                                        >
                                            <img
                                                src="/profile-photo.jpg"
                                                alt="丁斋生博士"
                                                className="object-cover h-[140px] w-[137px]"
                                                data-oid="91fbdhn"
                                            />
                                        </div>
                                        <h1
                                            className="text-2xl font-bold text-slate-800 mb-2"
                                            data-oid="wfsohn6"
                                        >
                                            丁斋生
                                        </h1>
                                        <p
                                            className="text-slate-600 mb-4 font-medium"
                                            data-oid="3z40f3k"
                                        >
                                            人工智能研究者
                                        </p>
                                        <div
                                            className="space-y-2 text-sm text-slate-500"
                                            data-oid="soy7p6u"
                                        >
                                            <p data-oid=".uzsy3.">📧 dzs@jsnu.edu.cn</p>
                                            <p data-oid="d2vvn9j">
                                                🏢 江苏师范大学电气工程及自动化学院
                                            </p>
                                            <p data-oid="azn-noa">📍 徐州市铜山区</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="md:col-span-2 space-y-8" data-oid="xk1zs-3">
                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid=":kzctrm"
                                    >
                                        <h2
                                            className="text-2xl font-bold text-slate-800 mb-6"
                                            data-oid="x8_dew6"
                                        >
                                            个人简介
                                        </h2>
                                        <div
                                            className="prose prose-slate max-w-none"
                                            data-oid="3ps_my3"
                                        >
                                            <p
                                                className="text-slate-600 leading-relaxed mb-4"
                                                data-oid="2ntbe3c"
                                            >
                                                江苏师范大学电气学院讲师，主要从事计算机视觉、多模态融合、医学图像处理、目标跟踪等方向的研究工作。
                                                在过去的几年中，我专注于深度学习算法的理论研究与实际应用，特别是在多模态图像融合和医学图像处理领域取得了重要进展。目前已发表SCI论文30余篇，其中Q1区论文10余篇。
                                            </p>
                                            <p
                                                className="text-slate-600 leading-relaxed"
                                                data-oid="31bp1dm"
                                            ></p>
                                        </div>
                                    </div>

                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="f8w831c"
                                    >
                                        <h2
                                            className="text-2xl font-bold text-slate-800 mb-6"
                                            data-oid="pm2w6la"
                                        >
                                            教育背景
                                        </h2>
                                        <div className="space-y-4" data-oid="ps93dpc">
                                            <div
                                                className="border-l-4 border-blue-400 pl-6"
                                                data-oid="1jh759o"
                                            >
                                                <h3
                                                    className="font-semibold text-slate-800"
                                                    data-oid="jz-ncxk"
                                                >
                                                    博士学位 - 信息与通信工程
                                                </h3>
                                                <p className="text-slate-600" data-oid="uxtrg1e">
                                                    云南大学 | 2017-2023
                                                </p>
                                            </div>
                                            <div
                                                className="border-l-4 border-green-400 pl-6"
                                                data-oid="b4b5h7c"
                                            >
                                                <h3
                                                    className="font-semibold text-slate-800"
                                                    data-oid="_kx:vh4"
                                                >
                                                    学士学位 - 测控技术与仪器
                                                </h3>
                                                <p className="text-slate-600" data-oid="a0:vy9w">
                                                    华东理工大学 | 2013-2017
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="bzwaftd"
                                    >
                                        <h2
                                            className="text-2xl font-bold text-slate-800 mb-6"
                                            data-oid="xjwn9lh"
                                        >
                                            工作经历
                                        </h2>
                                        <div className="space-y-4" data-oid="fvu_nxu">
                                            <div
                                                className="border-l-4 border-purple-400 pl-6"
                                                data-oid="hhpbnp-"
                                            >
                                                <h3
                                                    className="font-semibold text-slate-800"
                                                    data-oid="dh-kdx:"
                                                >
                                                    讲师 - 电气工程及自动化学院
                                                </h3>
                                                <p className="text-slate-600" data-oid="rqxr.3z">
                                                    江苏师范大学 | 2023年至今
                                                </p>
                                                <p
                                                    className="text-slate-500 text-sm mt-2"
                                                    data-oid="b_8yd-."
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
                            <div className="space-y-8" data-oid="4fi0sui">
                                <h1
                                    className="text-4xl font-bold text-slate-800 mb-8"
                                    data-oid="hbcav5x"
                                >
                                    研究方向
                                </h1>
                                <div className="grid md:grid-cols-2 gap-8" data-oid="cqvwuk6">
                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="pj9q:hv"
                                    >
                                        <div
                                            className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="t81yohg"
                                        >
                                            <span className="text-2xl" data-oid="ecr_hp1">
                                                🦾
                                            </span>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid=":vay2j."
                                        >
                                            具身智能
                                        </h3>
                                        <p className="text-slate-600 mb-4" data-oid="enp_z-i">
                                            研究智能体在物理环境中的感知、决策和行动能力，实现机器人与环境的智能交互。
                                        </p>
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="wh7plvj"
                                        >
                                            <li data-oid="03i:p4a">• 机器人运动规划与控制</li>
                                            <li data-oid=":m6wutf">• 环境感知与建模</li>
                                            <li data-oid="0wc3mia">• 人机协作与交互</li>
                                            <li data-oid="q-6bt6q">• 强化学习在机器人中的应用</li>
                                        </ul>
                                    </div>

                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="yby7508"
                                    >
                                        <div
                                            className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="5y1rzle"
                                        >
                                            <span className="text-2xl" data-oid="mkw26vf">
                                                👁️
                                            </span>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid="4hcxq97"
                                        >
                                            计算机视觉
                                        </h3>
                                        <p className="text-slate-600 mb-4" data-oid="t.r4wkj">
                                            图像识别、目标检测、语义分割等视觉理解任务的算法研究与应用开发。
                                        </p>
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="cfor94k"
                                        >
                                            <li data-oid="6mqjccu">• 深度卷积神经网络设计</li>
                                            <li data-oid="9ghia83">• 目标检测与跟踪算法</li>
                                            <li data-oid="koy.vv4">• 图像语义分割技术</li>
                                            <li data-oid="mknow_n">• 视觉SLAM与三维重建</li>
                                        </ul>
                                    </div>

                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="sctqwoz"
                                    >
                                        <div
                                            className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="_jrggky"
                                        >
                                            <span className="text-2xl" data-oid="8fnxj:_">
                                                🔗
                                            </span>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid="j8526qx"
                                        >
                                            多模态融合
                                        </h3>
                                        <p className="text-slate-600 mb-4" data-oid="r.zn:jz">
                                            研究视觉、文本、音频等多种模态信息的有效融合方法，构建统一的多模态理解框架。
                                        </p>
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="-kq103j"
                                        >
                                            <li data-oid="vi:x6qk">• 视觉-语言联合建模</li>
                                            <li data-oid="g88dpol">• 跨模态注意力机制</li>
                                            <li data-oid="-2r:n4c">• 多模态特征对齐技术</li>
                                            <li data-oid="w63m1ku">• 统一多模态表示学习</li>
                                        </ul>
                                    </div>

                                    <div
                                        className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        data-oid="te07jm4"
                                    >
                                        <div
                                            className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="ww21l9x"
                                        >
                                            <span className="text-2xl" data-oid="oiqefto">
                                                🎓
                                            </span>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid="7vsu:_n"
                                        >
                                            知识蒸馏
                                        </h3>
                                        <p className="text-slate-600 mb-4" data-oid="b2g4-a:">
                                            研究大型模型向小型模型的知识转移技术，实现模型压缩与性能保持的平衡。
                                        </p>
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="db0sp5p"
                                        >
                                            <li data-oid="sv8hpbz">• 教师-学生网络架构设计</li>
                                            <li data-oid="lofpnux">• 特征级知识蒸馏方法</li>
                                            <li data-oid="b07c2ia">• 在线知识蒸馏技术</li>
                                            <li data-oid="9hiklpi">• 跨域知识迁移学习</li>
                                        </ul>
                                    </div>
                                </div>

                                {/* Research Highlights Section */}
                                <div className="mt-12" data-oid="_:eb256">
                                    <h2
                                        className="text-2xl font-bold text-slate-800 mb-6"
                                        data-oid="qvj8g_6"
                                    >
                                        研究亮点
                                    </h2>
                                    <div
                                        className="bg-gradient-to-r from-blue-50 to-slate-50 rounded-2xl p-8 border border-blue-100"
                                        data-oid="dr6mtxf"
                                    >
                                        <div
                                            className="grid md:grid-cols-4 gap-6"
                                            data-oid=":7x_70s"
                                        >
                                            <div className="text-center" data-oid="g6.vv0y">
                                                <div
                                                    className="text-3xl font-bold text-blue-600 mb-2"
                                                    data-oid="o9hyagl"
                                                >
                                                    20+
                                                </div>
                                                <div className="text-slate-600" data-oid="970.-vz">
                                                    SCI论文发表
                                                </div>
                                            </div>
                                            <div className="text-center" data-oid="3b5dcu8">
                                                <div
                                                    className="text-3xl font-bold text-green-600 mb-2"
                                                    data-oid="1jwf3il"
                                                >
                                                    5+
                                                </div>
                                                <div className="text-slate-600" data-oid="v21d83i">
                                                    Q1区高质量论文
                                                </div>
                                            </div>
                                            <div className="text-center" data-oid="9i8:0jc">
                                                <div
                                                    className="text-3xl font-bold text-purple-600 mb-2"
                                                    data-oid="evik:5t"
                                                >
                                                    3+
                                                </div>
                                                <div className="text-slate-600" data-oid="76ejt9a">
                                                    国家级项目参与
                                                </div>
                                            </div>
                                            <div className="text-center" data-oid="kd9f_a:">
                                                <div
                                                    className="text-3xl font-bold text-orange-600 mb-2"
                                                    data-oid="boph08v"
                                                >
                                                    5+
                                                </div>
                                                <div className="text-slate-600" data-oid="5m959g4">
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
                            <div className="space-y-8" data-oid="a-kx.f.">
                                <h1
                                    className="text-4xl font-bold text-slate-800 mb-8"
                                    data-oid="i74_0b."
                                >
                                    学术成果
                                </h1>
                                <div className="space-y-6" data-oid="j67xvlh">
                                    {publications.map((pub, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                            data-oid="fjkujae"
                                        >
                                            <div
                                                className="flex items-start justify-between mb-4"
                                                data-oid="bku5.s_"
                                            >
                                                <div
                                                    className="flex items-center space-x-2"
                                                    data-oid="gw_wsbq"
                                                >
                                                    <span
                                                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                                                        data-oid="j3tq0qn"
                                                    >
                                                        {pub.type}
                                                    </span>
                                                    {pub.impact && (
                                                        <span
                                                            className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                                                            data-oid="5:u62me"
                                                        >
                                                            {pub.impact}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <h3
                                                className="text-xl font-bold text-slate-800 mb-2"
                                                data-oid="lz88_nb"
                                            >
                                                {pub.title}
                                            </h3>
                                            <p className="text-slate-600 mb-2" data-oid="i:8vw:y">
                                                作者：{pub.authors}
                                            </p>
                                            <p
                                                className="text-slate-500 text-sm"
                                                data-oid="2zd4.88"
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
                            <div className="space-y-8" data-oid="qpgm-m1">
                                <div
                                    className="flex items-center justify-between"
                                    data-oid="xr8l-t-"
                                >
                                    <h1
                                        className="text-4xl font-bold text-slate-800"
                                        data-oid="d3bj7v4"
                                    >
                                        学术动态
                                    </h1>
                                    <div
                                        className="flex items-center space-x-2 text-sm text-slate-500"
                                        data-oid="_9g06-y"
                                    >
                                        <div
                                            className="w-2 h-2 bg-green-400 rounded-full animate-pulse"
                                            data-oid="ug9vkj-"
                                        ></div>
                                        <span data-oid="b2_gtpc">实时更新</span>
                                    </div>
                                </div>

                                <div className="space-y-6" data-oid="i.:n-nz">
                                    {academicUpdates.length > 0 ? (
                                        academicUpdates.map((update, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all hover:scale-[1.02]"
                                                data-oid="84pau02"
                                            >
                                                <div
                                                    className="flex items-start justify-between mb-4"
                                                    data-oid="-ajii3k"
                                                >
                                                    <div
                                                        className="flex items-center space-x-3"
                                                        data-oid="mkm6yr_"
                                                    >
                                                        <div
                                                            className={`w-3 h-3 rounded-full ${
                                                                update.status === '已发表'
                                                                    ? 'bg-green-400'
                                                                    : update.status === '即将进行'
                                                                      ? 'bg-yellow-400'
                                                                      : 'bg-blue-400'
                                                            }`}
                                                            data-oid="k3m0382"
                                                        ></div>
                                                        <span
                                                            className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium"
                                                            data-oid="os4ms0c"
                                                        >
                                                            {update.type}
                                                        </span>
                                                    </div>
                                                    <span
                                                        className="text-sm text-slate-500"
                                                        data-oid="vxit283"
                                                    >
                                                        {update.date}
                                                    </span>
                                                </div>
                                                <h3
                                                    className="text-xl font-bold text-slate-800 mb-2"
                                                    data-oid="jup1esk"
                                                >
                                                    {update.title}
                                                </h3>
                                                <p
                                                    className="text-slate-600 mb-2"
                                                    data-oid="o8akuga"
                                                >
                                                    {update.venue}
                                                </p>
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid="mz.4-:z"
                                                >
                                                    <span
                                                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                            update.status === '已发表'
                                                                ? 'bg-green-100 text-green-700'
                                                                : update.status === '即将进行'
                                                                  ? 'bg-yellow-100 text-yellow-700'
                                                                  : 'bg-blue-100 text-blue-700'
                                                        }`}
                                                        data-oid="u9lf.3m"
                                                    >
                                                        {update.status}
                                                    </span>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div
                                            className="bg-white rounded-2xl shadow-lg p-16 text-center"
                                            data-oid=":fgd364"
                                        >
                                            {/* 沙漏图标容器 */}
                                            <div
                                                className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full mx-auto mb-8 flex items-center justify-center"
                                                data-oid="-z.gxv0"
                                            >
                                                <div className="relative" data-oid="qw7apd3">
                                                    <span
                                                        className="text-3xl animate-pulse"
                                                        data-oid="fe2hvev"
                                                    >
                                                        ⏳
                                                    </span>
                                                    <div
                                                        className="absolute inset-0 animate-spin-slow opacity-30"
                                                        data-oid=".8mk421"
                                                    >
                                                        <span
                                                            className="text-3xl"
                                                            data-oid="qtlabo3"
                                                        >
                                                            ⌛
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* 主标题 */}
                                            <h3
                                                className="text-2xl font-bold text-slate-800 mb-4"
                                                data-oid="_rjftdi"
                                            >
                                                内容正在更新中
                                            </h3>

                                            {/* 副标题 */}
                                            <p
                                                className="text-lg text-slate-600 mb-6"
                                                data-oid="-5e8upa"
                                            >
                                                学术动态内容正在整理中
                                            </p>

                                            {/* 详细说明 */}
                                            <div className="max-w-md mx-auto" data-oid="6v5cw49">
                                                <p
                                                    className="text-slate-500 leading-relaxed mb-4"
                                                    data-oid="qs9qw25"
                                                >
                                                    我们正在收集和整理最新的学术动态信息，包括论文发表、会议报告、项目进展等内容。
                                                </p>
                                                <p
                                                    className="text-slate-500 leading-relaxed"
                                                    data-oid="bx-9t4c"
                                                >
                                                    敬请期待精彩内容的更新！
                                                </p>
                                            </div>

                                            {/* 装饰性元素 */}
                                            <div
                                                className="flex justify-center items-center space-x-2 mt-8"
                                                data-oid="11f71dj"
                                            >
                                                <div
                                                    className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                                                    data-oid="nsr:3m8"
                                                ></div>
                                                <div
                                                    className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                                                    style={{ animationDelay: '0.1s' }}
                                                    data-oid="ppusl7w"
                                                ></div>
                                                <div
                                                    className="w-2 h-2 bg-green-400 rounded-full animate-bounce"
                                                    style={{ animationDelay: '0.2s' }}
                                                    data-oid="ggq0v-p"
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
                <footer className="bg-white/80 border-t border-slate-200 mt-20" data-oid="9si31k5">
                    <div className="max-w-6xl mx-auto px-6 py-8" data-oid="svd7zu2">
                        <div className="text-center text-slate-500" data-oid="qkud9a:">
                            <p data-oid="6nhk6lb">
                                © 2025 丁斋生博士个人学术网站 | 最后更新：2025年7月15日
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
