'use client';

import { useState, useEffect } from 'react';

type Language = 'zh' | 'en';

const siteCopy = {
    zh: {
        languageLabel: 'EN',
        languageAria: 'Switch to English',
        siteTitle: '丁斋生 博士',
        name: '丁斋生',
        role: '人工智能研究者',
        organization: '江苏师范大学电气工程及自动化学院',
        location: '徐州市铜山区',
        navigation: [
            { id: 'about', label: '关于我' },
            { id: 'research', label: '研究方向' },
            { id: 'publications', label: '学术成果' },
            { id: 'updates', label: '学术动态' },
        ],
        aboutTitle: '个人简介',
        aboutText:
            '江苏师范大学电气学院讲师，主要从事计算机视觉、多模态融合、医学图像处理、目标跟踪等方向的研究工作。在过去的几年中，我专注于深度学习算法的理论研究与实际应用，特别是在多模态图像融合和医学图像处理领域取得了重要进展。目前已发表SCI期刊论文20+篇，其中Q1区论文5+篇，Q2区论文11篇，涵盖Expert Systems with Applications、Knowledge-Based Systems、Computers in Biology and Medicine、IEEE Journal of Biomedical and Health Informatics等知名期刊。',
        educationTitle: '教育背景',
        phd: '博士学位 - 信息与通信工程',
        phdSchool: '云南大学 | 2017-2023',
        bachelor: '学士学位 - 测控技术与仪器',
        bachelorSchool: '华东理工大学 | 2013-2017',
        workTitle: '工作经历',
        workRole: '讲师 - 电气工程及自动化学院',
        workOrg: '江苏师范大学 | 2023年至今',
        workDesc: '主要从事计算机视觉、多模态融合、医学图像处理等方向的教学与科研工作',
        researchTitle: '研究方向',
        researchCards: [
            {
                icon: '🦾',
                bg: 'bg-blue-100',
                title: '具身智能',
                desc: '研究智能体在物理环境中的感知、决策和行动能力，实现机器人与环境的智能交互。',
                items: [
                    '机器人运动规划与控制',
                    '环境感知与建模',
                    '人机协作与交互',
                    '强化学习在机器人中的应用',
                ],
            },
            {
                icon: '👁️',
                bg: 'bg-purple-100',
                title: '计算机视觉',
                desc: '图像识别、目标检测、语义分割等视觉理解任务的算法研究与应用开发。',
                items: [
                    '深度卷积神经网络设计',
                    '目标检测与跟踪算法',
                    '图像语义分割技术',
                    '视觉SLAM与三维重建',
                ],
            },
            {
                icon: '🔗',
                bg: 'bg-green-100',
                title: '多模态融合',
                desc: '研究视觉、文本、音频等多种模态信息的有效融合方法，构建统一的多模态理解框架。',
                items: [
                    '视觉-语言联合建模',
                    '跨模态注意力机制',
                    '多模态特征对齐技术',
                    '统一多模态表示学习',
                ],
            },
            {
                icon: '🎓',
                bg: 'bg-orange-100',
                title: '知识蒸馏',
                desc: '研究大型模型向小型模型的知识转移技术，实现模型压缩与性能保持的平衡。',
                items: [
                    '教师-学生网络架构设计',
                    '特征级知识蒸馏方法',
                    '在线知识蒸馏技术',
                    '跨域知识迁移学习',
                ],
            },
        ],
        highlightsTitle: '研究亮点',
        highlights: ['SCI期刊论文', 'Q1区高质量论文', 'Q2区论文', '国家级项目参与'],
        publicationsTitle: '学术成果',
        newPublication: '最新发表',
        authorLabel: '作者',
        publicationTypes: {
            journal: '期刊论文',
            conference: '会议论文',
        },
        updatesTitle: '学术动态',
        realtime: '实时更新',
        latestUpdate: {
            type: '会议参与',
            title: '参加江苏省信息技术应用学会第九次会员代表大会暨第五届江苏省信息技术应用大会',
            venue: '江苏省信息技术应用学会 | 南京',
            status: '已参加',
            description:
                '参加江苏省信息技术应用学会第九次会员代表大会暨第五届江苏省信息技术应用大会，与省内信息技术、人工智能及相关领域的专家学者交流。会议围绕信息技术应用与人工智能前沿展开专题报告和学术研讨，进一步了解了脑机制启发计算、自主导航等方向的最新进展。会议期间参访南京明故宫遗址午门，在学术交流之余感受南京深厚的历史文化底蕴。',
            tags: ['信息技术应用', '人工智能', '学术交流'],
            photosTitle: '会议与参访记录',
            photos: [
                { alt: '江苏省信息技术应用学会第九次会员代表大会会场', label: '会员代表大会' },
                { alt: '第五届江苏省信息技术应用大会交流合影', label: '交流合影' },
                { alt: '第五届江苏省信息技术应用大会专题报告现场', label: '专题报告' },
                { alt: '南京明故宫遗址午门', label: '明故宫午门' },
            ],
        },
        updates: {
            type: '会议参与',
            title: '参加具身智能前沿进展及产业应用会议（第二期）',
            venue: '江苏省信息技术应用学会 | 南京',
            status: '已参加',
            description:
                '参加由江苏省信息技术应用学会主办的具身智能前沿进展及产业应用会议，与业界专家学者交流最新研究成果和技术发展趋势。',
            tags: ['具身智能', '产业应用', '学术交流'],
            photosTitle: '会议现场',
            photoAlt: '会议现场照片',
            photoLabels: ['会议现场', '学术交流'],
        },
        emptyUpdatesTitle: '内容正在更新中',
        emptyUpdatesSubtitle: '学术动态内容正在整理中',
        emptyUpdatesDesc:
            '我们正在收集和整理最新的学术动态信息，包括论文发表、会议报告、项目进展等内容。',
        emptyUpdatesMore: '敬请期待精彩内容的更新！',
        imageAlt: '放大查看',
        close: '关闭',
        footer: '© 2026 丁斋生博士个人学术网站 | 最后更新：2026年11月30日',
    },
    en: {
        languageLabel: '中文',
        languageAria: '切换到中文',
        siteTitle: 'Dr. Zhaisheng Ding',
        name: 'Zhaisheng Ding',
        role: 'Artificial Intelligence Researcher',
        organization: 'School of Electrical Engineering and Automation, Jiangsu Normal University',
        location: 'Tongshan District, Xuzhou',
        navigation: [
            { id: 'about', label: 'About' },
            { id: 'research', label: 'Research' },
            { id: 'publications', label: 'Publications' },
            { id: 'updates', label: 'Updates' },
        ],
        aboutTitle: 'Profile',
        aboutText:
            'I am a lecturer at the School of Electrical Engineering, Jiangsu Normal University. My research focuses on computer vision, multimodal fusion, medical image processing, and object tracking. In recent years, I have worked on both the theory and application of deep learning algorithms, with particular emphasis on multimodal image fusion and medical image analysis. I have published more than 20 SCI journal papers, including 5+ Q1 papers and 11 Q2 papers in journals such as Expert Systems with Applications, Knowledge-Based Systems, Computers in Biology and Medicine, and IEEE Journal of Biomedical and Health Informatics.',
        educationTitle: 'Education',
        phd: 'Ph.D. - Information and Communication Engineering',
        phdSchool: 'Yunnan University | 2017-2023',
        bachelor: 'B.Eng. - Measurement and Control Technology and Instrumentation',
        bachelorSchool: 'East China University of Science and Technology | 2013-2017',
        workTitle: 'Experience',
        workRole: 'Lecturer - School of Electrical Engineering and Automation',
        workOrg: 'Jiangsu Normal University | 2023-Present',
        workDesc:
            'Teaching and research in computer vision, multimodal fusion, medical image processing, and related topics.',
        researchTitle: 'Research Interests',
        researchCards: [
            {
                icon: '🦾',
                bg: 'bg-blue-100',
                title: 'Embodied Intelligence',
                desc: 'Perception, decision-making, and action for intelligent agents in physical environments, enabling interaction between robots and the world.',
                items: [
                    'Robot motion planning and control',
                    'Environment perception and modeling',
                    'Human-robot collaboration and interaction',
                    'Reinforcement learning for robotics',
                ],
            },
            {
                icon: '👁️',
                bg: 'bg-purple-100',
                title: 'Computer Vision',
                desc: 'Algorithms and applications for visual understanding tasks such as image recognition, object detection, and semantic segmentation.',
                items: [
                    'Deep convolutional neural network design',
                    'Object detection and tracking',
                    'Image semantic segmentation',
                    'Visual SLAM and 3D reconstruction',
                ],
            },
            {
                icon: '🔗',
                bg: 'bg-green-100',
                title: 'Multimodal Fusion',
                desc: 'Effective fusion of visual, textual, audio, and other modalities to build unified multimodal understanding frameworks.',
                items: [
                    'Vision-language joint modeling',
                    'Cross-modal attention mechanisms',
                    'Multimodal feature alignment',
                    'Unified multimodal representation learning',
                ],
            },
            {
                icon: '🎓',
                bg: 'bg-orange-100',
                title: 'Knowledge Distillation',
                desc: 'Knowledge transfer from large models to compact models, balancing model compression with performance preservation.',
                items: [
                    'Teacher-student architecture design',
                    'Feature-level knowledge distillation',
                    'Online knowledge distillation',
                    'Cross-domain knowledge transfer',
                ],
            },
        ],
        highlightsTitle: 'Research Highlights',
        highlights: [
            'SCI Journal Papers',
            'Q1 High-Quality Papers',
            'Q2 Papers',
            'National Projects',
        ],
        publicationsTitle: 'Publications',
        newPublication: 'New',
        authorLabel: 'Authors',
        publicationTypes: {
            journal: 'Journal Article',
            conference: 'Conference Paper',
        },
        updatesTitle: 'Academic Updates',
        realtime: 'Live Updates',
        latestUpdate: {
            type: 'Conference',
            title: 'Attended the Ninth Member Congress and the Fifth Jiangsu Information Technology Application Conference',
            venue: 'Jiangsu Information Technology Application Society | Nanjing',
            status: 'Attended',
            description:
                'Attended the Ninth Member Congress of the Jiangsu Information Technology Application Society and the Fifth Jiangsu Information Technology Application Conference, exchanging ideas with experts and scholars in information technology, artificial intelligence, and related fields. The conference featured invited talks and academic discussions on emerging information technology applications and AI, including recent advances in brain-inspired computing and autonomous navigation. During the visit to Nanjing, I also visited the Meridian Gate of the Ming Palace ruins and experienced the city’s rich historical heritage.',
            tags: ['Information Technology', 'Artificial Intelligence', 'Academic Exchange'],
            photosTitle: 'Conference and Nanjing Visit',
            photos: [
                { alt: 'The Ninth Member Congress of the Jiangsu Information Technology Application Society', label: 'Member Congress' },
                { alt: 'Group photo at the Fifth Jiangsu Information Technology Application Conference', label: 'Academic Exchange' },
                { alt: 'Invited talk at the Fifth Jiangsu Information Technology Application Conference', label: 'Invited Talk' },
                { alt: 'Meridian Gate of the Ming Palace ruins in Nanjing', label: 'Ming Palace' },
            ],
        },
        updates: {
            type: 'Conference',
            title: 'Attended the Conference on Advances and Industrial Applications of Embodied Intelligence',
            venue: 'Jiangsu Society of Information Technology Applications | Nanjing',
            status: 'Attended',
            description:
                'Attended a conference hosted by the Jiangsu Society of Information Technology Applications, exchanging recent research results and technology trends with experts from academia and industry.',
            tags: ['Embodied Intelligence', 'Industrial Applications', 'Academic Exchange'],
            photosTitle: 'Conference Photos',
            photoAlt: 'Conference photo',
            photoLabels: ['Conference', 'Academic Exchange'],
        },
        emptyUpdatesTitle: 'Updates Coming Soon',
        emptyUpdatesSubtitle: 'Academic updates are being organized',
        emptyUpdatesDesc:
            'Recent academic news, including paper publications, conference talks, and project progress, is being collected and organized.',
        emptyUpdatesMore: 'Please stay tuned.',
        imageAlt: 'Expanded view',
        close: 'Close',
        footer: '© 2026 Dr. Zhaisheng Ding Academic Website | Last updated: November 30, 2026',
    },
} as const;

