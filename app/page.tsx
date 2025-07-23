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
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50" data-oid="jxg3alp">
            {/* Header */}
            <header className="bg-white shadow-sm border-b" data-oid="9skb5_d">
                <div className="max-w-6xl mx-auto px-6 py-4" data-oid="xn9oq7f">
                    <nav className="flex justify-between items-center" data-oid="zbqpde-">
                        <div className="text-2xl font-bold text-slate-800" data-oid="1lpf3tt">
                            丁斋生 博士
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="0zzs:3l">
                            {['about', 'research', 'publications', 'updates'].map((section) => (
                                <button
                                    key={section}
                                    onClick={() => setActiveSection(section)}
                                    className={`px-4 py-2 rounded-lg transition-all ${
                                        activeSection === section
                                            ? 'bg-blue-100 text-blue-700 font-medium'
                                            : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100'
                                    }`}
                                    data-oid="fo9:3_h"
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

            <main className="max-w-6xl mx-auto px-6 py-12" data-oid="w5q.8rw">
                <div
                    className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    data-oid="sgji38u"
                >
                    {/* About Section */}
                    {activeSection === 'about' && (
                        <div className="grid md:grid-cols-3 gap-12" data-oid="d-h_iw.">
                            <div className="md:col-span-1" data-oid="rjwdakh">
                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8 text-center"
                                    data-oid=":9ki2a3"
                                >
                                    <div
                                        className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold"
                                        data-oid="kmezpbp"
                                    >
                                        张
                                    </div>
                                    <h1
                                        className="text-2xl font-bold text-slate-800 mb-2"
                                        data-oid="m4i9e_z"
                                    >
                                        丁斋生
                                    </h1>
                                    <p className="text-slate-600 mb-4" data-oid="2khd_av">
                                        人工智能
                                    </p>
                                    <div
                                        className="space-y-2 text-sm text-slate-500"
                                        data-oid="0.490q."
                                    >
                                        <p data-oid="kb8wv7l">📧 dzs@jsnu.edu.cn</p>
                                        <p data-oid="qwbo_j0">
                                            🏢 江苏师范大学电气工程及自动化学院
                                        </p>
                                        <p data-oid="8wse5c6">📍 徐州市铜山区</p>
                                    </div>
                                </div>
                            </div>

                            <div className="md:col-span-2 space-y-8" data-oid="v-4bpo8">
                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8"
                                    data-oid="1-bli0n"
                                >
                                    <h2
                                        className="text-2xl font-bold text-slate-800 mb-6"
                                        data-oid="2:o51vv"
                                    >
                                        个人简介
                                    </h2>
                                    <div
                                        className="prose prose-slate max-w-none"
                                        data-oid="gkz9t9q"
                                    >
                                        <p
                                            className="text-slate-600 leading-relaxed mb-4"
                                            data-oid="5:bi3h0"
                                        >
                                            江苏师范大学电气学院讲师，主要从事具身智能、计算机视觉、多模态融合、知识蒸馏等方向的研究工作。
                                            在过去的几年中，我专注于深度学习算法的理论研究与实际应用，特别是在具身智能和多模态融合领域取得了重要进展。目前已发表SCI论文20余篇。
                                        </p>
                                        <p
                                            className="text-slate-600 leading-relaxed"
                                            data-oid="-z0_5zj"
                                        ></p>
                                    </div>
                                </div>

                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8"
                                    data-oid="qh0vt8p"
                                >
                                    <h2
                                        className="text-2xl font-bold text-slate-800 mb-6"
                                        data-oid="-kfiscj"
                                    >
                                        教育背景
                                    </h2>
                                    <div className="space-y-4" data-oid="1msf.j_">
                                        <div
                                            className="border-l-4 border-blue-400 pl-6"
                                            data-oid="pc:4edf"
                                        >
                                            <h3
                                                className="font-semibold text-slate-800"
                                                data-oid="-iir.6s"
                                            >
                                                博士学位 - 信息与通信工程
                                            </h3>
                                            <p className="text-slate-600" data-oid="hjq5fl-">
                                                云南大学 | 2017-2023
                                            </p>
                                        </div>
                                        <div
                                            className="border-l-4 border-green-400 pl-6"
                                            data-oid="slacopj"
                                        >
                                            <h3
                                                className="font-semibold text-slate-800"
                                                data-oid="e6qk-qo"
                                            >
                                                学士学位 - 测控技术与仪器
                                            </h3>
                                            <p className="text-slate-600" data-oid=".b78-tu">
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
                        <div className="space-y-8" data-oid="zxj_33i">
                            <h1
                                className="text-4xl font-bold text-slate-800 mb-8"
                                data-oid="71.eq6a"
                            >
                                研究方向
                            </h1>
                            <div className="grid md:grid-cols-2 gap-8" data-oid="3tx-ab9">
                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                    data-oid="6cxz-ai"
                                >
                                    <div
                                        className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4"
                                        data-oid="ix0wwe."
                                    >
                                        <span className="text-2xl" data-oid="sqc0.ax">
                                            🦾
                                        </span>
                                    </div>
                                    <h3
                                        className="text-xl font-bold text-slate-800 mb-4"
                                        data-oid="3i:bpbd"
                                    >
                                        具身智能
                                    </h3>
                                    <p className="text-slate-600 mb-4" data-oid="_qd-4.p">
                                        研究智能体在物理环境中的感知、决策和行动能力，实现机器人与环境的智能交互。
                                    </p>
                                    <ul
                                        className="text-sm text-slate-500 space-y-1"
                                        data-oid="wa_rwpr"
                                    >
                                        <li data-oid=".tub7u1">• 机器人运动规划与控制</li>
                                        <li data-oid="25em0cn">• 环境感知与建模</li>
                                        <li data-oid="yww6h:t">• 人机协作与交互</li>
                                        <li data-oid="un3k3qe">• 强化学习在机器人中的应用</li>
                                    </ul>
                                </div>

                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                    data-oid="tiydxr4"
                                >
                                    <div
                                        className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"
                                        data-oid="7bvjp64"
                                    >
                                        <span className="text-2xl" data-oid="zh4w7kb">
                                            👁️
                                        </span>
                                    </div>
                                    <h3
                                        className="text-xl font-bold text-slate-800 mb-4"
                                        data-oid="kroxayk"
                                    >
                                        计算机视觉
                                    </h3>
                                    <p className="text-slate-600 mb-4" data-oid="kc0i.em">
                                        图像识别、目标检测、语义分割等视觉理解任务的算法研究与应用开发。
                                    </p>
                                    <ul
                                        className="text-sm text-slate-500 space-y-1"
                                        data-oid="sdpu420"
                                    >
                                        <li data-oid="30xd.c2">• 深度卷积神经网络设计</li>
                                        <li data-oid="5s7m3su">• 目标检测与跟踪算法</li>
                                        <li data-oid="y.2_--s">• 图像语义分割技术</li>
                                        <li data-oid="bfkd34e">• 视觉SLAM与三维重建</li>
                                    </ul>
                                </div>

                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                    data-oid="xhuejln"
                                >
                                    <div
                                        className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4"
                                        data-oid="hcfex8v"
                                    >
                                        <span className="text-2xl" data-oid="1zv5n:-">
                                            🔗
                                        </span>
                                    </div>
                                    <h3
                                        className="text-xl font-bold text-slate-800 mb-4"
                                        data-oid="6ujd760"
                                    >
                                        多模态融合
                                    </h3>
                                    <p className="text-slate-600 mb-4" data-oid="pc8qndr">
                                        研究视觉、文本、音频等多种模态信息的有效融合方法，构建统一的多模态理解框架。
                                    </p>
                                    <ul
                                        className="text-sm text-slate-500 space-y-1"
                                        data-oid="i.-oal:"
                                    >
                                        <li data-oid="f4gxlc2">• 视觉-语言联合建模</li>
                                        <li data-oid="szbf87l">• 跨模态注意力机制</li>
                                        <li data-oid="owumqse">• 多模态特征对齐技术</li>
                                        <li data-oid="fg4djhf">• 统一多模态表示学习</li>
                                    </ul>
                                </div>

                                <div
                                    className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                    data-oid="sx55fq8"
                                >
                                    <div
                                        className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4"
                                        data-oid="tim1e5o"
                                    >
                                        <span className="text-2xl" data-oid="ahohhco">
                                            🎓
                                        </span>
                                    </div>
                                    <h3
                                        className="text-xl font-bold text-slate-800 mb-4"
                                        data-oid="ijtojb5"
                                    >
                                        知识蒸馏
                                    </h3>
                                    <p className="text-slate-600 mb-4" data-oid="-f6t2mp">
                                        研究大型模型向小型模型的知识转移技术，实现模型压缩与性能保持的平衡。
                                    </p>
                                    <ul
                                        className="text-sm text-slate-500 space-y-1"
                                        data-oid="vor21e-"
                                    >
                                        <li data-oid="egun3iu">• 教师-学生网络架构设计</li>
                                        <li data-oid="wb1g4.5">• 特征级知识蒸馏方法</li>
                                        <li data-oid="kbo29yr">• 在线知识蒸馏技术</li>
                                        <li data-oid=":ewnlbh">• 跨域知识迁移学习</li>
                                    </ul>
                                </div>
                            </div>

                            {/* Research Highlights Section */}
                            <div className="mt-12" data-oid=":ee8qwh">
                                <h2
                                    className="text-2xl font-bold text-slate-800 mb-6"
                                    data-oid="v-diqko"
                                >
                                    研究亮点
                                </h2>
                            </div>
                        </div>
                    )}

                    {/* Publications Section */}
                    {activeSection === 'publications' && (
                        <div className="space-y-8" data-oid=":05zzoj">
                            <h1
                                className="text-4xl font-bold text-slate-800 mb-8"
                                data-oid="nh6k3zw"
                            >
                                学术成果
                            </h1>
                            <div className="space-y-6" data-oid="eh4bhkw">
                                {publications.map((pub, index) => (
                                    <div
                                        key={index}
                                        className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                                        data-oid="3ym7_o0"
                                    >
                                        <div
                                            className="flex items-start justify-between mb-4"
                                            data-oid="qr1lh3:"
                                        >
                                            <div
                                                className="flex items-center space-x-2"
                                                data-oid="j3gjcmp"
                                            >
                                                <span
                                                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                                                    data-oid="gggzwdk"
                                                >
                                                    {pub.type}
                                                </span>
                                                {pub.impact && (
                                                    <span
                                                        className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                                                        data-oid="ytekmtq"
                                                    >
                                                        {pub.impact}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-2"
                                            data-oid="1yzjj6v"
                                        >
                                            {pub.title}
                                        </h3>
                                        <p className="text-slate-600 mb-2" data-oid="8786pu9">
                                            作者：{pub.authors}
                                        </p>
                                        <p className="text-slate-500 text-sm" data-oid="kk0acq0">
                                            {pub.venue}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Updates Section */}
                    {activeSection === 'updates' && (
                        <div className="space-y-8" data-oid="zbes7u9">
                            <div className="flex items-center justify-between" data-oid="alzmm9t">
                                <h1
                                    className="text-4xl font-bold text-slate-800"
                                    data-oid="2bqt_xa"
                                >
                                    学术动态
                                </h1>
                                <div
                                    className="flex items-center space-x-2 text-sm text-slate-500"
                                    data-oid="pvih8y7"
                                >
                                    <div
                                        className="w-2 h-2 bg-green-400 rounded-full animate-pulse"
                                        data-oid="csk_v9."
                                    ></div>
                                    <span data-oid="hgbn-p0">实时更新</span>
                                </div>
                            </div>

                            <div className="space-y-6" data-oid="f.no.3a">
                                {academicUpdates.map((update, index) => (
                                    <div
                                        key={index}
                                        className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all hover:scale-[1.02]"
                                        data-oid="g2e9w1p"
                                    >
                                        <div
                                            className="flex items-start justify-between mb-4"
                                            data-oid="muv8z:w"
                                        >
                                            <div
                                                className="flex items-center space-x-3"
                                                data-oid="d2_ab59"
                                            >
                                                <div
                                                    className={`w-3 h-3 rounded-full ${
                                                        update.status === '已发表'
                                                            ? 'bg-green-400'
                                                            : update.status === '即将进行'
                                                              ? 'bg-yellow-400'
                                                              : 'bg-blue-400'
                                                    }`}
                                                    data-oid=":_a5qjz"
                                                ></div>
                                                <span
                                                    className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium"
                                                    data-oid="se_6-.l"
                                                >
                                                    {update.type}
                                                </span>
                                            </div>
                                            <span
                                                className="text-sm text-slate-500"
                                                data-oid="32llbjy"
                                            >
                                                {update.date}
                                            </span>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-slate-800 mb-2"
                                            data-oid="nqr6bxf"
                                        >
                                            {update.title}
                                        </h3>
                                        <p className="text-slate-600 mb-2" data-oid="txuso9l">
                                            {update.venue}
                                        </p>
                                        <div
                                            className="flex items-center justify-between"
                                            data-oid="lxdek-e"
                                        >
                                            <span
                                                className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                    update.status === '已发表'
                                                        ? 'bg-green-100 text-green-700'
                                                        : update.status === '即将进行'
                                                          ? 'bg-yellow-100 text-yellow-700'
                                                          : 'bg-blue-100 text-blue-700'
                                                }`}
                                                data-oid="5_cfq5c"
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
            <footer className="bg-white border-t mt-20" data-oid=".jdos4b">
                <div className="max-w-6xl mx-auto px-6 py-8" data-oid="x9t2biu">
                    <div className="text-center text-slate-500" data-oid="atp_9yz">
                        <p data-oid="-a_b3br">
                            © 2025 丁斋生博士个人学术网站 | 最后更新：2024年1月15日
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
