import React from 'react';
import { motion } from 'framer-motion';
import { FaRocket, FaChartBar } from 'react-icons/fa';

const Projects: React.FC = () => {
  const projects = [
    {
      title: '基于 BERT 的情感分类系统',
      category: '自然语言处理 / 深度学习',
      period: '2025.07 - 2025.08',
      description: '基于 Twitter 数据集开展情感分类研究，通过优化 BERT 模型提出混合池化策略，显著提升模型在六类情感识别任务中的表现。',
      features: [
        '基于 PyTorch 构建 BERT 分类器，完成数据预处理与模型微调',
        '提出四路混合池化策略（CLS、均值、最大值、注意力）',
        '使用宏平均 F1、混淆矩阵进行性能对比，覆盖 20,000+ 条推文',
      ],
      achievements: [
        '准确率达到 93.15%',
        '宏平均 F1-score 88.61%',
        '较 baseline 提升约 3%',
      ],
      tech: ['Python', 'PyTorch', 'BERT', 'NLP', 'Deep Learning'],
      image: '/project1.jpg',
    },
    {
      title: '儿童 AI 故事创作网站 - ImagineMe',
      category: '前端开发',
      period: '2025.05 - 2025.08',
      description: '为提升儿童创作能力，基于 Next.js + Supabase 开发的全栈 Web 应用，提供 AI 辅助故事创作功能。',
      features: [
        '基于 Next.js 和 Supabase 构建系统全栈应用',
        '通过 RSC 和 ISR 优化性能，页面加载时间控制在 200ms 以内',
        '设计科幻、童话等 4 类故事模板以及自定义选项',
        '使用 openRouter 支持 GPT-4 等多类 AI 模型',
      ],
      achievements: [
        'API 响应延迟 <50ms',
        '每 150 词自动分析情节',
        '提升创作准确率',
      ],
      tech: ['Next.js', 'React', 'Supabase', 'TypeScript', 'Tailwind CSS'],
      image: '/project2.jpg',
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-dark-200/50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-4">
            项目<span className="gradient-text">展示</span>
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            展示我的技术实力和创新能力
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="glass-effect rounded-2xl overflow-hidden hover-glow h-full flex flex-col">
                {/* Project Image Placeholder */}
                <div className="h-48 bg-gradient-to-br from-primary-500/20 to-blue-600/20 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FaRocket className="text-6xl text-primary-400/30" />
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                    <p className="text-sm text-primary-400 mb-1">{project.category}</p>
                    <p className="text-xs text-gray-400">{project.period}</p>
                  </div>

                  <p className="text-gray-300 mb-4 text-sm">{project.description}</p>

                  {/* Features */}
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2 text-sm">核心功能</h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, i) => (
                        <li key={i} className="text-gray-400 text-xs pl-4 relative">
                          <span className="absolute left-0 text-primary-400">▸</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Achievements */}
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2 text-sm flex items-center gap-2">
                      <FaChartBar className="text-primary-400" />
                      项目成果
                    </h4>
                    <div className="grid grid-cols-3 gap-2">
                      {project.achievements.map((achievement, i) => (
                        <div key={i} className="bg-primary-500/10 rounded-lg p-2 text-center">
                          <p className="text-xs text-primary-400 font-semibold">{achievement}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 bg-dark-100/50 text-gray-400 rounded text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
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

export default Projects;