export default function Page() {
    const [activeSection, setActiveSection] = useState('about');
    const [language, setLanguage] = useState<Language>('zh');
    const [isVisible, setIsVisible] = useState(false);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
    const withBasePath = (assetPath: string) => `${basePath}${assetPath}`;
    const content = siteCopy[language];
    const navigationItems = content.navigation;

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const academicUpdates = [
        {
            date: '2026-11-28',
            type: content.latestUpdate.type,
            title: content.latestUpdate.title,
            venue: content.latestUpdate.venue,
            status: content.latestUpdate.status,
            tags: content.latestUpdate.tags,
            photosTitle: content.latestUpdate.photosTitle,
            images: [
                '/20261128-jsita-members-congress.jpg',
                '/20261128-jsita-group-photo.jpg',
                '/20261128-jsita-keynote.jpg',
                '/20261128-ming-palace-wumen.jpg',
            ].map((src, index) => ({
                src: withBasePath(src),
                alt: content.latestUpdate.photos[index].alt,
                label: content.latestUpdate.photos[index].label,
            })),
            description: content.latestUpdate.description,
        },
        {
            date: '2025-11-15',
            type: content.updates.type,
            title: content.updates.title,
            venue: content.updates.venue,
            status: content.updates.status,
            tags: content.updates.tags,
            photosTitle: content.updates.photosTitle,
            images: ['/icig-conference.jpg', '/20251115_1.jpg'].map((src, index) => ({
                src: withBasePath(src),
                alt: `${content.updates.photoAlt} ${index + 1}`,
                label: content.updates.photoLabels[index],
            })),
            description: content.updates.description,
        },
    ];

    // 注意：以下影响因子和分区信息根据LetPub网站数据 (https://www.letpub.com.cn/index.php?page=journalapp) 更新
    const publications = [
        {
            title: 'DSKFuse: Passive-active distillation learning for multi-modal image fusion via dynamic sparse kansformer',
            authors:
                'Ding, Zhaisheng and Hou, Ruichao and Men, Yunzhe and Luan, Shengyang and Liu, Yanyu and He, Kangjian and Xie, Shidong',
            venue: 'Expert Systems with Applications, Volume 303, 2026, 130610',
            type: '期刊论文',
            impact: 'SCI Q1, IF: 7.5',
            doi: 'https://doi.org/10.1016/j.eswa.2025.130610',
            isNew: true, // 标记为新论文，显示祝贺标志
        },
        {
            title: 'ACL-Net: Attribute-aware Contrastive Learning Network for Medical Image Fusion',
            authors:
                'Liu, Yanyu and Hou, Ruichao and Ding, Zhaisheng and Zhou, Dongming and Cao, Jinde',
            venue: 'IEEE Signal Processing Letters, 2025',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 3.9', // 根据LetPub数据
        },
        {
            title: 'Fighting against forest fire: A lightweight real-time detection approach for forest fire based on synthetic images',
            authors:
                'Wang, Guanbo and Li, Haiyan and Xiao, Qing and Yu, Pengfei and Ding, Zhaisheng and Wang, Zongshan and Xie, Shidong',
            venue: 'Expert Systems with Applications, 2025',
            type: '期刊论文',
            impact: 'SCI Q1, IF: 7.500', // 根据LetPub数据 (https://www.letpub.com.cn/index.php?journalid=2799&page=journalapp&view=detail)
        },
        {
            title: 'SCDFuse: A semantic complementary distillation framework for joint infrared and visible image fusion and denoising',
            authors:
                'Xie, Shidong and Li, Haiyan and Zang, Yongsheng and Cao, Jinde and Zhou, Dongming and Tan, Mingchuan and Ding, Zhaisheng and Wang, Guanbo',
            venue: 'Knowledge-Based Systems, 2025',
            type: '期刊论文',
            impact: 'SCI Q1, IF: 7.6', // 根据LetPub数据
        },
        {
            title: 'FADSiamNet: feature affinity drift siamese network for RGB-T target tracking',
            authors:
                'Li, Haiyan and Cao, Yonghui and Guo, Lei and Chen, Quan and Ding, Zhaisheng and Xie, Shidong',
            venue: 'International Journal of Machine Learning and Cybernetics, 2025',
            type: '期刊论文',
            impact: 'SCI Q3, IF: 2.7', // 根据LetPub数据
        },
        {
            title: 'X modality assisting RGBT object tracking',
            authors:
                'Ding, Zhaisheng and Li, Haiyan and Hou, Ruichao and Liu, Yanyu and Xie, Shidong',
            venue: 'Applied Intelligence, 2025, 55(11): 775',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 3.500', // 根据LetPub数据 (https://www.letpub.com.cn/index.php?journalid=737&page=journalapp&view=detail)
        },
        {
            title: 'M4FNet: Multimodal medical image fusion network via multi-receptive-field and multi-scale feature integration',
            authors:
                'Ding, Zhaisheng and Li, Haiyan and Guo, Yi and Zhou, Dongming and Liu, Yanyu and Xie, Shidong',
            venue: 'Computers in Biology and Medicine, 2023',
            type: '期刊论文',
            impact: 'SCI Q1, IF: 6.3', // 根据LetPub数据
        },
        {
            title: 'An improved hybrid network with a transformer module for medical image fusion',
            authors:
                'Liu, Yanyu and Zang, Yongsheng and Zhou, Dongming and Cao, Jinde and Nie, Rencan and Hou, Ruichao and Ding, Zhaisheng and Mei, Jiatian',
            venue: 'IEEE Journal of Biomedical and Health Informatics, 2023',
            type: '期刊论文',
            impact: 'SCI Q1, IF: 6.8', // 根据LetPub数据
        },
        {
            title: 'A robust infrared and visible image fusion framework via multi-receptive-field attention and color visual perception',
            authors:
                'Ding, Zhaisheng and Li, Haiyan and Zhou, Dongming and Liu, Yanyu and Hou, Ruichao',
            venue: 'Applied Intelligence, 2023',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 3.500', // 根据LetPub数据 (https://www.letpub.com.cn/index.php?journalid=737&page=journalapp&view=detail)
        },
        {
            title: 'Green fluorescent protein and phase contrast image fusion via Spectral TV filter-based decomposition',
            authors:
                'Liu, Yanyu and Zhou, Dongming and Nie, Rencan and Hou, Ruichao and Ding, Zhaisheng and Xia, Weidai and Li, Miao',
            venue: 'Biomedical Signal Processing and Control, 2023',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 4.9', // 根据LetPub数据
        },
        {
            title: 'PSMFF: A progressive series-parallel modality feature filtering framework for infrared and visible image fusion',
            authors:
                'Xie, Shidong and Li, Haiyan and Wang, Zhengyu and Zhou, Dongming and Ding, Zhaisheng and Liu, Yanyu',
            venue: 'Digital Signal Processing, 2023',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 3.0', // 根据LetPub数据
        },
        {
            title: 'Multi-spectral color vision fusion jointly with two-stream feature interaction and color transformation network',
            authors:
                'Ding, Zhaisheng and Li, Haiyan and Zhou, Dongming and Liu, Yanyu and Hou, Ruichao',
            venue: 'Digital Signal Processing, 2023',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 3.0', // 根据LetPub数据
        },
        {
            title: 'TSE_Fuse: Two stage enhancement method using attention mechanism and feature-linking model for infrared and visible image fusion',
            authors:
                'Liu, Yanyu and Zhou, Dongming and Nie, Rencan and Ding, Zhaisheng and Guo, Yanbu and Ruan, Xiaoli and Xia, Weidai and Hou, Ruichao',
            venue: 'Digital Signal Processing, 2022',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 3.0', // 根据LetPub数据
        },
        {
            title: 'Siamese networks and multi-scale local extrema scheme for multimodal brain medical image fusion',
            authors:
                'Ding, Zhaisheng and Zhou, Dongming and Li, Haiyan and Hou, Ruichao and Liu, Yanyu',
            venue: 'Biomedical Signal Processing and Control, 2021',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 4.9', // 根据LetPub数据
        },
        {
            title: 'Multimodal medical image fusion based on the spectral total variation and local structural patch measurement',
            authors:
                'Liu, Yanyu and Hou, Ruichao and Zhou, Dongming and Nie, Rencan and Ding, Zhaisheng and Guo, Yanbu and Zhao, Li',
            venue: 'International Journal of Imaging Systems and Technology, 2021',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 2.5', // 根据LetPub数据
        },
        {
            title: 'CMFA_Net: A cross-modal feature aggregation network for infrared-visible image fusion',
            authors:
                'Ding, Zhaisheng and Li, Haiyan and Zhou, Dongming and Li, Hongsong and Liu, Yanyu and Hou, Ruichao',
            venue: 'Infrared Physics & Technology, 2021',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 3.4', // 根据LetPub数据
        },
        {
            title: 'Brain Medical Image Fusion Based on Dual-Branch CNNs in NSST Domain',
            authors:
                'Ding, Zhaisheng and Zhou, Dongming and Nie, Rencan and Hou, Ruichao and Liu, Yanyu',
            venue: 'BioMed Research International, 2020',
            type: '期刊论文',
            impact: 'SCI Q3, IF: 2.3', // 根据LetPub数据
        },
        {
            title: 'Construction of high dynamic range image based on gradient information transformation',
            authors:
                'Liu, Yanyu and Zhou, Dongming and Nie, Rencan and Hou, Ruichao and Ding, Zhaisheng',
            venue: 'IET Image Processing, 2020',
            type: '期刊论文',
            impact: 'SCI Q3, IF: 2.2', // 根据LetPub数据
        },
        {
            title: 'Robust spiking cortical model and total-variational decomposition for multimodal medical image fusion',
            authors:
                'Liu, Yanyu and Zhou, Dongming and Nie, Rencan and Hou, Ruichao and Ding, Zhaisheng and Guo, Yanbu and Zhou, Jinwei',
            venue: 'Biomedical Signal Processing and Control, 2020',
            type: '期刊论文',
            impact: 'SCI Q2, IF: 4.9', // 根据LetPub数据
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
            <style jsx>{`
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
            <div className="min-h-screen academic-gradient relative">
                {/* 简洁的背景装饰 */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-20 right-20 w-32 h-32 bg-blue-100/30 rounded-full animate-subtle-float"></div>
                    <div
                        className="absolute bottom-40 left-20 w-24 h-24 bg-slate-100/40 rounded-full animate-subtle-float"
                        style={{ animationDelay: '2s' }}
                    ></div>
                    <div
                        className="absolute top-1/2 right-1/3 w-16 h-16 bg-indigo-100/30 rounded-full animate-subtle-float"
                        style={{ animationDelay: '1s' }}
                    ></div>
                </div>
                {/* Header */}
                <header className="glass-effect shadow-lg border-b border-white/20 sticky top-0 z-50">
                    <div className="max-w-6xl mx-auto px-6 py-4">
                        <nav className="flex justify-between items-center">
                            <div className="text-2xl font-bold text-gradient-subtle">
                                {content.siteTitle}
                            </div>
                            <div className="hidden md:flex items-center space-x-4">
                                {navigationItems.map((section) => (
                                    <button
                                        key={section.id}
                                        onClick={() => setActiveSection(section.id)}
                                        className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                                            activeSection === section.id
                                                ? 'bg-blue-600 text-white font-medium shadow-lg'
                                                : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'
                                        }`}
                                    >
                                        {section.label}
                                    </button>
                                ))}
                                <button
                                    type="button"
                                    aria-label={content.languageAria}
                                    onClick={() =>
                                        setLanguage((current) => (current === 'zh' ? 'en' : 'zh'))
                                    }
                                    className="rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-300 hover:bg-blue-50 hover:shadow-md"
                                >
                                    {content.languageLabel}
                                </button>
                            </div>
                        </nav>
                        <div className="md:hidden -mx-2 mt-4 overflow-x-auto pb-1">
                            <div className="flex min-w-max gap-2 px-2">
                                {navigationItems.map((section) => (
                                    <button
                                        key={section.id}
                                        onClick={() => setActiveSection(section.id)}
                                        className={`shrink-0 rounded-lg px-4 py-2 text-sm transition-all duration-300 ${
                                            activeSection === section.id
                                                ? 'bg-blue-600 text-white font-medium shadow-lg'
                                                : 'bg-white/70 text-slate-600 hover:bg-blue-50 hover:text-blue-600'
                                        }`}
                                    >
                                        {section.label}
                                    </button>
                                ))}
                                <button
                                    type="button"
                                    aria-label={content.languageAria}
                                    onClick={() =>
                                        setLanguage((current) => (current === 'zh' ? 'en' : 'zh'))
                                    }
                                    className="shrink-0 rounded-lg border border-blue-200 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-all duration-300 hover:bg-blue-50"
                                >
                                    {content.languageLabel}
                                </button>
                            </div>
                        </div>
                    </div>
                </header>

                <main className="max-w-6xl mx-auto px-6 py-12">
                    <div
                        className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    >
                        {/* About Section */}
                        {activeSection === 'about' && (
                            <div className="grid md:grid-cols-3 gap-12">
                                <div className="md:col-span-1">
                                    <div className="glass-effect rounded-2xl shadow-xl p-8 text-center subtle-hover">
                                        <div className="w-32 h-32 rounded-full mx-auto mb-6 overflow-hidden border-4 border-blue-200 shadow-lg">
                                            <img
                                                src={withBasePath('/profile-photo.jpg')}
                                                alt={content.siteTitle}
                                                className="object-cover h-[140px] w-[137px]"
                                            />
                                        </div>
                                        <h1 className="text-2xl font-bold text-slate-800 mb-2">
                                            {content.name}
                                        </h1>
                                        <p className="text-slate-600 mb-4 font-medium">
                                            {content.role}
                                        </p>
                                        <div className="space-y-2 text-sm text-slate-500">
                                            <p>📧 dzs@jsnu.edu.cn</p>
                                            <p>🏢 {content.organization}</p>
                                            <p>📍 {content.location}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="md:col-span-2 space-y-8">
                                    <div className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover">
                                        <h2 className="text-2xl font-bold text-slate-800 mb-6">
                                            {content.aboutTitle}
                                        </h2>
                                        <div className="prose prose-slate max-w-none">
                                            <p className="text-slate-600 leading-relaxed mb-4">
                                                {content.aboutText}
                                            </p>
                                            <p className="text-slate-600 leading-relaxed"></p>
                                        </div>
                                    </div>

                                    <div className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover">
                                        <h2 className="text-2xl font-bold text-slate-800 mb-6">
                                            {content.educationTitle}
                                        </h2>
                                        <div className="space-y-4">
                                            <div className="border-l-4 border-blue-400 pl-6">
                                                <h3 className="font-semibold text-slate-800">
                                                    {content.phd}
                                                </h3>
                                                <p className="text-slate-600">
                                                    {content.phdSchool}
                                                </p>
                                            </div>
                                            <div className="border-l-4 border-green-400 pl-6">
                                                <h3 className="font-semibold text-slate-800">
                                                    {content.bachelor}
                                                </h3>
                                                <p className="text-slate-600">
                                                    {content.bachelorSchool}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover">
                                        <h2 className="text-2xl font-bold text-slate-800 mb-6">
                                            {content.workTitle}
                                        </h2>
                                        <div className="space-y-4">
                                            <div className="border-l-4 border-purple-400 pl-6">
                                                <h3 className="font-semibold text-slate-800">
                                                    {content.workRole}
                                                </h3>
                                                <p className="text-slate-600">{content.workOrg}</p>
                                                <p className="text-slate-500 text-sm mt-2">
                                                    {content.workDesc}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Research Section */}
                        {activeSection === 'research' && (
                            <div className="space-y-8">
                                <h1 className="text-4xl font-bold text-slate-800 mb-8">
                                    {content.researchTitle}
                                </h1>
                                <div className="grid md:grid-cols-2 gap-8">
                                    {content.researchCards.map((card) => (
                                        <div
                                            key={card.title}
                                            className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover"
                                        >
                                            <div
                                                className={`w-12 h-12 ${card.bg} rounded-lg flex items-center justify-center mb-4`}
                                            >
                                                <span className="text-2xl">{card.icon}</span>
                                            </div>
                                            <h3 className="text-xl font-bold text-slate-800 mb-4">
                                                {card.title}
                                            </h3>
                                            <p className="text-slate-600 mb-4">{card.desc}</p>
                                            <ul className="text-sm text-slate-500 space-y-1">
                                                {card.items.map((item) => (
                                                    <li key={item}>• {item}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>

                                {/* Research Highlights Section */}
                                <div className="mt-12">
                                    <h2 className="text-2xl font-bold text-slate-800 mb-6">
                                        {content.highlightsTitle}
                                    </h2>
                                    <div className="bg-gradient-to-r from-blue-50 to-slate-50 rounded-2xl p-8 border border-blue-100">
                                        <div className="grid md:grid-cols-4 gap-6">
                                            <div className="text-center">
                                                <div className="text-3xl font-bold text-blue-600 mb-2">
                                                    20+
                                                </div>
                                                <div className="text-slate-600">
                                                    {content.highlights[0]}
                                                </div>
                                            </div>
                                            <div className="text-center">
                                                <div className="text-3xl font-bold text-green-600 mb-2">
                                                    5+
                                                </div>
                                                <div className="text-slate-600">
                                                    {content.highlights[1]}
                                                </div>
                                            </div>
                                            <div className="text-center">
                                                <div className="text-3xl font-bold text-purple-600 mb-2">
                                                    11
                                                </div>
                                                <div className="text-slate-600">
                                                    {content.highlights[2]}
                                                </div>
                                            </div>
                                            <div className="text-center">
                                                <div className="text-3xl font-bold text-orange-600 mb-2">
                                                    3+
                                                </div>
                                                <div className="text-slate-600">
                                                    {content.highlights[3]}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Publications Section */}
                        {activeSection === 'publications' && (
                            <div className="space-y-8">
                                <h1 className="text-4xl font-bold text-slate-800 mb-8">
                                    {content.publicationsTitle}
                                </h1>
                                <div className="space-y-6">
                                    {publications.map((pub, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                        >
                                            <div className="flex items-start justify-between mb-4">
                                                <div className="flex items-center space-x-2">
                                                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                                                        {pub.type === '会议论文'
                                                            ? content.publicationTypes.conference
                                                            : content.publicationTypes.journal}
                                                    </span>
                                                    {pub.impact && (
                                                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                                                            {pub.impact}
                                                        </span>
                                                    )}
                                                    {pub.isNew && (
                                                        <span className="px-3 py-1 bg-gradient-to-r from-yellow-100 to-orange-100 text-orange-700 rounded-full text-sm font-medium flex items-center space-x-1 animate-pulse">
                                                            <span>🎉</span>
                                                            <span>{content.newPublication}</span>
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <h3 className="text-xl font-bold text-slate-800 mb-2 flex items-center space-x-2">
                                                {pub.isNew && (
                                                    <span className="text-2xl animate-bounce">
                                                        🎊
                                                    </span>
                                                )}
                                                <span>{pub.title}</span>
                                            </h3>
                                            <p className="text-slate-600 mb-2">
                                                {content.authorLabel}: {pub.authors}
                                            </p>
                                            <p className="text-slate-500 text-sm mb-2">
                                                {pub.venue}
                                            </p>
                                            {pub.doi && (
                                                <p className="text-slate-500 text-sm">
                                                    <a
                                                        href={pub.doi}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-blue-600 hover:text-blue-800 underline"
                                                    >
                                                        DOI: {pub.doi}
                                                    </a>
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Updates Section */}
                        {activeSection === 'updates' && (
                            <div className="space-y-8">
                                <div className="flex items-center justify-between">
                                    <h1 className="text-4xl font-bold text-slate-800">
                                        {content.updatesTitle}
                                    </h1>
                                    <div className="flex items-center space-x-2 text-sm text-slate-500">
                                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                        <span>{content.realtime}</span>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    {academicUpdates.length > 0 ? (
                                        academicUpdates.map((update, index) => (
                                            <div
                                                key={index}
                                                className="glass-effect rounded-2xl shadow-lg p-8 subtle-hover animate-fade-in"
                                            >
                                                {/* 头部信息 */}
                                                <div className="flex items-start justify-between mb-6">
                                                    <div className="flex items-center space-x-3">
                                                        <div
                                                            className={`w-3 h-3 rounded-full ${
                                                                index === 0
                                                                    ? 'bg-green-400'
                                                                    : 'bg-blue-400'
                                                            }`}
                                                        ></div>
                                                        <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                                                            {update.type}
                                                        </span>
                                                        <span
                                                            className={`px-4 py-2 rounded-full text-sm font-medium ${
                                                                index === 0
                                                                    ? 'bg-green-100 text-green-700'
                                                                    : 'bg-blue-100 text-blue-700'
                                                            }`}
                                                        >
                                                            {update.status}
                                                        </span>
                                                    </div>
                                                    <span className="text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                                                        {update.date}
                                                    </span>
                                                </div>

                                                {/* 主要内容区域 */}
                                                <div className="space-y-6">
                                                    {/* 会议信息 */}
                                                    <div className="space-y-4">
                                                        <h3 className="text-xl font-bold text-slate-800 leading-tight">
                                                            {update.title}
                                                        </h3>

                                                        <div className="flex items-center space-x-2 text-slate-600">
                                                            <span className="text-lg">📍</span>
                                                            <p className="font-medium">
                                                                {update.venue}
                                                            </p>
                                                        </div>

                                                        <div className="bg-slate-50 rounded-lg p-4 border-l-4 border-blue-500">
                                                            <p className="text-slate-700 leading-relaxed">
                                                                {update.description}
                                                            </p>
                                                        </div>

                                                        {/* 会议标签 */}
                                                        <div className="flex flex-wrap gap-2">
                                                            <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium">
                                                                {update.tags[0]}
                                                            </span>
                                                            <span className="px-3 py-1 bg-purple-50 text-purple-600 rounded-full text-xs font-medium">
                                                                {update.tags[1]}
                                                            </span>
                                                            <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-medium">
                                                                {update.tags[2]}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {/* 会议图片展示 */}
                                                    {update.images && update.images.length > 0 && (
                                                        <div>
                                                            <h4 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                                                                <span className="text-xl mr-2">
                                                                    📸
                                                                </span>
                                                                {update.photosTitle}
                                                            </h4>
                                                            <div className="grid md:grid-cols-2 gap-4">
                                                                {update.images.map(
                                                                    (image, imgIndex) => (
                                                                        <div
                                                                            key={imgIndex}
                                                                            className="relative overflow-hidden rounded-xl shadow-lg group cursor-pointer"
                                                                            onClick={() =>
                                                                                setSelectedImage(
                                                                                    image.src,
                                                                                )
                                                                            }
                                                                        >
                                                                            <img
                                                                                src={image.src}
                                                                                alt={image.alt}
                                                                                className="w-full h-48 object-cover group-hover:scale-125 transition-transform duration-500 ease-out"
                                                                            />

                                                                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                                                            <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 text-xs font-medium text-slate-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1">
                                                                                <span>🔍</span>
                                                                                {image.label}
                                                                            </div>
                                                                            <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/10 transition-colors duration-300"></div>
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
                                        <div className="bg-white rounded-2xl shadow-lg p-16 text-center">
                                            {/* 沙漏图标容器 */}
                                            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full mx-auto mb-8 flex items-center justify-center">
                                                <div className="relative">
                                                    <span className="text-3xl animate-pulse">
                                                        ⏳
                                                    </span>
                                                    <div className="absolute inset-0 animate-spin-slow opacity-30">
                                                        <span className="text-3xl">⌛</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* 主标题 */}
                                            <h3 className="text-2xl font-bold text-slate-800 mb-4">
                                                {content.emptyUpdatesTitle}
                                            </h3>

                                            {/* 副标题 */}
                                            <p className="text-lg text-slate-600 mb-6">
                                                {content.emptyUpdatesSubtitle}
                                            </p>

                                            {/* 详细说明 */}
                                            <div className="max-w-md mx-auto">
                                                <p className="text-slate-500 leading-relaxed mb-4">
                                                    {content.emptyUpdatesDesc}
                                                </p>
                                                <p className="text-slate-500 leading-relaxed">
                                                    {content.emptyUpdatesMore}
                                                </p>
                                            </div>

                                            {/* 装饰性元素 */}
                                            <div className="flex justify-center items-center space-x-2 mt-8">
                                                <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                                                <div
                                                    className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                                                    style={{ animationDelay: '0.1s' }}
                                                ></div>
                                                <div
                                                    className="w-2 h-2 bg-green-400 rounded-full animate-bounce"
                                                    style={{ animationDelay: '0.2s' }}
                                                ></div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </main>

                {/* 图片查看模态框 */}
                {selectedImage && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                        onClick={() => setSelectedImage(null)}
                    >
                        <div className="relative max-w-5xl max-h-[90vh] w-full h-full flex items-center justify-center">
                            <img
                                src={selectedImage}
                                alt={content.imageAlt}
                                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                                onClick={(e) => e.stopPropagation()}
                            />
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="absolute top-4 right-4 bg-white/90 hover:bg-white text-slate-800 rounded-full p-2 shadow-lg transition-all duration-200 hover:scale-110"
                                aria-label={content.close}
                            >
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                )}

                {/* Footer */}
                <footer className="bg-white/80 border-t border-slate-200 mt-20">
                    <div className="max-w-6xl mx-auto px-6 py-8">
                        <div className="text-center text-slate-500">
                            <p>{content.footer}</p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
