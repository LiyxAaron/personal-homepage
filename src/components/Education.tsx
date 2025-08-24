import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';

const Education: React.FC = () => {
  const educationData = [
    {
      degree: '信息技术硕士',
      school: '新南威尔士大学',
      ranking: 'QS世界排名：20',
      period: '2024.09 - 2025.09',
      location: '澳大利亚，悉尼',
      courses: [
        '移动数据网络',
        '大数据管理',
        '计算机视觉',
        '网络前端编程',
        '系统容量规划',
        '神经网络和深度学习',
      ],
      highlights: [
        '深入学习前沿专业技术',
        '参与多个实践项目',
        'GPA: 优秀',
      ],
    },
    {
      degree: '计算机科学与技术本科',
      school: '北京理工大学（珠海）',
      ranking: '中外合作办学',
      period: '2020.09 - 2024.06',
      location: '中国，珠海',
      courses: [
        '计算机网络',
        'Java编程',
        'Python编程',
        '数据挖掘',
        '数值方法',
        '算法与数据结构',
        '计算机程序设计',
      ],
      highlights: [
        '扎实的计算机基础',
        '丰富的项目经验',
        '优秀毕业生',
      ],
    },
  ];

  return (
    <section id="education" className="py-20 px-6 bg-dark-200/50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-4">
            教育<span className="gradient-text">背景</span>
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            扎实的学术基础，持续的学习热情
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 lg:left-1/2 transform lg:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary-500 to-blue-600"></div>

          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              className={`relative flex flex-col lg:flex-row gap-8 mb-12 ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Timeline Dot */}
              <div className="absolute left-8 lg:left-1/2 transform lg:-translate-x-1/2 w-4 h-4 bg-primary-500 rounded-full shadow-[0_0_20px_rgba(14,165,233,0.5)]"></div>

              {/* Content */}
              <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'} pl-16 lg:pl-0`}>
                <motion.div
                  className="glass-effect rounded-2xl p-8 hover-glow"
                  whileHover={{ scale: 1.02 }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{edu.degree}</h3>
                      <h4 className="text-xl text-primary-400 mb-1">{edu.school}</h4>
                      <p className="text-sm text-gray-400">{edu.ranking}</p>
                    </div>
                    <FaGraduationCap className="text-3xl text-primary-400" />
                  </div>

                  {/* Meta Info */}
                  <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                      <FaCalendar />
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt />
                      <span>{edu.location}</span>
                    </div>
                  </div>

                  {/* Courses */}
                  <div className="mb-6">
                    <h5 className="font-semibold mb-3">主修课程</h5>
                    <div className="flex flex-wrap gap-2">
                      {edu.courses.map((course, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-primary-500/10 text-primary-400 rounded-full text-xs"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div>
                    <h5 className="font-semibold mb-3">亮点成就</h5>
                    <ul className="space-y-2">
                      {edu.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-300">
                          <span className="text-primary-400 mt-1">▸</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;