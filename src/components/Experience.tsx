import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendar, FaMapMarkerAlt, FaChartLine } from 'react-icons/fa';

const Experience: React.FC = () => {
  const experiences = [
    {
      company: 'Alphabet 字母表公司',
      position: '数据分析实习生',
      period: '2025.07 - 2025.09',
      location: '远程',
      description: '参与谷歌应用商店用户评分与情感分析，通过数据处理、建模等，提升应用评分体系科学性与用户反馈处理效率。',
      responsibilities: [
        '清洗应用信息 1 万+条，用户评论 6 万+条，处理缺失值与异常值',
        '对用户评分与下载量等参数进行回归分析，发现 3 类高影响因素',
        '使用 TF-IDF、AFINN、VADER 构建情感分类模型，引入 BERT 提升准确性',
      ],
      achievements: [
        '提炼出 3 类核心影响因素（更新频率、评论回复速度、功能稳定性）',
        '构建情感分类模型，准确率达 90%+，BERT 优化后提升至 95%',
        '形成完整分析报告，直接支持产品迭代策略',
      ],
      skills: ['Python', 'BERT', 'TensorFlow', 'SQL', 'Data Analysis'],
    },
    {
      company: '北明成功软件（山东）有限公司',
      position: '网页开发实习生',
      period: '2023.07 - 2023.08',
      location: '山东',
      description: '参与高效校园管理系统开发，负责功能编写、测试及文档整理。',
      responsibilities: [
        '基于 JavaScript/React 实现用户登录、课程管理等核心模块',
        '完成 20+ 前端组件开发与优化，确保界面交互友好',
        '基于 Jest 编写单元测试，覆盖率达 85%+',
      ],
      achievements: [
        '协助团队提前一周完成系统上线交付',
        '获得部门领导和同事的高度认可',
        '功能通过率 100%',
      ],
      skills: ['React', 'JavaScript', 'Jest', 'HTML/CSS'],
    },
    {
      company: '四川帆皓光电科技有限公司',
      position: '数据库开发实习生',
      period: '2022.07 - 2022.09',
      location: '四川',
      description: '参与公司项目进度管理与数据库开发，优化信息交互流程。',
      responsibilities: [
        '整理项目任务报告 20+ 份，定期开展周例会',
        '使用 JSP+SQL 设计 10+ 张数据库表',
        '开发数据接口，实现服务器与数据库双向传输',
      ],
      achievements: [
        '推动跨部门任务完成率大幅提升',
        '实现服务器与数据库高效双向传输',
        '优化信息交互流程',
      ],
      skills: ['SQL', 'JSP', 'Database Design', 'Project Management'],
    },
  ];

  return (
    <section id="experience" className="py-20 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-4">
            实习<span className="gradient-text">经历</span>
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            在知名企业的实践经历，锻炼了扎实的技术能力
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="glass-effect rounded-2xl p-8 hover-glow">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{exp.position}</h3>
                    <h4 className="text-xl text-primary-400 mb-3">{exp.company}</h4>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                      <div className="flex items-center gap-2">
                        <FaCalendar />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaMapMarkerAlt />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                  <FaBriefcase className="text-3xl text-primary-400 mt-4 lg:mt-0" />
                </div>

                <p className="text-gray-300 mb-6">{exp.description}</p>

                <div className="grid lg:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-semibold mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 bg-primary-400 rounded-full"></span>
                      个人职责
                    </h5>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((item, i) => (
                        <li key={i} className="text-gray-300 text-sm pl-4 relative">
                          <span className="absolute left-0 text-primary-400">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-semibold mb-3 flex items-center gap-2">
                      <FaChartLine className="text-primary-400" />
                      成果亮点
                    </h5>
                    <ul className="space-y-2">
                      {exp.achievements.map((item, i) => (
                        <li key={i} className="text-gray-300 text-sm pl-4 relative">
                          <span className="absolute left-0 text-green-400">✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-primary-500/10 text-primary-400 rounded-full text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;