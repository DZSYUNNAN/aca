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
            <style jsx data-oid="ww6rie-">{`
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
            `}</style>
            <div
                className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50"
                data-oid="a4-owkf"
            >
                {/* Header */}
                <header className="bg-white shadow-sm border-b" data-oid="s2jr0bj">
                    <div className="max-w-6xl mx-auto px-6 py-4" data-oid=":3bmx29">
                        <nav className="flex justify-between items-center" data-oid=":w881n7">
                            <div className="text-2xl font-bold text-slate-800" data-oid="3-ss:af">
                                丁斋生 博士
                            </div>
                            <div className="hidden md:flex space-x-8" data-oid=".2kw8uk">
                                {['about', 'research', 'publications', 'updates'].map((section) => (
                                    <button
                                        key={section}
                                        onClick={() => setActiveSection(section)}
                                        className={`px-4 py-2 rounded-lg transition-all ${
                                            activeSection === section
                                                ? 'bg-blue-100 text-blue-700 font-medium'
                                                : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100'
                                        }`}
                                        data-oid="3_bnjfw"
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

                <main className="max-w-6xl mx-auto px-6 py-12" data-oid=".8.a95q">
                    <div
                        className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                        data-oid="f_6vvtq"
                    >
                        {/* About Section */}
                        {activeSection === 'about' && (
                            <div className="grid md:grid-cols-3 gap-12" data-oid="bwib8ou">
                                <div className="md:col-span-1" data-oid=":aa-q7-">
                                    <div
                                        className="bg-white rounded-2xl shadow-lg p-8 text-center"
                                        data-oid="zwu.bhl"
                                    >
                                        <div
                                            className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold"
                                            data-oid="o718f9t"
                                        >
                                            张
                                        </div>
                                        <h1
                                            className="text-2xl font-bold text-slate-800 mb-2"
                                            data-oid="f77hw1s"
                                        >
                                            丁斋生
                                        </h1>
                                        <p className="text-slate-600 mb-4" data-oid="x23agp4">
                                            人工智能
                                        </p>
                                        <div
                                            className="space-y-2 text-sm text-slate-500"
                                            data-oid="54n44bg"
                                        >
                                            <p data-oid="ts1ru2o">📧 dzs@jsnu.edu.cn</p>
                                            <p data-oid="loh9j-m">
                                                🏢 江苏师范大学电气工程及自动化学院
                                            </p>
                                            <p data-oid="nc8euct">📍 徐州市铜山区</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="md:col-span-2 space-y-8" data-oid="en6ruku">
                                    <div
                                        className="bg-white rounded-2xl shadow-lg p-8"
                                        data-oid="m9.urp1"
                                    >
                                        <h2
                                            className="text-2xl font-bold text-slate-800 mb-6"
                                            data-oid="7o:k9sx"
                                        >
                                            个人简介
                                        </h2>
                                        <div
                                            className="prose prose-slate max-w-none"
                                            data-oid="tu8nmco"
                                        >
                                            <p
                                                className="text-slate-600 leading-relaxed mb-4"
                                                data-oid="o.yq:gb"
                                            >
                                                江苏师范大学电气学院讲师，主要从事计算机视觉、多模态融合、医学图像处理、目标跟踪等方向的研究工作。
                                                在过去的几年中，我专注于深度学习算法的理论研究与实际应用，特别是在多模态图像融合和医学图像处理领域取得了重要进展。目前已发表SCI论文30余篇，其中Q1区论文10余篇。
                                            </p>
                                            <p
                                                className="text-slate-600 leading-relaxed"
                                                data-oid="zhui_1d"
                                            ></p>
                                        </div>
                                    </div>

                                    <div
                                        className="bg-white rounded-2xl shadow-lg p-8"
                                        data-oid="0xiulw8"
                                    >
                                        <h2
                                            className="text-2xl font-bold text-slate-800 mb-6"
                                            data-oid="cohugsx"
                                        >
                                            教育背景
                                        </h2>
                                        <div className="space-y-4" data-oid="ocoi_xz">
                                            <div
                                                className="border-l-4 border-blue-400 pl-6"
                                                data-oid="r39hgpu"
                                            >
                                                <h3
                                                    className="font-semibold text-slate-800"
                                                    data-oid="xkf46o6"
                                                >
                                                    博士学位 - 信息与通信工程
                                                </h3>
                                                <p className="text-slate-600" data-oid="usk7hqs">
                                                    云南大学 | 2017-2023
                                                </p>
                                            </div>
                                            <div
                                                className="border-l-4 border-green-400 pl-6"
                                                data-oid="9b-jjgs"
                                            >
                                                <h3
                                                    className="font-semibold text-slate-800"
                                                    data-oid="40hgo1t"
                                                >
                                                    学士学位 - 测控技术与仪器
                                                </h3>
                                                <p className="text-slate-600" data-oid="kr8ieti">
                                                    华东理工大学 | 2013-2017
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div
                                        className="bg-white rounded-2xl shadow-lg p-8"
                                        data-oid="384sqb0"
                                    >
                                        <h2
                                            className="text-2xl font-bold text-slate-800 mb-6"
                                            data-oid="f--fxp4"
                                        >
                                            工作经历
                                        </h2>
                                        <div className="space-y-4" data-oid="mr6u468">
                                            <div
                                                className="border-l-4 border-purple-400 pl-6"
                                                data-oid="00:re_5"
                                            >
                                                <h3
                                                    className="font-semibold text-slate-800"
                                                    data-oid="im5rlnm"
                                                >
                                                    讲师 - 电气工程及自动化学院
                                                </h3>
                                                <p className="text-slate-600" data-oid="50n.3n7">
                                                    江苏师范大学 | 2023年至今
                                                </p>
                                                <p
                                                    className="text-slate-500 text-sm mt-2"
                                                    data-oid="b213ji2"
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
                            <div className="space-y-8" data-oid="y4go5rz">
                                <h1
                                    className="text-4xl font-bold text-slate-800 mb-8"
                                    data-oid="vaa_1ya"
                                >
                                    研究方向
                                </h1>
                                <div className="grid md:grid-cols-2 gap-8" data-oid="z2bl0x.">
                                    <div
                                        className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                        data-oid="pb1.7-6"
                                    >
                                        <div
                                            className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="d6zgjk4"
                                        >
                                            <span className="text-2xl" data-oid="vi.uo:j">
                                                🦾
                                            </span>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid="e8eixyj"
                                        >
                                            具身智能
                                        </h3>
                                        <p className="text-slate-600 mb-4" data-oid="0g2n9x1">
                                            研究智能体在物理环境中的感知、决策和行动能力，实现机器人与环境的智能交互。
                                        </p>
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="zc7k6k5"
                                        >
                                            <li data-oid="9_ud38-">• 机器人运动规划与控制</li>
                                            <li data-oid="6an1gfo">• 环境感知与建模</li>
                                            <li data-oid="4081q.p">• 人机协作与交互</li>
                                            <li data-oid="3uv6mdd">• 强化学习在机器人中的应用</li>
                                        </ul>
                                    </div>

                                    <div
                                        className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                        data-oid="-6unutu"
                                    >
                                        <div
                                            className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid=".o9ng.r"
                                        >
                                            <span className="text-2xl" data-oid="1m-0kzg">
                                                👁️
                                            </span>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid="k21270z"
                                        >
                                            计算机视觉
                                        </h3>
                                        <p className="text-slate-600 mb-4" data-oid="mwbec.j">
                                            图像识别、目标检测、语义分割等视觉理解任务的算法研究与应用开发。
                                        </p>
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="7050guz"
                                        >
                                            <li data-oid="-sgk9on">• 深度卷积神经网络设计</li>
                                            <li data-oid="u2w--ix">• 目标检测与跟踪算法</li>
                                            <li data-oid="6z49etn">• 图像语义分割技术</li>
                                            <li data-oid="mjed-n6">• 视觉SLAM与三维重建</li>
                                        </ul>
                                    </div>

                                    <div
                                        className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                        data-oid="iuxuhza"
                                    >
                                        <div
                                            className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="893p0pq"
                                        >
                                            <span className="text-2xl" data-oid=".ay_2tm">
                                                🔗
                                            </span>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid="xqw05nl"
                                        >
                                            多模态融合
                                        </h3>
                                        <p className="text-slate-600 mb-4" data-oid="d-gtx6n">
                                            研究视觉、文本、音频等多种模态信息的有效融合方法，构建统一的多模态理解框架。
                                        </p>
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="bvv5xm."
                                        >
                                            <li data-oid="vz5wimx">• 视觉-语言联合建模</li>
                                            <li data-oid="d:1de3i">• 跨模态注意力机制</li>
                                            <li data-oid="zg3vszj">• 多模态特征对齐技术</li>
                                            <li data-oid="nrz-orl">• 统一多模态表示学习</li>
                                        </ul>
                                    </div>

                                    <div
                                        className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                        data-oid="k8w5:zj"
                                    >
                                        <div
                                            className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="z65fe8w"
                                        >
                                            <span className="text-2xl" data-oid="df9s061">
                                                🎓
                                            </span>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid="89z_r1v"
                                        >
                                            知识蒸馏
                                        </h3>
                                        <p className="text-slate-600 mb-4" data-oid="03-gsk0">
                                            研究大型模型向小型模型的知识转移技术，实现模型压缩与性能保持的平衡。
                                        </p>
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="iya4tn-"
                                        >
                                            <li data-oid=":x:lua5">• 教师-学生网络架构设计</li>
                                            <li data-oid="oz1vz_m">• 特征级知识蒸馏方法</li>
                                            <li data-oid="slfgaa.">• 在线知识蒸馏技术</li>
                                            <li data-oid="go:0bde">• 跨域知识迁移学习</li>
                                        </ul>
                                    </div>
                                </div>

                                {/* Research Highlights Section */}
                                <div className="mt-12" data-oid="y8f.d02">
                                    <h2
                                        className="text-2xl font-bold text-slate-800 mb-6"
                                        data-oid="189ksze"
                                    >
                                        研究亮点
                                    </h2>
                                    <div
                                        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8"
                                        data-oid="q_gf8ag"
                                    >
                                        <div
                                            className="grid md:grid-cols-4 gap-6"
                                            data-oid="2jwdrpb"
                                        >
                                            <div className="text-center" data-oid="6gz64tp">
                                                <div
                                                    className="text-3xl font-bold text-blue-600 mb-2"
                                                    data-oid="a3q1l.z"
                                                >
                                                    30+
                                                </div>
                                                <div className="text-slate-600" data-oid="wr61ezf">
                                                    SCI论文发表
                                                </div>
                                            </div>
                                            <div className="text-center" data-oid=":5_waq_">
                                                <div
                                                    className="text-3xl font-bold text-green-600 mb-2"
                                                    data-oid="od-gb_d"
                                                >
                                                    10+
                                                </div>
                                                <div className="text-slate-600" data-oid="ksdhbyu">
                                                    Q1区高质量论文
                                                </div>
                                            </div>
                                            <div className="text-center" data-oid="_vavc5x">
                                                <div
                                                    className="text-3xl font-bold text-purple-600 mb-2"
                                                    data-oid="2mxibp."
                                                >
                                                    5+
                                                </div>
                                                <div className="text-slate-600" data-oid="2c.kyop">
                                                    国家级项目参与
                                                </div>
                                            </div>
                                            <div className="text-center" data-oid="cfp6v09">
                                                <div
                                                    className="text-3xl font-bold text-orange-600 mb-2"
                                                    data-oid="cv3239j"
                                                >
                                                    8+
                                                </div>
                                                <div className="text-slate-600" data-oid="lpritv8">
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
                            <div className="space-y-8" data-oid="7zen22w">
                                <h1
                                    className="text-4xl font-bold text-slate-800 mb-8"
                                    data-oid="_wml4iu"
                                >
                                    学术成果
                                </h1>
                                <div className="space-y-6" data-oid="dz.gn03">
                                    {publications.map((pub, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                            data-oid="6-pg841"
                                        >
                                            <div
                                                className="flex items-start justify-between mb-4"
                                                data-oid="-3a9ni7"
                                            >
                                                <div
                                                    className="flex items-center space-x-2"
                                                    data-oid="avmzo65"
                                                >
                                                    <span
                                                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                                                        data-oid="y3m-xd6"
                                                    >
                                                        {pub.type}
                                                    </span>
                                                    {pub.impact && (
                                                        <span
                                                            className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                                                            data-oid="r-39n:5"
                                                        >
                                                            {pub.impact}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <h3
                                                className="text-xl font-bold text-slate-800 mb-2"
                                                data-oid="3gjplhg"
                                            >
                                                {pub.title}
                                            </h3>
                                            <p className="text-slate-600 mb-2" data-oid="4:x3z8i">
                                                作者：{pub.authors}
                                            </p>
                                            <p
                                                className="text-slate-500 text-sm"
                                                data-oid=".qvropn"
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
                            <div className="space-y-8" data-oid="_61bq96">
                                <div
                                    className="flex items-center justify-between"
                                    data-oid="7xjza80"
                                >
                                    <h1
                                        className="text-4xl font-bold text-slate-800"
                                        data-oid="rumxtdx"
                                    >
                                        学术动态
                                    </h1>
                                    <div
                                        className="flex items-center space-x-2 text-sm text-slate-500"
                                        data-oid="ousljt_"
                                    >
                                        <div
                                            className="w-2 h-2 bg-green-400 rounded-full animate-pulse"
                                            data-oid="56w1pd."
                                        ></div>
                                        <span data-oid="kbgyv.i">实时更新</span>
                                    </div>
                                </div>

                                <div className="space-y-6" data-oid=".ldwmsc">
                                    {academicUpdates.length > 0 ? (
                                        academicUpdates.map((update, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all hover:scale-[1.02]"
                                                data-oid="wwdr9_k"
                                            >
                                                <div
                                                    className="flex items-start justify-between mb-4"
                                                    data-oid="_o-czrd"
                                                >
                                                    <div
                                                        className="flex items-center space-x-3"
                                                        data-oid="klt45j7"
                                                    >
                                                        <div
                                                            className={`w-3 h-3 rounded-full ${
                                                                update.status === '已发表'
                                                                    ? 'bg-green-400'
                                                                    : update.status === '即将进行'
                                                                      ? 'bg-yellow-400'
                                                                      : 'bg-blue-400'
                                                            }`}
                                                            data-oid="c596ha6"
                                                        ></div>
                                                        <span
                                                            className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium"
                                                            data-oid="h16bbj9"
                                                        >
                                                            {update.type}
                                                        </span>
                                                    </div>
                                                    <span
                                                        className="text-sm text-slate-500"
                                                        data-oid="1gf_ub7"
                                                    >
                                                        {update.date}
                                                    </span>
                                                </div>
                                                <h3
                                                    className="text-xl font-bold text-slate-800 mb-2"
                                                    data-oid="63vdmp9"
                                                >
                                                    {update.title}
                                                </h3>
                                                <p
                                                    className="text-slate-600 mb-2"
                                                    data-oid="443oyby"
                                                >
                                                    {update.venue}
                                                </p>
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid="z_:y5o:"
                                                >
                                                    <span
                                                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                            update.status === '已发表'
                                                                ? 'bg-green-100 text-green-700'
                                                                : update.status === '即将进行'
                                                                  ? 'bg-yellow-100 text-yellow-700'
                                                                  : 'bg-blue-100 text-blue-700'
                                                        }`}
                                                        data-oid="xdxg5g3"
                                                    >
                                                        {update.status}
                                                    </span>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div
                                            className="bg-white rounded-2xl shadow-lg p-16 text-center"
                                            data-oid="mx1gdli"
                                        >
                                            {/* 沙漏图标容器 */}
                                            <div
                                                className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full mx-auto mb-8 flex items-center justify-center"
                                                data-oid="8nzwzf3"
                                            >
                                                <div className="relative" data-oid="mkr1k2b">
                                                    <span
                                                        className="text-3xl animate-pulse"
                                                        data-oid=":h_4jvx"
                                                    >
                                                        ⏳
                                                    </span>
                                                    <div
                                                        className="absolute inset-0 animate-spin-slow opacity-30"
                                                        data-oid=".8nyd9-"
                                                    >
                                                        <span
                                                            className="text-3xl"
                                                            data-oid="z6gcdk9"
                                                        >
                                                            ⌛
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* 主标题 */}
                                            <h3
                                                className="text-2xl font-bold text-slate-800 mb-4"
                                                data-oid="jq40ame"
                                            >
                                                内容正在更新中
                                            </h3>

                                            {/* 副标题 */}
                                            <p
                                                className="text-lg text-slate-600 mb-6"
                                                data-oid="akkrnby"
                                            >
                                                学术动态内容正在整理中
                                            </p>

                                            {/* 详细说明 */}
                                            <div className="max-w-md mx-auto" data-oid="h:jf.i9">
                                                <p
                                                    className="text-slate-500 leading-relaxed mb-4"
                                                    data-oid="y6khecm"
                                                >
                                                    我们正在收集和整理最新的学术动态信息，包括论文发表、会议报告、项目进展等内容。
                                                </p>
                                                <p
                                                    className="text-slate-500 leading-relaxed"
                                                    data-oid="-cu29-_"
                                                >
                                                    敬请期待精彩内容的更新！
                                                </p>
                                            </div>

                                            {/* 装饰性元素 */}
                                            <div
                                                className="flex justify-center items-center space-x-2 mt-8"
                                                data-oid="edup7ex"
                                            >
                                                <div
                                                    className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                                                    data-oid="7x2ucu3"
                                                ></div>
                                                <div
                                                    className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                                                    style={{ animationDelay: '0.1s' }}
                                                    data-oid="9j2yyv1"
                                                ></div>
                                                <div
                                                    className="w-2 h-2 bg-green-400 rounded-full animate-bounce"
                                                    style={{ animationDelay: '0.2s' }}
                                                    data-oid="i419y81"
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
                <footer className="bg-white border-t mt-20" data-oid="88xl3ba">
                    <div className="max-w-6xl mx-auto px-6 py-8" data-oid=".18c07b">
                        <div className="text-center text-slate-500" data-oid=":vwztc4">
                            <p data-oid="l3zhvl3">
                                © 2025 丁斋生博士个人学术网站 | 最后更新：2024年1月15日
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
