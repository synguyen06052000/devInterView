import React from 'react';
import { Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-secondary/50 border-t py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 font-bold text-xl mb-4">
              <Code2 className="h-6 w-6 text-primary" />
              <span>DevInterview</span>
            </div>
            <p className="text-muted-foreground max-w-xs">
              Nền tảng luyện phỏng vấn và đánh giá năng lực lập trình viên hàng đầu Việt Nam.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Sản phẩm</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/theory" className="hover:text-primary">Ôn tập lý thuyết</Link></li>
              <li><Link to="/practice" className="hover:text-primary">Luyện Code</Link></li>
              <li><Link to="/interview" className="hover:text-primary">Phỏng vấn thử</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Hỗ trợ</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Về chúng tôi</a></li>
              <li><a href="#" className="hover:text-primary">Liên hệ</a></li>
              <li><a href="#" className="hover:text-primary">Điều khoản sử dụng</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t pt-8 text-center text-sm text-muted-foreground">
          © 2024 DevInterview. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
