import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaPython, FaJava, FaJs, FaReact, FaNodeJs, FaDatabase, 
  FaGitAlt, FaDocker, FaLinux 
} from 'react-icons/fa';
import { 
  SiTypescript, SiNextdotjs, SiTailwindcss, SiPytorch, 
  SiTensorflow, SiMysql, SiPostgresql, SiRedis, SiVite,
  SiJest, SiSpring, SiFastapi
} from 'react-icons/si';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: '编程语言',
      skills: [
        { name: 'Python', icon: FaPython, level: 90, proficiency: '熟悉' },
        { name: 'Java', icon: FaJava, level: 85, proficiency: '熟悉' },
        { name: 'JavaScript', icon: FaJs, level: 70, proficiency: '了解' },
        { name: 'TypeScript', icon: SiTypescript, level: 65, proficiency: '了解' },
      ],
    },
    {
      title: '前端框架',
      skills: [
        { name: 'React', icon: FaReact, level: 85, proficiency: '熟悉' },
        { name: 'Next.js', icon: SiNextdotjs, level: 85, proficiency: '熟悉' },
        { name: 'Vite', icon: SiVite, level: 75, proficiency: '了解' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, level: 80, proficiency: '熟悉' },
      ],
    },
    {
      title: '数据库与中间件',
      skills: [
        { name: 'MySQL', icon: SiMysql, level: 85, proficiency: '熟悉' },
        { name: 'PostgreSQL', icon: SiPostgresql, level: 70, proficiency: '了解' },
        { name: 'Redis', icon: SiRedis, level: 65, proficiency: '了解' },
        { name: 'SQL', icon: FaDatabase, level: 85, proficiency: '熟悉' },
      ],
    },
    {
      title: 'AI/ML框架',
      skills: [
        { name: 'PyTorch', icon: SiPytorch, level: 70, proficiency: '了解' },
        { name: 'TensorFlow', icon: SiTensorflow, level: 70, proficiency: '了解' },
        { name: 'BERT/NLP', icon: null, level: 80, proficiency: '有项目经验' },
        { name: '数据分析', icon: null, level: 85, proficiency: '有丰富经验' },
      ],
    },
  ];

  const otherSkills = [
    'Git', 'Linux', 'Docker', 'REST API', 'FastAPI', 'Spring',
    'Jest', 'JSP', 'Supabase', 'openRouter', 'Jupyter'
  ];

  return (
    <section id="skills" className="py-20 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-4">
            专业<span className="gradient-text">技能</span>
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            丰富的全栈开发经验，扎实的技术基础
          </p>
        </motion.div>

        {/* Main Skills Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <div className="glass-effect rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-6 gradient-text">{category.title}</h3>
                <div className="space-y-4">
                  {category.skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          {skill.icon ? (
                            <skill.icon className="text-2xl text-primary-400" />
                          ) : (
                            <div className="w-6 h-6 rounded bg-primary-400/20 flex items-center justify-center">
                              <span className="text-xs font-bold text-primary-400">
                                {skill.name === 'BERT/NLP' ? 'AI' : 'DA'}
                              </span>
                            </div>
                          )}
                          <span className="font-medium">{skill.name}</span>
                        </div>
                        <span className="text-xs text-gray-500 bg-dark-100 px-2 py-1 rounded">
                          {skill.proficiency}
                        </span>
                      </div>
                      <div className="h-2 bg-dark-100 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-primary-500 to-blue-600 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 + index * 0.1 }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Experience Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="glass-effect rounded-2xl p-8">
            <h3 className="text-xl font-bold mb-6 text-center">技术特长</h3>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold gradient-text mb-2">全栈开发</div>
                <p className="text-gray-400 text-sm">丰富的前后端开发经验</p>
              </div>
              <div>
                <div className="text-3xl font-bold gradient-text mb-2">数据分析</div>
                <p className="text-gray-400 text-sm">6万+数据处理经验</p>
              </div>
              <div>
                <div className="text-3xl font-bold gradient-text mb-2">AI/ML</div>
                <p className="text-gray-400 text-sm">BERT模型优化经验</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Other Skills and Languages Combined */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass-effect rounded-2xl p-8">
            <h3 className="text-xl font-bold mb-6 text-center">其他技能</h3>
            
            {/* Other Technical Skills */}
            <div className="flex flex-wrap gap-3 justify-center mb-8">
              {otherSkills.map((skill, index) => (
                <motion.span
                  key={skill}
                  className="px-4 py-2 bg-primary-500/10 text-primary-400 rounded-lg hover:bg-primary-500/20 transition-colors cursor-default"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>

            {/* Divider */}
            <div className="border-t border-gray-700 my-6"></div>

            {/* Language Skills */}
            <div className="text-center">
              <h4 className="font-semibold mb-3 text-gray-300">语言技能</h4>
              <div className="flex justify-center gap-6">
                <div className="flex items-center gap-2">
                  <span className="text-primary-400 font-medium">英语</span>
                  <span className="text-gray-400">IELTS 6.5 (熟练)</span>
                </div>
                <div className="text-gray-600">|</div>
                <div className="flex items-center gap-2">
                  <span className="text-primary-400 font-medium">中文</span>
                  <span className="text-gray-400">母语</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;