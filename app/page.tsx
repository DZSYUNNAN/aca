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
            date: '2024-01-15',
            type: '论文发表',
            title: '基于知识蒸馏的具身智能轻量化模型研究',
            venue: 'IEEE Transactions on Robotics',
            status: '已发表',
        },
        {
            date: '2024-01-10',
            type: '会议报告',
            title: '多模态融合在具身智能中的前沿应用',
            venue: '第十一届中国机器人大会 (CRC 2024)',
            status: '即将进行',
        },
        {
            date: '2023-12-20',
            type: '项目获批',
            title: '国家自然科学基金青年项目',
            venue: '面向具身智能的多模态感知与决策关键技术研究',
            status: '已获批',
        },
        {
            date: '2023-11-28',
            type: '学术合作',
            title: '与大疆创新建立联合实验室',
            venue: '具身智能机器人技术产业化应用研究',
            status: '已签约',
        },
        {
            date: '2023-10-15',
            type: '获奖荣誉',
            title: '江苏省科学技术奖二等奖',
            venue: '具身智能关键技术及产业化应用',
            status: '已获奖',
        },
    ];

    const publications = [
        {
            title: '基于知识蒸馏的具身智能轻量化感知网络',
            authors: '丁斋生, 李明华, 王建国',
            venue: 'IEEE Transactions on Robotics, 2024',
            type: '期刊论文',
            impact: 'SCI Q1, IF: 6.835',
        },
        {
            title: '多模态融合在机器人环境理解中的应用研究',
            authors: '丁斋生, 张晓东, 刘芳',
            venue: 'Robotics: Science and Systems (RSS), 2024',
            type: '会议论文',
            impact: 'CCF A类会议',
        },
        {
            title: '具身智能中的视觉-触觉多模态学习框架',
            authors: '丁斋生, 陈志强, 马晓峰',
            venue: 'International Journal of Computer Vision, 2023',
            type: '期刊论文',
            impact: 'SCI Q1, IF: 13.369',
        },
        {
            title: '基于深度强化学习的机器人操作技能知识蒸馏',
            authors: '丁斋生, 赵丽娜, 孙伟',
            venue: 'International Conference on Robotics and Automation (ICRA), 2023',
            type: '会议论文',
            impact: 'CCF A类会议',
        },
        {
            title: '计算机视觉在具身智能导航中的关键技术研究',
            authors: '丁斋生, 李娜, 王磊',
            venue: 'IEEE Transactions on Pattern Analysis and Machine Intelligence, 2023',
            type: '期刊论文',
            impact: 'SCI Q1, IF: 24.314',
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50" data-oid="1l5ke40">
            {/* Header */}
            <header className="bg-white shadow-sm border-b" data-oid="-4_zjop">
                <div className="max-w-6xl mx-auto px-6 py-4" data-oid="l-3eb2b">
                    <nav className="flex justify-between items-center" data-oid="ny_4-k3">
                        <div className="text-2xl font-bold text-slate-800" data-oid="4pjex0h">
                            丁斋生 博士
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="gc1-voi">
                            {['about', 'research', 'publications', 'updates'].map((section) => (
                                <button
                                    key={section}
                                    onClick={() => setActiveSection(section)}
                                    className={`px-4 py-2 rounded-lg transition-all ${
                                        activeSection === section
                                            ? 'bg-blue-100 text-blue-700 font-medium'
                                            : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100'
                                    }`}
                                    data-oid="p9xmyy5"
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

            <main className="max-w-6xl mx-auto px-6 py-12" data-oid="6y.cg9f">
                <div
                    className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    data-oid="-kv:oen"
                >
                    {/* About Section */}
                    {activeSection === 'about' && (
                        <div className="grid md:grid-cols-3 gap-12" data-oid="won1-26">
                            <div className="md:col-span-1" data-oid="zsdw68o">
                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8 text-center"
                                    data-oid="-ej1zf1"
                                >
                                    <div
                                        className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold"
                                        data-oid="p9bhkop"
                                    >
                                        张
                                    </div>
                                    <h1
                                        className="text-2xl font-bold text-slate-800 mb-2"
                                        data-oid="8a.2lk3"
                                    >
                                        丁斋生
                                    </h1>
                                    <p className="text-slate-600 mb-4" data-oid="ywp7:5y">
                                        人工智能
                                    </p>
                                    <div
                                        className="space-y-2 text-sm text-slate-500"
                                        data-oid="ybp:mfw"
                                    >
                                        <p data-oid="zm_qp-m">📧 dzs@jsnu.edu.cn</p>
                                        <p data-oid="4:a5n-0">
                                            🏢 江苏师范大学电气工程及自动化学院
                                        </p>
                                        <p data-oid="rm9vbsy">📍 徐州市铜山区</p>
                                    </div>
                                </div>
                            </div>

                            <div className="md:col-span-2 space-y-8" data-oid="dx_-sr9">
                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8"
                                    data-oid="n3jfx8g"
                                >
                                    <h2
                                        className="text-2xl font-bold text-slate-800 mb-6"
                                        data-oid="myehp1a"
                                    >
                                        个人简介
                                    </h2>
                                    <div
                                        className="prose prose-slate max-w-none"
                                        data-oid="_8x064r"
                                    >
                                        <p
                                            className="text-slate-600 leading-relaxed mb-4"
                                            data-oid="egn7:_0"
                                        >
                                            江苏师范大学电气学院讲师，主要从事具身智能、计算机视觉、多模态融合、知识蒸馏等方向的研究工作。
                                            在过去的几年中，我专注于深度学习算法的理论研究与实际应用，特别是在具身智能和多模态融合领域取得了重要进展。目前已发表SCI论文20余篇。
                                        </p>
                                        <p
                                            className="text-slate-600 leading-relaxed"
                                            data-oid="__kmn_i"
                                        ></p>
                                    </div>
                                </div>

                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8"
                                    data-oid="q2l3t2v"
                                >
                                    <h2
                                        className="text-2xl font-bold text-slate-800 mb-6"
                                        data-oid="il0fp4r"
                                    >
                                        教育背景
                                    </h2>
                                    <div className="space-y-4" data-oid="mp58rw3">
                                        <div
                                            className="border-l-4 border-blue-400 pl-6"
                                            data-oid="fzzeyw_"
                                        >
                                            <h3
                                                className="font-semibold text-slate-800"
                                                data-oid="s:wm.am"
                                            >
                                                博士学位 - 信息与通信工程
                                            </h3>
                                            <p className="text-slate-600" data-oid="2shaspg">
                                                云南大学 | 2017-2023
                                            </p>
                                        </div>
                                        <div
                                            className="border-l-4 border-green-400 pl-6"
                                            data-oid=":g2ne4x"
                                        >
                                            <h3
                                                className="font-semibold text-slate-800"
                                                data-oid="xpofl9w"
                                            >
                                                学士学位 - 测控技术与仪器
                                            </h3>
                                            <p className="text-slate-600" data-oid="-xz8t5i">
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
                        <div className="space-y-8" data-oid="wg._fet">
                            <h1
                                className="text-4xl font-bold text-slate-800 mb-8"
                                data-oid="20tj3w2"
                            >
                                研究方向
                            </h1>
                            <div className="grid md:grid-cols-2 gap-8" data-oid="ubu6s5v">
                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                    data-oid="9t1.p3q"
                                >
                                    <div
                                        className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4"
                                        data-oid=":cxxaij"
                                    >
                                        <span className="text-2xl" data-oid="i4-iem2">
                                            🦾
                                        </span>
                                    </div>
                                    <h3
                                        className="text-xl font-bold text-slate-800 mb-4"
                                        data-oid="-84tc09"
                                    >
                                        具身智能
                                    </h3>
                                    <p className="text-slate-600 mb-4" data-oid="pev7p0u">
                                        研究智能体在物理环境中的感知、决策和行动能力，实现机器人与环境的智能交互。
                                    </p>
                                    <ul
                                        className="text-sm text-slate-500 space-y-1"
                                        data-oid=".94y8l0"
                                    >
                                        <li data-oid="i7ma7h.">• 机器人运动规划与控制</li>
                                        <li data-oid="u-9sx5z">• 环境感知与建模</li>
                                        <li data-oid="zn11lzu">• 人机协作与交互</li>
                                        <li data-oid="5gy86sk">• 强化学习在机器人中的应用</li>
                                    </ul>
                                </div>

                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                    data-oid="qws8tyi"
                                >
                                    <div
                                        className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"
                                        data-oid="y69b030"
                                    >
                                        <span className="text-2xl" data-oid="hujfi-4">
                                            👁️
                                        </span>
                                    </div>
                                    <h3
                                        className="text-xl font-bold text-slate-800 mb-4"
                                        data-oid=".l4f5mv"
                                    >
                                        计算机视觉
                                    </h3>
                                    <p className="text-slate-600 mb-4" data-oid="6ei0jz6">
                                        图像识别、目标检测、语义分割等视觉理解任务的算法研究与应用开发。
                                    </p>
                                    <ul
                                        className="text-sm text-slate-500 space-y-1"
                                        data-oid="20wq6qu"
                                    >
                                        <li data-oid="x:kvnya">• 深度卷积神经网络设计</li>
                                        <li data-oid="0fpax9:">• 目标检测与跟踪算法</li>
                                        <li data-oid="oftaemp">• 图像语义分割技术</li>
                                        <li data-oid="melijhr">• 视觉SLAM与三维重建</li>
                                    </ul>
                                </div>

                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                    data-oid="yqybwdm"
                                >
                                    <div
                                        className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4"
                                        data-oid="f05uhse"
                                    >
                                        <span className="text-2xl" data-oid="jdx1ype">
                                            🔗
                                        </span>
                                    </div>
                                    <h3
                                        className="text-xl font-bold text-slate-800 mb-4"
                                        data-oid="6j9vyml"
                                    >
                                        多模态融合
                                    </h3>
                                    <p className="text-slate-600 mb-4" data-oid="239o7wg">
                                        研究视觉、文本、音频等多种模态信息的有效融合方法，构建统一的多模态理解框架。
                                    </p>
                                    <ul
                                        className="text-sm text-slate-500 space-y-1"
                                        data-oid="tl-a96_"
                                    >
                                        <li data-oid="f1jrcir">• 视觉-语言联合建模</li>
                                        <li data-oid="xmhs-69">• 跨模态注意力机制</li>
                                        <li data-oid="skfuveq">• 多模态特征对齐技术</li>
                                        <li data-oid="m-yt-xa">• 统一多模态表示学习</li>
                                    </ul>
                                </div>

                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                    data-oid="i.s:ol5"
                                >
                                    <div
                                        className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4"
                                        data-oid="rur:yed"
                                    >
                                        <span className="text-2xl" data-oid="t950wvt">
                                            🎓
                                        </span>
                                    </div>
                                    <h3
                                        className="text-xl font-bold text-slate-800 mb-4"
                                        data-oid="d.59jcz"
                                    >
                                        知识蒸馏
                                    </h3>
                                    <p className="text-slate-600 mb-4" data-oid="osc0:2:">
                                        研究大型模型向小型模型的知识转移技术，实现模型压缩与性能保持的平衡。
                                    </p>
                                    <ul
                                        className="text-sm text-slate-500 space-y-1"
                                        data-oid="a:kbeg2"
                                    >
                                        <li data-oid="8x4pxrp">• 教师-学生网络架构设计</li>
                                        <li data-oid="ajub:kz">• 特征级知识蒸馏方法</li>
                                        <li data-oid="q_bjjq4">• 在线知识蒸馏技术</li>
                                        <li data-oid="x2oxooq">• 跨域知识迁移学习</li>
                                    </ul>
                                </div>
                            </div>

                            {/* Research Highlights Section */}
                            <div className="mt-12" data-oid="od2s2gr">
                                <h2
                                    className="text-2xl font-bold text-slate-800 mb-6"
                                    data-oid="t5uczau"
                                >
                                    研究亮点
                                </h2>
                            </div>
                        </div>
                    )}

                    {/* Publications Section */}
                    {activeSection === 'publications' && (
                        <div className="space-y-8" data-oid="k0l8nu:">
                            <h1
                                className="text-4xl font-bold text-slate-800 mb-8"
                                data-oid="0kf0.ht"
                            >
                                学术成果
                            </h1>
                            <div className="space-y-6" data-oid="mvy3tg-">
                                {publications.map((pub, index) => (
                                    <div
                                        key={index}
                                        className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                        data-oid="7nrn9wf"
                                    >
                                        <div
                                            className="flex items-start justify-between mb-4"
                                            data-oid="20feb1m"
                                        >
                                            <div
                                                className="flex items-center space-x-2"
                                                data-oid="phe88vl"
                                            >
                                                <span
                                                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                                                    data-oid="blyrj-a"
                                                >
                                                    {pub.type}
                                                </span>
                                                {pub.impact && (
                                                    <span
                                                        className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                                                        data-oid="jkg8m15"
                                                    >
                                                        {pub.impact}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-2"
                                            data-oid="szd_c9g"
                                        >
                                            {pub.title}
                                        </h3>
                                        <p className="text-slate-600 mb-2" data-oid="c53ht8x">
                                            作者：{pub.authors}
                                        </p>
                                        <p className="text-slate-500 text-sm" data-oid="u2axlkl">
                                            {pub.venue}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Updates Section */}
                    {activeSection === 'updates' && (
                        <div className="space-y-8" data-oid=":q5mxhu">
                            <div className="flex items-center justify-between" data-oid="b9.vy-2">
                                <h1
                                    className="text-4xl font-bold text-slate-800"
                                    data-oid=":pwqxyb"
                                >
                                    学术动态
                                </h1>
                                <div
                                    className="flex items-center space-x-2 text-sm text-slate-500"
                                    data-oid="79an5nn"
                                >
                                    <div
                                        className="w-2 h-2 bg-green-400 rounded-full animate-pulse"
                                        data-oid="q4::.tf"
                                    ></div>
                                    <span data-oid="xivy0ih">实时更新</span>
                                </div>
                            </div>

                            <div className="space-y-6" data-oid="8dw5nmj">
                                {academicUpdates.map((update, index) => (
                                    <div
                                        key={index}
                                        className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all hover:scale-[1.02]"
                                        data-oid="0atw3i."
                                    >
                                        <div
                                            className="flex items-start justify-between mb-4"
                                            data-oid="tr:ndh9"
                                        >
                                            <div
                                                className="flex items-center space-x-3"
                                                data-oid=".odcyis"
                                            >
                                                <div
                                                    className={`w-3 h-3 rounded-full ${
                                                        update.status === '已发表'
                                                            ? 'bg-green-400'
                                                            : update.status === '即将进行'
                                                              ? 'bg-yellow-400'
                                                              : 'bg-blue-400'
                                                    }`}
                                                    data-oid="ntegz39"
                                                ></div>
                                                <span
                                                    className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium"
                                                    data-oid="v:fpr:x"
                                                >
                                                    {update.type}
                                                </span>
                                            </div>
                                            <span
                                                className="text-sm text-slate-500"
                                                data-oid=":_:91cs"
                                            >
                                                {update.date}
                                            </span>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-2"
                                            data-oid="m3pscqp"
                                        >
                                            {update.title}
                                        </h3>
                                        <p className="text-slate-600 mb-2" data-oid="_lvsz3.">
                                            {update.venue}
                                        </p>
                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="s3g29ja"
                                        >
                                            <span
                                                className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                    update.status === '已发表'
                                                        ? 'bg-green-100 text-green-700'
                                                        : update.status === '即将进行'
                                                          ? 'bg-yellow-100 text-yellow-700'
                                                          : 'bg-blue-100 text-blue-700'
                                                }`}
                                                data-oid="np1se6q"
                                            >
                                                {update.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t mt-20" data-oid="25.axun">
                <div className="max-w-6xl mx-auto px-6 py-8" data-oid="g_l.8_4">
                    <div className="text-center text-slate-500" data-oid="3o2sn31">
                        <p data-oid="28i3om7">
                            © 2025 丁斋生博士个人学术网站 | 最后更新：2024年1月15日
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
