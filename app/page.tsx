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
            date: '2025-01-15',
            type: '论文发表',
            title: 'ACL-Net: 基于属性感知对比学习的医学图像融合网络',
            venue: 'IEEE Signal Processing Letters',
            status: '已发表',
        },
        {
            date: '2025-01-10',
            type: '论文发表',
            title: '基于语义互补蒸馏框架的红外可见光图像融合与去噪',
            venue: 'Knowledge-Based Systems',
            status: '已发表',
        },
        {
            date: '2024-12-20',
            type: '会议报告',
            title: '多模态医学图像融合的深度学习方法',
            venue: '第十二届中国图像图形学大会 (CCIG 2024)',
            status: '已完成',
        },
        {
            date: '2024-11-28',
            type: '学术合作',
            title: '与华为技术有限公司建立联合实验室',
            venue: '多模态图像处理技术产业化应用研究',
            status: '已签约',
        },
        {
            date: '2024-10-15',
            type: '获奖荣誉',
            title: '江苏省科学技术奖二等奖',
            venue: '多模态医学图像融合关键技术及产业化应用',
            status: '已获奖',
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
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50" data-oid=":72zvma">
            {/* Header */}
            <header className="bg-white shadow-sm border-b" data-oid="dt.bvxo">
                <div className="max-w-6xl mx-auto px-6 py-4" data-oid="4id2530">
                    <nav className="flex justify-between items-center" data-oid="823gn36">
                        <div className="text-2xl font-bold text-slate-800" data-oid="g9h:h:6">
                            丁斋生 博士
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="1h2-try">
                            {['about', 'research', 'publications', 'updates'].map((section) => (
                                <button
                                    key={section}
                                    onClick={() => setActiveSection(section)}
                                    className={`px-4 py-2 rounded-lg transition-all ${
                                        activeSection === section
                                            ? 'bg-blue-100 text-blue-700 font-medium'
                                            : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100'
                                    }`}
                                    data-oid="jes51dh"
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

            <main className="max-w-6xl mx-auto px-6 py-12" data-oid="_6k5ky0">
                <div
                    className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    data-oid=".j.qilc"
                >
                    {/* About Section */}
                    {activeSection === 'about' && (
                        <div className="grid md:grid-cols-3 gap-12" data-oid="blcy_0z">
                            <div className="md:col-span-1" data-oid="suktf8v">
                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8 text-center"
                                    data-oid="yfh6qx5"
                                >
                                    <div
                                        className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold"
                                        data-oid="ko.qs9f"
                                    >
                                        张
                                    </div>
                                    <h1
                                        className="text-2xl font-bold text-slate-800 mb-2"
                                        data-oid="3ipm9q8"
                                    >
                                        丁斋生
                                    </h1>
                                    <p className="text-slate-600 mb-4" data-oid="w.nb4vq">
                                        人工智能
                                    </p>
                                    <div
                                        className="space-y-2 text-sm text-slate-500"
                                        data-oid="-5fe:pq"
                                    >
                                        <p data-oid="mc3yrhb">📧 dzs@jsnu.edu.cn</p>
                                        <p data-oid="0jvwt3a">
                                            🏢 江苏师范大学电气工程及自动化学院
                                        </p>
                                        <p data-oid="u302keu">📍 徐州市铜山区</p>
                                    </div>
                                </div>
                            </div>

                            <div className="md:col-span-2 space-y-8" data-oid="a:qjlr:">
                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8"
                                    data-oid="0bdmvok"
                                >
                                    <h2
                                        className="text-2xl font-bold text-slate-800 mb-6"
                                        data-oid="nlommny"
                                    >
                                        个人简介
                                    </h2>
                                    <div
                                        className="prose prose-slate max-w-none"
                                        data-oid="-fmdh6e"
                                    >
                                        <p
                                            className="text-slate-600 leading-relaxed mb-4"
                                            data-oid="cqlnkf8"
                                        >
                                            江苏师范大学电气学院讲师，主要从事计算机视觉、多模态融合、医学图像处理、目标跟踪等方向的研究工作。
                                            在过去的几年中，我专注于深度学习算法的理论研究与实际应用，特别是在多模态图像融合和医学图像处理领域取得了重要进展。目前已发表SCI论文30余篇，其中Q1区论文10余篇。
                                        </p>
                                        <p
                                            className="text-slate-600 leading-relaxed"
                                            data-oid="tree9i2"
                                        ></p>
                                    </div>
                                </div>

                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8"
                                    data-oid=":p1e.e8"
                                >
                                    <h2
                                        className="text-2xl font-bold text-slate-800 mb-6"
                                        data-oid="5f6oco0"
                                    >
                                        教育背景
                                    </h2>
                                    <div className="space-y-4" data-oid="ohltdeb">
                                        <div
                                            className="border-l-4 border-blue-400 pl-6"
                                            data-oid="ynolyzi"
                                        >
                                            <h3
                                                className="font-semibold text-slate-800"
                                                data-oid="0zne1rt"
                                            >
                                                博士学位 - 信息与通信工程
                                            </h3>
                                            <p className="text-slate-600" data-oid="wstjgi0">
                                                云南大学 | 2017-2023
                                            </p>
                                        </div>
                                        <div
                                            className="border-l-4 border-green-400 pl-6"
                                            data-oid=":ioyv0-"
                                        >
                                            <h3
                                                className="font-semibold text-slate-800"
                                                data-oid="wvrar-j"
                                            >
                                                学士学位 - 测控技术与仪器
                                            </h3>
                                            <p className="text-slate-600" data-oid="uoc1i9q">
                                                华东理工大学 | 2013-2017
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Research Section */}
                    {activeSection === 'research' && (
                        <div className="space-y-8" data-oid="hv0r0oo">
                            <h1
                                className="text-4xl font-bold text-slate-800 mb-8"
                                data-oid="saqg3_v"
                            >
                                研究方向
                            </h1>
                            <div className="grid md:grid-cols-2 gap-8" data-oid="gpue1op">
                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                    data-oid="wli03cr"
                                >
                                    <div
                                        className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4"
                                        data-oid="ul0rz7e"
                                    >
                                        <span className="text-2xl" data-oid="_s_fo7q">
                                            🦾
                                        </span>
                                    </div>
                                    <h3
                                        className="text-xl font-bold text-slate-800 mb-4"
                                        data-oid="cg0_k:h"
                                    >
                                        具身智能
                                    </h3>
                                    <p className="text-slate-600 mb-4" data-oid="q-5t14u">
                                        研究智能体在物理环境中的感知、决策和行动能力，实现机器人与环境的智能交互。
                                    </p>
                                    <ul
                                        className="text-sm text-slate-500 space-y-1"
                                        data-oid="0.f5k93"
                                    >
                                        <li data-oid="767y8_j">• 机器人运动规划与控制</li>
                                        <li data-oid="5sj60ni">• 环境感知与建模</li>
                                        <li data-oid="0h0i9cl">• 人机协作与交互</li>
                                        <li data-oid="6.1zy30">• 强化学习在机器人中的应用</li>
                                    </ul>
                                </div>

                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                    data-oid="05hneld"
                                >
                                    <div
                                        className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"
                                        data-oid="ycxewr7"
                                    >
                                        <span className="text-2xl" data-oid="8eyp5_1">
                                            👁️
                                        </span>
                                    </div>
                                    <h3
                                        className="text-xl font-bold text-slate-800 mb-4"
                                        data-oid="73616ph"
                                    >
                                        计算机视觉
                                    </h3>
                                    <p className="text-slate-600 mb-4" data-oid="h7w:9jh">
                                        图像识别、目标检测、语义分割等视觉理解任务的算法研究与应用开发。
                                    </p>
                                    <ul
                                        className="text-sm text-slate-500 space-y-1"
                                        data-oid="y483ae-"
                                    >
                                        <li data-oid="b2we4x_">• 深度卷积神经网络设计</li>
                                        <li data-oid="11rkkp2">• 目标检测与跟踪算法</li>
                                        <li data-oid="y.7--vx">• 图像语义分割技术</li>
                                        <li data-oid="zg802rf">• 视觉SLAM与三维重建</li>
                                    </ul>
                                </div>

                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                    data-oid="q1k2_4n"
                                >
                                    <div
                                        className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4"
                                        data-oid="i9v1:ke"
                                    >
                                        <span className="text-2xl" data-oid="tt-a5__">
                                            🔗
                                        </span>
                                    </div>
                                    <h3
                                        className="text-xl font-bold text-slate-800 mb-4"
                                        data-oid=".pwawg3"
                                    >
                                        多模态融合
                                    </h3>
                                    <p className="text-slate-600 mb-4" data-oid="zm075bv">
                                        研究视觉、文本、音频等多种模态信息的有效融合方法，构建统一的多模态理解框架。
                                    </p>
                                    <ul
                                        className="text-sm text-slate-500 space-y-1"
                                        data-oid="rc05jn:"
                                    >
                                        <li data-oid="dsc:kp6">• 视觉-语言联合建模</li>
                                        <li data-oid="dgelhpy">• 跨模态注意力机制</li>
                                        <li data-oid="0_7wrxx">• 多模态特征对齐技术</li>
                                        <li data-oid="59g4kfz">• 统一多模态表示学习</li>
                                    </ul>
                                </div>

                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                    data-oid="84ssk:a"
                                >
                                    <div
                                        className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4"
                                        data-oid="mi1i:8d"
                                    >
                                        <span className="text-2xl" data-oid="ckshx0f">
                                            🎓
                                        </span>
                                    </div>
                                    <h3
                                        className="text-xl font-bold text-slate-800 mb-4"
                                        data-oid="b6h.d.a"
                                    >
                                        知识蒸馏
                                    </h3>
                                    <p className="text-slate-600 mb-4" data-oid="hqgc10a">
                                        研究大型模型向小型模型的知识转移技术，实现模型压缩与性能保持的平衡。
                                    </p>
                                    <ul
                                        className="text-sm text-slate-500 space-y-1"
                                        data-oid="jo0:l1l"
                                    >
                                        <li data-oid="dadfrc0">• 教师-学生网络架构设计</li>
                                        <li data-oid="_q8jnpm">• 特征级知识蒸馏方法</li>
                                        <li data-oid="gkz7o13">• 在线知识蒸馏技术</li>
                                        <li data-oid="zxzzjwu">• 跨域知识迁移学习</li>
                                    </ul>
                                </div>
                            </div>

                            {/* Research Highlights Section */}
                            <div className="mt-12" data-oid="h:cwftb">
                                <h2
                                    className="text-2xl font-bold text-slate-800 mb-6"
                                    data-oid="zptqnqu"
                                >
                                    研究亮点
                                </h2>
                                <div
                                    className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8"
                                    data-oid="84kumpt"
                                >
                                    <div className="grid md:grid-cols-4 gap-6" data-oid="8ryqwqk">
                                        <div className="text-center" data-oid="1vnb8c_">
                                            <div
                                                className="text-3xl font-bold text-blue-600 mb-2"
                                                data-oid="x-aqd1z"
                                            >
                                                30+
                                            </div>
                                            <div className="text-slate-600" data-oid="vc5yood">
                                                SCI论文发表
                                            </div>
                                        </div>
                                        <div className="text-center" data-oid="n_o_t1i">
                                            <div
                                                className="text-3xl font-bold text-green-600 mb-2"
                                                data-oid="-d6alzl"
                                            >
                                                10+
                                            </div>
                                            <div className="text-slate-600" data-oid="eh30r_1">
                                                Q1区高质量论文
                                            </div>
                                        </div>
                                        <div className="text-center" data-oid="qtb9q4g">
                                            <div
                                                className="text-3xl font-bold text-purple-600 mb-2"
                                                data-oid="ym_61lw"
                                            >
                                                5+
                                            </div>
                                            <div className="text-slate-600" data-oid="l1ynkgb">
                                                国家级项目参与
                                            </div>
                                        </div>
                                        <div className="text-center" data-oid="va:m6j9">
                                            <div
                                                className="text-3xl font-bold text-orange-600 mb-2"
                                                data-oid="l66dyod"
                                            >
                                                8+
                                            </div>
                                            <div className="text-slate-600" data-oid="::jz_9h">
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
                        <div className="space-y-8" data-oid="q4igae2">
                            <h1
                                className="text-4xl font-bold text-slate-800 mb-8"
                                data-oid="9n34lbp"
                            >
                                学术成果
                            </h1>
                            <div className="space-y-6" data-oid="_n-6y_p">
                                {publications.map((pub, index) => (
                                    <div
                                        key={index}
                                        className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                        data-oid="1wczv:n"
                                    >
                                        <div
                                            className="flex items-start justify-between mb-4"
                                            data-oid="0n:zykf"
                                        >
                                            <div
                                                className="flex items-center space-x-2"
                                                data-oid="vezw82c"
                                            >
                                                <span
                                                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                                                    data-oid="1lg9ksh"
                                                >
                                                    {pub.type}
                                                </span>
                                                {pub.impact && (
                                                    <span
                                                        className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                                                        data-oid="z:rhs53"
                                                    >
                                                        {pub.impact}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-2"
                                            data-oid="f:98y6c"
                                        >
                                            {pub.title}
                                        </h3>
                                        <p className="text-slate-600 mb-2" data-oid="5jh_a.e">
                                            作者：{pub.authors}
                                        </p>
                                        <p className="text-slate-500 text-sm" data-oid="8k_fg08">
                                            {pub.venue}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Updates Section */}
                    {activeSection === 'updates' && (
                        <div className="space-y-8" data-oid="a._c0pe">
                            <div className="flex items-center justify-between" data-oid="91.gve.">
                                <h1
                                    className="text-4xl font-bold text-slate-800"
                                    data-oid="77:-obr"
                                >
                                    学术动态
                                </h1>
                                <div
                                    className="flex items-center space-x-2 text-sm text-slate-500"
                                    data-oid="f8hwv3-"
                                >
                                    <div
                                        className="w-2 h-2 bg-green-400 rounded-full animate-pulse"
                                        data-oid="bwcaoe5"
                                    ></div>
                                    <span data-oid="cn12wa4">实时更新</span>
                                </div>
                            </div>

                            <div className="space-y-6" data-oid="2a_g58b">
                                {academicUpdates.map((update, index) => {})}
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all hover:scale-[1.02]"
                                    data-oid="a6nm7tr"
                                >
                                    <div
                                        className="flex items-start justify-between mb-4"
                                        data-oid="goipuii"
                                    >
                                        <div
                                            className="flex items-center space-x-3"
                                            data-oid="6gjszyx"
                                        >
                                            <div
                                                className={`w-3 h-3 rounded-full ${update.status === '已发表' ? 'bg-green-400' : update.status === '即将进行' ? 'bg-yellow-400' : 'bg-blue-400'}`}
                                                data-oid="hetw6nk"
                                            ></div>
                                            <span
                                                className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium"
                                                data-oid="mqilpzn"
                                            >
                                                {update.type}
                                            </span>
                                        </div>
                                        <span className="text-sm text-slate-500" data-oid=":pailb0">
                                            {update.date}
                                        </span>
                                    </div>
                                    <h3
                                        className="text-xl font-bold text-slate-800 mb-2"
                                        data-oid="3xizul0"
                                    >
                                        {update.title}
                                    </h3>
                                    <p className="text-slate-600 mb-2" data-oid="s:1aa31">
                                        {update.venue}
                                    </p>
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="928rzep"
                                    >
                                        <span
                                            className={`px-3 py-1 rounded-full text-sm font-medium ${update.status === '已发表' ? 'bg-green-100 text-green-700' : update.status === '即将进行' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'}`}
                                            data-oid="l:1e17m"
                                        >
                                            {update.status}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t mt-20" data-oid="vk.tk6o">
                <div className="max-w-6xl mx-auto px-6 py-8" data-oid="uv7892d">
                    <div className="text-center text-slate-500" data-oid=".vmsz..">
                        <p data-oid="qvcfe.u">
                            © 2025 丁斋生博士个人学术网站 | 最后更新：2024年1月15日
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
