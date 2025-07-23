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
            title: '基于深度学习的自然语言处理研究进展',
            venue: 'IEEE Transactions on Neural Networks',
            status: '已发表',
        },
        {
            date: '2024-01-10',
            type: '会议报告',
            title: '人工智能在教育领域的应用前景',
            venue: '第十届中国人工智能大会',
            status: '即将进行',
        },
        {
            date: '2023-12-20',
            type: '项目获批',
            title: '国家自然科学基金青年项目',
            venue: '智能信息处理关键技术研究',
            status: '已获批',
        },
    ];

    const publications = [
        {
            title: '深度学习在计算机视觉中的应用研究',
            authors: '张三, 李四, 王五',
            venue: 'Computer Vision and Pattern Recognition, 2023',
            type: '期刊论文',
        },
        {
            title: '基于Transformer的多模态学习框架',
            authors: '张三, 赵六',
            venue: 'International Conference on Machine Learning, 2023',
            type: '会议论文',
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50" data-oid="a4-owkf">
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
                                            江苏师范大学电气学院讲师，主要从事人工智能、机器学习和计算机视觉处理方向的研究工作。
                                            在过去的几年中，我专注于深度学习算法的理论研究与实际应用，特别是在多模态信息融合领域。目前已发表SCI论文20余篇。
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
                                            🤖
                                        </span>
                                    </div>
                                    <h3
                                        className="text-xl font-bold text-slate-800 mb-4"
                                        data-oid="e8eixyj"
                                    >
                                        人工智能
                                    </h3>
                                    <p className="text-slate-600" data-oid="0g2n9x1">
                                        专注于深度学习算法的理论研究与优化，包括神经网络架构设计、训练策略改进等。
                                    </p>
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
                                            💬
                                        </span>
                                    </div>
                                    <h3
                                        className="text-xl font-bold text-slate-800 mb-4"
                                        data-oid="xqw05nl"
                                    >
                                        自然语言处理
                                    </h3>
                                    <p className="text-slate-600" data-oid="d-gtx6n">
                                        研究文本理解、情感分析、机器翻译等NLP核心技术，构建智能对话系统。
                                    </p>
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
                                    <p className="text-slate-600" data-oid="mwbec.j">
                                        图像识别、目标检测、语义分割等视觉理解任务的算法研究与应用开发。
                                    </p>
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
                                            🔗
                                        </span>
                                    </div>
                                    <h3
                                        className="text-xl font-bold text-slate-800 mb-4"
                                        data-oid="89z_r1v"
                                    >
                                        知识图谱
                                    </h3>
                                    <p className="text-slate-600" data-oid="03-gsk0">
                                        知识抽取、知识融合、知识推理等技术研究，构建大规模结构化知识库。
                                    </p>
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
                                            <span
                                                className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                                                data-oid="y3m-xd6"
                                            >
                                                {pub.type}
                                            </span>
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
                                        <p className="text-slate-500 text-sm" data-oid=".qvropn">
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
                            <div className="flex items-center justify-between" data-oid="7xjza80">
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
                                {academicUpdates.map((update, index) => (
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
                                        <p className="text-slate-600 mb-2" data-oid="443oyby">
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
                                ))}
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
    );
}
