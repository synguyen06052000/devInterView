import React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress"; // Assuming shadcn progress component exists or I'll need to create/mock it
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart3,
  TrendingUp,
  Calendar,
  Target,
  Award,
  ArrowUpRight,
} from "lucide-react";

const AnalyticsPage = () => {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Review & Analytics</h1>
          <p className="text-muted-foreground">
            Theo dõi tiến độ, phân tích điểm mạnh yếu và cải thiện kỹ năng phỏng
            vấn.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" /> 7 ngày qua
          </Button>
          <Button>
            <ArrowUpRight className="mr-2 h-4 w-4" /> Xuất báo cáo
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng số phiên</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              +2 so với tuần trước
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Điểm trung bình
            </CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7.8/10</div>
            <p className="text-xs text-muted-foreground">+0.5 điểm cải thiện</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Thời gian luyện tập
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5h 45m</div>
            <p className="text-xs text-muted-foreground">Tích cực</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Skill tốt nhất
            </CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">React JS</div>
            <p className="text-xs text-muted-foreground">Top 10% users</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart Area */}
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Tiến độ theo kỹ năng</CardTitle>
              <CardDescription>
                Đánh giá chi tiết năng lực của bạn qua các phiên phỏng vấn gần
                đây.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Coding & Algorithms</span>
                  <span className="text-muted-foreground">85%</span>
                </div>
                <Progress value={85} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">System Design</span>
                  <span className="text-muted-foreground">60%</span>
                </div>
                <Progress value={60} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">
                    Communication (Soft Skills)
                  </span>
                  <span className="text-muted-foreground">72%</span>
                </div>
                <Progress value={72} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">
                    Kiến thức nền tảng (CS Fundamentals)
                  </span>
                  <span className="text-muted-foreground">78%</span>
                </div>
                <Progress value={78} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Lịch sử phiên phỏng vấn</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-secondary/20 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                        {8 + i}.0
                      </div>
                      <div>
                        <h4 className="font-semibold">
                          Mock Interview: Senior Frontend
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          12/05/2024 • 45 phút • Javascript
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      Xem chi tiết
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Suggestions Sidebar */}
        <div className="space-y-6">
          <Card className="bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-900">
            <CardHeader>
              <CardTitle className="text-orange-700 dark:text-orange-400">
                Cần cải thiện
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm">
                <p className="font-medium text-orange-800 dark:text-orange-300 mb-1">
                  System Design: Caching
                </p>
                <p className="text-orange-700/80 dark:text-orange-400/80">
                  Bạn chưa làm rõ chiến lược caching trong bài toán thiết kế
                  API.
                </p>
              </div>
              <div className="text-sm">
                <p className="font-medium text-orange-800 dark:text-orange-300 mb-1">
                  Behavioral: STAR Method
                </p>
                <p className="text-orange-700/80 dark:text-orange-400/80">
                  Câu trả lời về conflict resolution cần cấu trúc rõ ràng hơn
                  theo mô hình STAR.
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="w-full border-orange-300 text-orange-700 hover:bg-orange-100 hover:text-orange-800"
              >
                Xem bài tập gợi ý
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Gợi ý tiếp theo</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 border rounded-md bg-secondary/50">
                <h4 className="font-medium text-sm mb-1">
                  Luyện tập System Design
                </h4>
                <p className="text-xs text-muted-foreground mb-2">
                  Chủ đề: Load Balancer & Consistent Hashing
                </p>
                <Button size="sm" className="w-full h-8 text-xs">
                  Bắt đầu ngay
                </Button>
              </div>
              <div className="p-3 border rounded-md bg-secondary/50">
                <h4 className="font-medium text-sm mb-1">
                  Mock Interview: Mid-level
                </h4>
                <p className="text-xs text-muted-foreground mb-2">
                  Tập trung vào React Performance
                </p>
                <Button size="sm" className="w-full h-8 text-xs">
                  Đặt lịch
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
