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
            {' '}
            <style jsx data-oid="l15on:7">{`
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
            `}</style>{' '}
            <div
                className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50"
                data-oid="63cno:c"
            >
                {' '}
                {/* Header */}{' '}
                <header className="bg-white shadow-sm border-b" data-oid="2le:m2r">
                    {' '}
                    <div className="max-w-6xl mx-auto px-6 py-4" data-oid="7am8z90">
                        {' '}
                        <nav className="flex justify-between items-center" data-oid="y1.c.rr">
                            {' '}
                            <div className="text-2xl font-bold text-slate-800" data-oid="79g.8kr">
                                {' '}
                                丁斋生 博士{' '}
                            </div>{' '}
                            <div className="hidden md:flex space-x-8" data-oid="a700d4c">
                                {' '}
                                {['about', 'research', 'publications', 'updates'].map((section) => (
                                    <button
                                        key={section}
                                        onClick={() => setActiveSection(section)}
                                        className={`px-4 py-2 rounded-lg transition-all duration-300 ${activeSection === section ? 'bg-blue-600 text-white font-medium shadow-lg' : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'}`}
                                        data-oid="sbcrszc"
                                    >
                                        {' '}
                                        {section === 'about' && '关于我'}{' '}
                                        {section === 'research' && '研究方向'}{' '}
                                        {section === 'publications' && '学术成果'}{' '}
                                        {section === 'updates' && '学术动态'}{' '}
                                    </button>
                                ))}{' '}
                            </div>{' '}
                        </nav>{' '}
                    </div>{' '}
                </header>{' '}
                <main className="max-w-6xl mx-auto px-6 py-12" data-oid="..wv71t">
                    {' '}
                    <div
                        className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                        data-oid="gfb89w6"
                    >
                        {' '}
                        {/* About Section */}{' '}
                        {activeSection === 'about' && (
                            <div className="grid md:grid-cols-3 gap-12" data-oid="ix04mbx">
                                {' '}
                                <div className="md:col-span-1" data-oid="5yxm5ja">
                                    {' '}
                                    <div
                                        className="bg-white rounded-2xl shadow-lg p-8 text-center"
                                        data-oid=":.cmlxp"
                                    >
                                        {' '}
                                        <div
                                            className="w-32 h-32 rounded-full mx-auto mb-6 overflow-hidden border-4 border-white shadow-lg"
                                            data-oid="47d2esd"
                                        >
                                            {' '}
                                            <img
                                                src="/profile-photo.jpg"
                                                alt="丁斋生博士"
                                                className="object-cover w-[131px] h-[143px]"
                                                data-oid="qxbzbum"
                                            />{' '}
                                        </div>{' '}
                                        <h1
                                            className="text-2xl font-bold text-slate-800 mb-2"
                                            data-oid="5exsphe"
                                        >
                                            {' '}
                                            丁斋生{' '}
                                        </h1>{' '}
                                        <p className="text-slate-600 mb-4" data-oid="vyhc5ad">
                                            {' '}
                                            人工智能{' '}
                                        </p>{' '}
                                        <div
                                            className="space-y-2 text-sm text-slate-500"
                                            data-oid="wp16geg"
                                        >
                                            {' '}
                                            <p data-oid="5h9jqqd">📧 dzs@jsnu.edu.cn</p>{' '}
                                            <p data-oid="80oindj">
                                                {' '}
                                                🏢 江苏师范大学电气工程及自动化学院{' '}
                                            </p>{' '}
                                            <p data-oid="b33w.7s">📍 徐州市铜山区</p>{' '}
                                        </div>{' '}
                                    </div>{' '}
                                </div>{' '}
                                <div className="md:col-span-2 space-y-8" data-oid="f16uso4">
                                    {' '}
                                    <div
                                        className="bg-white rounded-2xl shadow-lg p-8"
                                        data-oid="-zx7t5g"
                                    >
                                        {' '}
                                        <h2
                                            className="text-2xl font-bold text-slate-800 mb-6"
                                            data-oid="ozer1:i"
                                        >
                                            {' '}
                                            个人简介{' '}
                                        </h2>{' '}
                                        <div
                                            className="prose prose-slate max-w-none"
                                            data-oid="7ollsj9"
                                        >
                                            {' '}
                                            <p
                                                className="text-slate-600 leading-relaxed mb-4"
                                                data-oid="0a5gp5q"
                                            >
                                                {' '}
                                                江苏师范大学电气学院讲师，主要从事计算机视觉、多模态融合、医学图像处理、目标跟踪等方向的研究工作。
                                                在过去的几年中，我专注于深度学习算法的理论研究与实际应用，特别是在多模态图像融合和医学图像处理领域取得了重要进展。目前已发表SCI论文30余篇，其中Q1区论文10余篇。{' '}
                                            </p>{' '}
                                            <p
                                                className="text-slate-600 leading-relaxed"
                                                data-oid="boijzn5"
                                            ></p>{' '}
                                        </div>{' '}
                                    </div>{' '}
                                    <div
                                        className="bg-white rounded-2xl shadow-lg p-8"
                                        data-oid="0i7u243"
                                    >
                                        {' '}
                                        <h2
                                            className="text-2xl font-bold text-slate-800 mb-6"
                                            data-oid="zekd9k-"
                                        >
                                            {' '}
                                            教育背景{' '}
                                        </h2>{' '}
                                        <div className="space-y-4" data-oid="jeb3nsx">
                                            {' '}
                                            <div
                                                className="border-l-4 border-blue-400 pl-6"
                                                data-oid="c3g_9sc"
                                            >
                                                {' '}
                                                <h3
                                                    className="font-semibold text-slate-800"
                                                    data-oid="6uqnn46"
                                                >
                                                    {' '}
                                                    博士学位 - 信息与通信工程{' '}
                                                </h3>{' '}
                                                <p className="text-slate-600" data-oid="7oq1tfu">
                                                    {' '}
                                                    云南大学 | 2017-2023{' '}
                                                </p>{' '}
                                            </div>{' '}
                                            <div
                                                className="border-l-4 border-green-400 pl-6"
                                                data-oid="4.7pb0:"
                                            >
                                                {' '}
                                                <h3
                                                    className="font-semibold text-slate-800"
                                                    data-oid="f_cfuk7"
                                                >
                                                    {' '}
                                                    学士学位 - 测控技术与仪器{' '}
                                                </h3>{' '}
                                                <p className="text-slate-600" data-oid="jww10ul">
                                                    {' '}
                                                    华东理工大学 | 2013-2017{' '}
                                                </p>{' '}
                                            </div>{' '}
                                        </div>{' '}
                                    </div>{' '}
                                    <div
                                        className="bg-white rounded-2xl shadow-lg p-8"
                                        data-oid=":.c80qj"
                                    >
                                        {' '}
                                        <h2
                                            className="text-2xl font-bold text-slate-800 mb-6"
                                            data-oid=":8n-b3g"
                                        >
                                            {' '}
                                            工作经历{' '}
                                        </h2>{' '}
                                        <div className="space-y-4" data-oid="p_ro2-n">
                                            {' '}
                                            <div
                                                className="border-l-4 border-purple-400 pl-6"
                                                data-oid="4ws86:2"
                                            >
                                                {' '}
                                                <h3
                                                    className="font-semibold text-slate-800"
                                                    data-oid="d3yiq.c"
                                                >
                                                    {' '}
                                                    讲师 - 电气工程及自动化学院{' '}
                                                </h3>{' '}
                                                <p className="text-slate-600" data-oid="x83ms2u">
                                                    {' '}
                                                    江苏师范大学 | 2023年至今{' '}
                                                </p>{' '}
                                                <p
                                                    className="text-slate-500 text-sm mt-2"
                                                    data-oid="j.cwb2p"
                                                >
                                                    {' '}
                                                    主要从事计算机视觉、多模态融合、医学图像处理等方向的教学与科研工作{' '}
                                                </p>{' '}
                                            </div>{' '}
                                        </div>{' '}
                                    </div>{' '}
                                </div>{' '}
                            </div>
                        )}{' '}
                        {/* Research Section */}{' '}
                        {activeSection === 'research' && (
                            <div className="space-y-8" data-oid="i82r9wc">
                                {' '}
                                <h1
                                    className="text-4xl font-bold text-slate-800 mb-8"
                                    data-oid="z6h82ui"
                                >
                                    {' '}
                                    研究方向{' '}
                                </h1>{' '}
                                <div className="grid md:grid-cols-2 gap-8" data-oid="_2pllr0">
                                    {' '}
                                    <div
                                        className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                        data-oid="no7k9h5"
                                    >
                                        {' '}
                                        <div
                                            className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="xluwkow"
                                        >
                                            {' '}
                                            <span className="text-2xl" data-oid="wbhqib:">
                                                {' '}
                                                🦾{' '}
                                            </span>{' '}
                                        </div>{' '}
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid="z4pq4.4"
                                        >
                                            {' '}
                                            具身智能{' '}
                                        </h3>{' '}
                                        <p className="text-slate-600 mb-4" data-oid="jo1_h3y">
                                            {' '}
                                            研究智能体在物理环境中的感知、决策和行动能力，实现机器人与环境的智能交互。{' '}
                                        </p>{' '}
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="5tv2wwi"
                                        >
                                            {' '}
                                            <li data-oid="2gdxeco">• 机器人运动规划与控制</li>{' '}
                                            <li data-oid="_:8zp70">• 环境感知与建模</li>{' '}
                                            <li data-oid="bshzzus">• 人机协作与交互</li>{' '}
                                            <li data-oid="ytl3is0">
                                                • 强化学习在机器人中的应用
                                            </li>{' '}
                                        </ul>{' '}
                                    </div>{' '}
                                    <div
                                        className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                        data-oid="k9l4a::"
                                    >
                                        {' '}
                                        <div
                                            className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="xu15tqd"
                                        >
                                            {' '}
                                            <span className="text-2xl" data-oid="vmdm.i4">
                                                {' '}
                                                👁️{' '}
                                            </span>{' '}
                                        </div>{' '}
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid="lnh8:.1"
                                        >
                                            {' '}
                                            计算机视觉{' '}
                                        </h3>{' '}
                                        <p className="text-slate-600 mb-4" data-oid="ma04x5k">
                                            {' '}
                                            图像识别、目标检测、语义分割等视觉理解任务的算法研究与应用开发。{' '}
                                        </p>{' '}
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="v_bghuc"
                                        >
                                            {' '}
                                            <li data-oid="ho_t88u">• 深度卷积神经网络设计</li>{' '}
                                            <li data-oid=".t6ty8x">• 目标检测与跟踪算法</li>{' '}
                                            <li data-oid="n_f8qrc">• 图像语义分割技术</li>{' '}
                                            <li data-oid="jlkmb8k">• 视觉SLAM与三维重建</li>{' '}
                                        </ul>{' '}
                                    </div>{' '}
                                    <div
                                        className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                        data-oid="n3hbbyj"
                                    >
                                        {' '}
                                        <div
                                            className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="xqu:i5p"
                                        >
                                            {' '}
                                            <span className="text-2xl" data-oid="t.udmw0">
                                                {' '}
                                                🔗{' '}
                                            </span>{' '}
                                        </div>{' '}
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid="_4oijq8"
                                        >
                                            {' '}
                                            多模态融合{' '}
                                        </h3>{' '}
                                        <p className="text-slate-600 mb-4" data-oid="furiu6q">
                                            {' '}
                                            研究视觉、文本、音频等多种模态信息的有效融合方法，构建统一的多模态理解框架。{' '}
                                        </p>{' '}
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="ab0u5hn"
                                        >
                                            {' '}
                                            <li data-oid="az-dq-e">• 视觉-语言联合建模</li>{' '}
                                            <li data-oid="r2mxp0u">• 跨模态注意力机制</li>{' '}
                                            <li data-oid="suc7kmy">• 多模态特征对齐技术</li>{' '}
                                            <li data-oid="8gxf:5-">• 统一多模态表示学习</li>{' '}
                                        </ul>{' '}
                                    </div>{' '}
                                    <div
                                        className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                        data-oid=".v5be.6"
                                    >
                                        {' '}
                                        <div
                                            className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4"
                                            data-oid="fu.8z4z"
                                        >
                                            {' '}
                                            <span className="text-2xl" data-oid="myjky.1">
                                                {' '}
                                                🎓{' '}
                                            </span>{' '}
                                        </div>{' '}
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-4"
                                            data-oid=".65.i_p"
                                        >
                                            {' '}
                                            知识蒸馏{' '}
                                        </h3>{' '}
                                        <p className="text-slate-600 mb-4" data-oid="_5f:my5">
                                            {' '}
                                            研究大型模型向小型模型的知识转移技术，实现模型压缩与性能保持的平衡。{' '}
                                        </p>{' '}
                                        <ul
                                            className="text-sm text-slate-500 space-y-1"
                                            data-oid="uyruoq2"
                                        >
                                            {' '}
                                            <li data-oid="-9ntpa5">• 教师-学生网络架构设计</li>{' '}
                                            <li data-oid=":2g9txp">• 特征级知识蒸馏方法</li>{' '}
                                            <li data-oid="ox325m4">• 在线知识蒸馏技术</li>{' '}
                                            <li data-oid="b8gbixp">• 跨域知识迁移学习</li>{' '}
                                        </ul>{' '}
                                    </div>{' '}
                                </div>{' '}
                                {/* Research Highlights Section */}{' '}
                                <div className="mt-12" data-oid="af0gkvs">
                                    {' '}
                                    <h2
                                        className="text-2xl font-bold text-slate-800 mb-6"
                                        data-oid="gcve.b_"
                                    >
                                        {' '}
                                        研究亮点{' '}
                                    </h2>{' '}
                                    <div
                                        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8"
                                        data-oid="sj68x45"
                                    >
                                        {' '}
                                        <div
                                            className="grid md:grid-cols-4 gap-6"
                                            data-oid="6007jne"
                                        >
                                            {' '}
                                            <div className="text-center" data-oid="e7t8vgi">
                                                {' '}
                                                <div
                                                    className="text-3xl font-bold text-blue-600 mb-2"
                                                    data-oid="jnezkl1"
                                                >
                                                    {' '}
                                                    30+{' '}
                                                </div>{' '}
                                                <div className="text-slate-600" data-oid="z5q3brb">
                                                    {' '}
                                                    SCI论文发表{' '}
                                                </div>{' '}
                                            </div>{' '}
                                            <div className="text-center" data-oid="-qc1.s0">
                                                {' '}
                                                <div
                                                    className="text-3xl font-bold text-green-600 mb-2"
                                                    data-oid="yovjvv8"
                                                >
                                                    {' '}
                                                    10+{' '}
                                                </div>{' '}
                                                <div className="text-slate-600" data-oid="dff2.oy">
                                                    {' '}
                                                    Q1区高质量论文{' '}
                                                </div>{' '}
                                            </div>{' '}
                                            <div className="text-center" data-oid="lhv649p">
                                                {' '}
                                                <div
                                                    className="text-3xl font-bold text-purple-600 mb-2"
                                                    data-oid="k5a1w-8"
                                                >
                                                    {' '}
                                                    3+{' '}
                                                </div>{' '}
                                                <div className="text-slate-600" data-oid="cgt2t47">
                                                    {' '}
                                                    国家级项目参与{' '}
                                                </div>{' '}
                                            </div>{' '}
                                            <div className="text-center" data-oid="9wo0942">
                                                {' '}
                                                <div
                                                    className="text-3xl font-bold text-orange-600 mb-2"
                                                    data-oid="pysal-p"
                                                >
                                                    {' '}
                                                    8+{' '}
                                                </div>{' '}
                                                <div className="text-slate-600" data-oid="rlpvwn3">
                                                    {' '}
                                                    顶级期刊论文{' '}
                                                </div>{' '}
                                            </div>{' '}
                                        </div>{' '}
                                    </div>{' '}
                                </div>{' '}
                            </div>
                        )}{' '}
                        {/* Publications Section */}{' '}
                        {activeSection === 'publications' && (
                            <div className="space-y-8" data-oid="81y5bzr">
                                {' '}
                                <h1
                                    className="text-4xl font-bold text-slate-800 mb-8"
                                    data-oid="msxb2p0"
                                >
                                    {' '}
                                    学术成果{' '}
                                </h1>{' '}
                                <div className="space-y-6" data-oid="t.5p38v">
                                    {' '}
                                    {publications.map((pub, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                            data-oid="blcgn05"
                                        >
                                            {' '}
                                            <div
                                                className="flex items-start justify-between mb-4"
                                                data-oid="wvk6sxl"
                                            >
                                                {' '}
                                                <div
                                                    className="flex items-center space-x-2"
                                                    data-oid="tzyyltl"
                                                >
                                                    {' '}
                                                    <span
                                                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                                                        data-oid="2g6dhrq"
                                                    >
                                                        {' '}
                                                        {pub.type}{' '}
                                                    </span>{' '}
                                                    {pub.impact && (
                                                        <span
                                                            className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                                                            data-oid="x6pos6o"
                                                        >
                                                            {' '}
                                                            {pub.impact}{' '}
                                                        </span>
                                                    )}{' '}
                                                </div>{' '}
                                            </div>{' '}
                                            <h3
                                                className="text-xl font-bold text-slate-800 mb-2"
                                                data-oid="pmecjzi"
                                            >
                                                {' '}
                                                {pub.title}{' '}
                                            </h3>{' '}
                                            <p className="text-slate-600 mb-2" data-oid="5_599_7">
                                                {' '}
                                                作者：{pub.authors}{' '}
                                            </p>{' '}
                                            <p
                                                className="text-slate-500 text-sm"
                                                data-oid="0-tjek2"
                                            >
                                                {' '}
                                                {pub.venue}{' '}
                                            </p>{' '}
                                        </div>
                                    ))}{' '}
                                </div>{' '}
                            </div>
                        )}{' '}
                        {/* Updates Section */}{' '}
                        {activeSection === 'updates' && (
                            <div className="space-y-8" data-oid="4u25of8">
                                {' '}
                                <div
                                    className="flex items-center justify-between"
                                    data-oid="qnz2wcj"
                                >
                                    {' '}
                                    <h1
                                        className="text-4xl font-bold text-slate-800"
                                        data-oid="j29gd0_"
                                    >
                                        {' '}
                                        学术动态{' '}
                                    </h1>{' '}
                                    <div
                                        className="flex items-center space-x-2 text-sm text-slate-500"
                                        data-oid="4zl8gz1"
                                    >
                                        {' '}
                                        <div
                                            className="w-2 h-2 bg-green-400 rounded-full animate-pulse"
                                            data-oid="6qrqnxa"
                                        ></div>{' '}
                                        <span data-oid="3zk29qp">实时更新</span>{' '}
                                    </div>{' '}
                                </div>{' '}
                                <div className="space-y-6" data-oid="czcfvjx">
                                    {' '}
                                    {academicUpdates.length > 0 ? (
                                        academicUpdates.map((update, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all hover:scale-[1.02]"
                                                data-oid="4-0k43x"
                                            >
                                                {' '}
                                                <div
                                                    className="flex items-start justify-between mb-4"
                                                    data-oid="1crdgqg"
                                                >
                                                    {' '}
                                                    <div
                                                        className="flex items-center space-x-3"
                                                        data-oid="bswuhtm"
                                                    >
                                                        {' '}
                                                        <div
                                                            className={`w-3 h-3 rounded-full ${update.status === '已发表' ? 'bg-green-400' : update.status === '即将进行' ? 'bg-yellow-400' : 'bg-blue-400'}`}
                                                            data-oid="ao6mu2l"
                                                        ></div>{' '}
                                                        <span
                                                            className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium"
                                                            data-oid="xmjffqd"
                                                        >
                                                            {' '}
                                                            {update.type}{' '}
                                                        </span>{' '}
                                                    </div>{' '}
                                                    <span
                                                        className="text-sm text-slate-500"
                                                        data-oid=".uvo_-l"
                                                    >
                                                        {' '}
                                                        {update.date}{' '}
                                                    </span>{' '}
                                                </div>{' '}
                                                <h3
                                                    className="text-xl font-bold text-slate-800 mb-2"
                                                    data-oid="437d0-9"
                                                >
                                                    {' '}
                                                    {update.title}{' '}
                                                </h3>{' '}
                                                <p
                                                    className="text-slate-600 mb-2"
                                                    data-oid="btlrm9:"
                                                >
                                                    {' '}
                                                    {update.venue}{' '}
                                                </p>{' '}
                                                <div
                                                    className="flex items-center justify-between"
                                                    data-oid="n.o098d"
                                                >
                                                    {' '}
                                                    <span
                                                        className={`px-3 py-1 rounded-full text-sm font-medium ${update.status === '已发表' ? 'bg-green-100 text-green-700' : update.status === '即将进行' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'}`}
                                                        data-oid="0x031il"
                                                    >
                                                        {' '}
                                                        {update.status}{' '}
                                                    </span>{' '}
                                                </div>{' '}
                                            </div>
                                        ))
                                    ) : (
                                        <div
                                            className="bg-white rounded-2xl shadow-lg p-16 text-center"
                                            data-oid="r5oaa9o"
                                        >
                                            {' '}
                                            {/* 沙漏图标容器 */}{' '}
                                            <div
                                                className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full mx-auto mb-8 flex items-center justify-center"
                                                data-oid="k7435hb"
                                            >
                                                {' '}
                                                <div className="relative" data-oid="515w0z9">
                                                    {' '}
                                                    <span
                                                        className="text-3xl animate-pulse"
                                                        data-oid=".x0b-w4"
                                                    >
                                                        {' '}
                                                        ⏳{' '}
                                                    </span>{' '}
                                                    <div
                                                        className="absolute inset-0 animate-spin-slow opacity-30"
                                                        data-oid="25bsrfx"
                                                    >
                                                        {' '}
                                                        <span
                                                            className="text-3xl"
                                                            data-oid="4d9ob:h"
                                                        >
                                                            {' '}
                                                            ⌛{' '}
                                                        </span>{' '}
                                                    </div>{' '}
                                                </div>{' '}
                                            </div>{' '}
                                            {/* 主标题 */}{' '}
                                            <h3
                                                className="text-2xl font-bold text-slate-800 mb-4"
                                                data-oid="bhu:6xe"
                                            >
                                                {' '}
                                                内容正在更新中{' '}
                                            </h3>{' '}
                                            {/* 副标题 */}{' '}
                                            <p
                                                className="text-lg text-slate-600 mb-6"
                                                data-oid="pbyjju8"
                                            >
                                                {' '}
                                                学术动态内容正在整理中{' '}
                                            </p>{' '}
                                            {/* 详细说明 */}{' '}
                                            <div className="max-w-md mx-auto" data-oid="n:6e6ig">
                                                {' '}
                                                <p
                                                    className="text-slate-500 leading-relaxed mb-4"
                                                    data-oid="vl-uq7c"
                                                >
                                                    {' '}
                                                    我们正在收集和整理最新的学术动态信息，包括论文发表、会议报告、项目进展等内容。{' '}
                                                </p>{' '}
                                                <p
                                                    className="text-slate-500 leading-relaxed"
                                                    data-oid=":jbna4."
                                                >
                                                    {' '}
                                                    敬请期待精彩内容的更新！{' '}
                                                </p>{' '}
                                            </div>{' '}
                                            {/* 装饰性元素 */}{' '}
                                            <div
                                                className="flex justify-center items-center space-x-2 mt-8"
                                                data-oid="qw.obkj"
                                            >
                                                {' '}
                                                <div
                                                    className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                                                    data-oid="you81zz"
                                                ></div>{' '}
                                                <div
                                                    className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                                                    style={{ animationDelay: '0.1s' }}
                                                    data-oid="39g5m7n"
                                                ></div>{' '}
                                                <div
                                                    className="w-2 h-2 bg-green-400 rounded-full animate-bounce"
                                                    style={{ animationDelay: '0.2s' }}
                                                    data-oid="c7rxaep"
                                                ></div>{' '}
                                            </div>{' '}
                                        </div>
                                    )}{' '}
                                </div>{' '}
                            </div>
                        )}{' '}
                    </div>{' '}
                </main>{' '}
                {/* Footer */}{' '}
                <footer className="bg-white border-t mt-20" data-oid="_ztzabf">
                    {' '}
                    <div className="max-w-6xl mx-auto px-6 py-8" data-oid=".54hsvw">
                        {' '}
                        <div className="text-center text-slate-500" data-oid="h59nxvd">
                            {' '}
                            <p data-oid="gn19ya0">
                                {' '}
                                © 2025 丁斋生博士个人学术网站 | 最后更新：2025年7月15日{' '}
                            </p>{' '}
                        </div>{' '}
                    </div>{' '}
                </footer>{' '}
            </div>{' '}
        </>
    );
}
