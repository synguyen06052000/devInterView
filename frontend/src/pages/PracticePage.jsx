import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Play, Mic, Video, Settings, User } from "lucide-react";

const PracticePage = () => {
  const navigate = useNavigate();

  const handleStartInterview = () => {
    navigate("/interview");
  };

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-4">Phỏng vấn thực hành AI</h1>
          <p className="text-xl text-muted-foreground">
            Trải nghiệm phỏng vấn như thật với AI Interviewer. Nhận phản hồi chi
            tiết ngay lập tức.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Configuration Panel */}
          <Card className="lg:col-span-2 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-primary" />
                Thiết lập phiên phỏng vấn
              </CardTitle>
              <CardDescription>
                Tùy chỉnh thông số để AI tạo ra kịch bản phù hợp nhất với bạn
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Vị trí ứng tuyển</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn vị trí (VD: Frontend Developer)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="frontend">Frontend Developer</SelectItem>
                    <SelectItem value="backend">Backend Developer</SelectItem>
                    <SelectItem value="fullstack">
                      Full-stack Developer
                    </SelectItem>
                    <SelectItem value="devops">DevOps Engineer</SelectItem>
                    <SelectItem value="mobile">Mobile Developer</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Ngôn ngữ chính</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn ngôn ngữ" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="js">
                        JavaScript / TypeScript
                      </SelectItem>
                      <SelectItem value="python">Python</SelectItem>
                      <SelectItem value="java">Java</SelectItem>
                      <SelectItem value="go">Go</SelectItem>
                      <SelectItem value="cpp">C++</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Trình độ (Level)
                  </label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn trình độ" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="intern">Intern / Fresher</SelectItem>
                      <SelectItem value="junior">Junior (1-2 năm)</SelectItem>
                      <SelectItem value="mid">Mid-level (2-4 năm)</SelectItem>
                      <SelectItem value="senior">Senior (5+ năm)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Chế độ phỏng vấn</label>
                <Tabs defaultValue="voice" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="voice">
                      <Mic className="h-4 w-4 mr-2" /> Voice & Code
                    </TabsTrigger>
                    <TabsTrigger value="video">
                      <Video className="h-4 w-4 mr-2" /> Video Call
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent
                    value="voice"
                    className="text-sm text-muted-foreground mt-2"
                  >
                    Tương tác qua giọng nói và trình soạn thảo code trực tiếp.
                    Phù hợp luyện tập coding.
                  </TabsContent>
                  <TabsContent
                    value="video"
                    className="text-sm text-muted-foreground mt-2"
                  >
                    Mô phỏng video call thực tế. AI sẽ phân tích cả biểu cảm và
                    ngôn ngữ cơ thể (Coming soon).
                  </TabsContent>
                </Tabs>
              </div>
            </CardContent>
            <div className="p-6 pt-0">
              <Button
                size="lg"
                className="w-full text-lg h-12"
                onClick={handleStartInterview}
              >
                <Play className="mr-2 h-5 w-5" /> Bắt đầu phiên phỏng vấn
              </Button>
            </div>
          </Card>

          {/* AI Persona Preview */}
          <div className="space-y-6">
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg">AI Interviewer</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center text-center">
                <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-4 shadow-lg">
                  <User className="h-12 w-12 text-white" />
                </div>
                <h3 className="font-bold text-xl">Sarah</h3>
                <p className="text-sm text-primary font-medium mb-2">
                  Technical Lead
                </p>
                <p className="text-sm text-muted-foreground">
                  "Chào bạn! Tôi sẽ là người phỏng vấn bạn hôm nay. Tôi sẽ tập
                  trung vào kiến thức chuyên sâu và khả năng giải quyết vấn đề
                  của bạn."
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Mẹo phỏng vấn</CardTitle>
              </CardHeader>
              <CardContent className="text-sm space-y-2">
                <div className="flex items-start gap-2">
                  <Badge variant="outline" className="mt-0.5">
                    1
                  </Badge>
                  <span>
                    Nói to suy nghĩ của bạn khi giải quyết vấn đề coding.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <Badge variant="outline" className="mt-0.5">
                    2
                  </Badge>
                  <span>
                    Đặt câu hỏi làm rõ yêu cầu trước khi bắt đầu code.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <Badge variant="outline" className="mt-0.5">
                    3
                  </Badge>
                  <span>Kiểm tra edge cases sau khi hoàn thành giải pháp.</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PracticePage;
