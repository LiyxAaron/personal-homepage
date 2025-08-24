import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone } from 'react-icons/fa';
import { HiEye, HiDownload } from 'react-icons/hi';

const Hero: React.FC = () => {
  const handleViewResume = () => {
    // 在新标签页中打开PDF
    window.open('/liyuxin-resume.pdf', '_blank');
  };

  const handleDownloadResume = () => {
    // 强制下载PDF
    const link = document.createElement('a');
    link.href = '/liyuxin-resume.pdf';
    link.download = 'liyuxin-resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const socialLinks = [
    { icon: FaEnvelope, href: 'mailto:L2221115@163.com', label: 'Email' },
    { icon: FaPhone, href: 'tel:18963071293', label: 'Phone' },
  ];

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <motion.h1
              className="text-5xl lg:text-7xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              你好，我是{' '}
              <span className="gradient-text">李宇新</span>
            </motion.h1>
            
            <motion.h2
              className="text-2xl lg:text-3xl text-gray-400 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Web开发工程师 | 数据分析师
            </motion.h2>
            
            <motion.p
              className="text-lg text-gray-300 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              硕士毕业于新南威尔士大学信息技术专业，拥有Web开发和数据分析经验。
              曾在 Alphabet、北明成功软件等公司实习，擅长 Python、Java、React 等技术栈，
              致力于创建高性能、用户友好的应用程序。
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {/* 查看简历按钮 - 主要按钮 */}
              <button
                onClick={handleViewResume}
                className="px-8 py-3 bg-gradient-to-r from-primary-500 to-blue-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 flex items-center gap-2"
              >
                <HiEye className="text-xl" />
                查看简历
              </button>

              {/* 下载简历按钮 - 次要按钮 */}
              <button
                onClick={handleDownloadResume}
                className="px-8 py-3 glass-effect rounded-lg font-semibold hover-glow transition-all duration-300 flex items-center gap-2"
              >
                <HiDownload className="text-xl" />
                下载简历
              </button>
              
              {/* 联系我按钮 */}
              <a
                href="#contact"
                className="px-8 py-3 glass-effect rounded-lg font-semibold hover-glow transition-all duration-300"
              >
                联系我
              </a>
            </motion.div>

            {/* Social Links - 只保留邮箱和电话 */}
            <motion.div
              className="flex gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="w-12 h-12 glass-effect rounded-lg flex items-center justify-center hover-glow transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  title={link.label}
                >
                  <link.icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Code Animation */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-blue-600 rounded-2xl blur-3xl opacity-20"></div>
              <div className="relative glass-effect rounded-2xl p-8">
                <pre className="text-sm lg:text-base">
                  <code className="language-javascript">
{`const developer = {
  name: "Yuxin Li",
  education: "UNSW IT Master",
  skills: {
    languages: ["Python", "Java", "JavaScript"],
    frontend: ["React", "Next.js", "Tailwind"],
    database: ["MySQL", "PostgreSQL", "Redis"],
    ai: ["TensorFlow", "PyTorch", "BERT"]
  },
  experience: ["Alphabet", "Beiming Successful Software"],
  passion: "Building innovative solutions",
  available: true
};`}
                  </code>
                </pre>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;