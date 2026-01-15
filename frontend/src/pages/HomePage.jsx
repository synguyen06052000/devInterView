import React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BookOpen, Code2, Video, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import jsLogo from "../images/java-script.png";
import pythonLogo from "../images/python.png";
import goLogo from "../images/golang.png";
import cLogo from "../images/c.png";

const HomePage = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 mb-6">
            <span className="flex h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
            Nền tảng phỏng vấn số 1 Việt Nam
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight lg:text-7xl mb-6">
            Chinh phục{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              Phỏng vấn IT
            </span>{" "}
            <br className="hidden md:block" />
            với sự tự tin tuyệt đối
          </h1>
          <p className="max-w-[800px] mx-auto text-muted-foreground text-lg md:text-xl mb-10 leading-relaxed">
            Nền tảng tất cả-trong-một giúp bạn ôn tập kiến thức, luyện tập
            coding và thực hành phỏng vấn trực tuyến với các chuyên gia hàng
            đầu.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/practice">
              <Button size="lg" className="h-12 px-8 text-base">
                Bắt đầu luyện tập <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/register">
              <Button
                variant="outline"
                size="lg"
                className="h-12 px-8 text-base"
              >
                Tìm hiểu thêm
              </Button>
            </Link>
          </div>
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10"></div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Tính năng nổi bật
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Chúng tôi cung cấp đầy đủ các công cụ cần thiết để bạn chuẩn bị
              tốt nhất cho buổi phỏng vấn sắp tới.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <Link to="/practice">
              <Card className="h-full border-none shadow-lg bg-background/60 backdrop-blur-sm hover:translate-y-[-5px] transition-transform duration-300 cursor-pointer">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
                    <Code2 className="h-6 w-6" />
                  </div>
                  <CardTitle>Phỏng vấn thực hành</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Trải nghiệm phỏng vấn như thật với AI. Chọn ngôn ngữ, level,
                    và role để bắt đầu ngay.
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            {/* Feature 2 */}
            <Link to="/questions">
              <Card className="h-full border-none shadow-lg bg-background/60 backdrop-blur-sm hover:translate-y-[-5px] transition-transform duration-300 cursor-pointer">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center mb-4">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <CardTitle>Ngân hàng câu hỏi</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Hệ thống câu hỏi phong phú đa dạng chủ đề. Xem câu trả lời
                    mẫu và tips từ chuyên gia.
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            {/* Feature 3 */}
            <Link to="/analytics">
              <Card className="h-full border-none shadow-lg bg-background/60 backdrop-blur-sm hover:translate-y-[-5px] transition-transform duration-300 cursor-pointer">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center mb-4">
                    <Video className="h-6 w-6" />
                  </div>
                  <CardTitle>Review & Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Theo dõi tiến độ, phân tích điểm mạnh yếu và nhận gợi ý cải
                    thiện kỹ năng.
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Language Support Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight mb-12">
            Hỗ trợ đa ngôn ngữ
          </h2>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center transition-all duration-500">
            {/* Javascript */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="h-16 w-16 md:h-20 md:w-20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform overflow-hidden">
                <img
                  src={jsLogo}
                  alt="JavaScript"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-medium text-muted-foreground group-hover:text-foreground">
                JavaScript
              </span>
            </div>

            {/* Python */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="h-16 w-16 md:h-20 md:w-20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform overflow-hidden">
                <img
                  src={pythonLogo}
                  alt="Python"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-medium text-muted-foreground group-hover:text-foreground">
                Python
              </span>
            </div>

            {/* Go */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="h-16 w-16 md:h-20 md:w-20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform overflow-hidden">
                <img
                  src={goLogo}
                  alt="GoLang"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-medium text-muted-foreground group-hover:text-foreground">
                GoLang
              </span>
            </div>

            {/* C++ */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="h-16 w-16 md:h-20 md:w-20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform overflow-hidden">
                <img
                  src={cLogo}
                  alt="C++"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-medium text-muted-foreground group-hover:text-foreground">
                C++
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Sẵn sàng cho công việc mơ ước?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            Tham gia cộng đồng hàng nghìn lập trình viên đang luyện tập mỗi
            ngày. Đăng ký tài khoản miễn phí ngay hôm nay.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="h-14 px-8 text-lg font-semibold text-primary"
          >
            Đăng ký miễn phí ngay
          </Button>
        </div>
      </section>
    </>
  );
};

export default HomePage;
