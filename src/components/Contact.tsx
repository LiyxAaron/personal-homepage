import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaWeixin } from 'react-icons/fa';
import { HiX } from 'react-icons/hi';

const Contact: React.FC = () => {
  const [showWechatQR, setShowWechatQR] = useState(false);

  const contactInfo = [
    {
      icon: FaEnvelope,
      label: '邮箱',
      value: 'L2221115@163.com',
      href: 'mailto:L2221115@163.com',
    },
    {
      icon: FaPhone,
      label: '电话',
      value: '+86 189 6307 1293',
      href: 'tel:+8618963071293',
    },
    {
      icon: FaMapMarkerAlt,
      label: '位置',
      value: '山东省, 中国',
      href: null,
    },
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-dark-200/50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-4">
            联系<span className="gradient-text">我</span>
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            期待与您的交流，让我们一起创造精彩
          </p>
        </motion.div>

        {/* 单列居中卡片 */}
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-effect rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold mb-6">联系方式</h3>

            {/* 基本联系方式 */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-12 h-12 bg-primary-500/10 rounded-lg flex items-center justify-center">
                    <info.icon className="text-xl text-primary-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">{info.label}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-lg hover:text-primary-400 transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-lg">{info.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* 社交媒体（微信） */}
            <div className="mt-8">
              <h4 className="font-semibold mb-4">社交媒体</h4>
              <div className="flex gap-4">
                <motion.button
                  onClick={() => setShowWechatQR(true)}
                  className="w-12 h-12 glass-effect rounded-lg flex items-center justify-center hover-glow transition-all duration-300 cursor-pointer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  aria-label="微信"
                  title="点击查看微信二维码"
                >
                  <FaWeixin size={20} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 微信二维码弹窗 */}
        <AnimatePresence>
          {showWechatQR && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
              onClick={() => setShowWechatQR(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative bg-dark-200 rounded-2xl p-6 max-w-sm w-full"
                onClick={(e) => e.stopPropagation()}
              >
                {/* 关闭按钮 */}
                <button
                  onClick={() => setShowWechatQR(false)}
                  className="absolute top-4 right-4 p-2 hover:bg-gray-700 rounded-lg transition-colors"
                  aria-label="关闭"
                >
                  <HiX size={24} />
                </button>

                {/* 标题 */}
                <h3 className="text-xl font-bold mb-4 text-center">
                  扫码添加微信
                </h3>

                {/* 二维码图片 */}
                <div className="relative aspect-square w-full bg-white rounded-lg p-4">
                  <img
                    src="/wechat-qr.jpg"
                    alt="微信二维码"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>

                {/* 提示文字 */}
                <p className="text-center text-gray-400 mt-4 text-sm">
                  扫描二维码来添加好友
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.div
          className="text-center mt-20 pt-8 border-t border-gray-800"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gray-400">
            © 2025 李宇新. All rights reserved. |
            <span className="ml-2">Made with <span className="text-red-500">❤</span> using React & Tailwind</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;