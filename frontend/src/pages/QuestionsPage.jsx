import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { Search, Bookmark, ThumbsUp, MessageSquare, ArrowRight } from "lucide-react";

const QuestionsPage = () => {
  const questions = [
    {
      id: 1,
      title: "Giải thích Event Loop trong JavaScript",
      category: "JavaScript",
      level: "Mid-Senior",
      votes: 125,
      comments: 42,
      tags: ["Core", "Async"],
    },
    {
      id: 2,
      title: "Thiết kế hệ thống URL Shortener",
      category: "System Design",
      level: "Senior",
      votes: 342,
      comments: 89,
      tags: ["Scalability", "Database"],
    },
    {
      id: 3,
      title: "Sự khác biệt giữa TCP và UDP",
      category: "Networking",
      level: "Junior",
      votes: 89,
      comments: 15,
      tags: ["Protocol", "Basic"],
    },
    {
      id: 4,
      title: "React useEffect Hook hoạt động như thế nào?",
      category: "React",
      level: "Mid",
      votes: 210,
      comments: 56,
      tags: ["Hooks", "Frontend"],
    },
    {
      id: 5,
      title: "Tối ưu hóa query SQL",
      category: "Database",
      level: "Senior",
      votes: 156,
      comments: 34,
      tags: ["SQL", "Performance"],
    },
    {
      id: 6,
      title: "Goroutines vs Threads",
      category: "Go",
      level: "Mid-Senior",
      votes: 178,
      comments: 45,
      tags: ["Concurrency", "Backend"],
    },
  ];

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Ngân hàng câu hỏi</h1>
          <p className="text-muted-foreground">
            Khám phá, luyện tập và đóng góp vào kho tàng câu hỏi phỏng vấn chất lượng.
          </p>
        </div>
        <Button>
          <MessageSquare className="mr-2 h-4 w-4" /> Đóng góp câu hỏi
        </Button>
      </div>

      {/* Filters & Search */}
      <div className="bg-secondary/20 p-4 rounded-lg mb-8 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input placeholder="Tìm kiếm câu hỏi..." className="pl-10 bg-background" />
        </div>
        <Select defaultValue="all-lang">
          <SelectTrigger className="w-full md:w-[180px] bg-background">
            <SelectValue placeholder="Ngôn ngữ" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all-lang">Tất cả ngôn ngữ</SelectItem>
            <SelectItem value="js">JavaScript</SelectItem>
            <SelectItem value="python">Python</SelectItem>
            <SelectItem value="go">Go</SelectItem>
            <SelectItem value="java">Java</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="all-level">
          <SelectTrigger className="w-full md:w-[180px] bg-background">
            <SelectValue placeholder="Level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all-level">Tất cả Level</SelectItem>
            <SelectItem value="junior">Junior</SelectItem>
            <SelectItem value="mid">Mid-level</SelectItem>
            <SelectItem value="senior">Senior</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="all-topic">
          <SelectTrigger className="w-full md:w-[180px] bg-background">
            <SelectValue placeholder="Chủ đề" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all-topic">Tất cả chủ đề</SelectItem>
            <SelectItem value="algo">Algorithms</SelectItem>
            <SelectItem value="sys-design">System Design</SelectItem>
            <SelectItem value="behavioral">Behavioral</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Questions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {questions.map((q) => (
          <Card key={q.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex gap-2 mb-2">
                  <Badge variant="outline">{q.category}</Badge>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-100">{q.level}</Badge>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                  <Bookmark className="h-4 w-4" />
                </Button>
              </div>
              <CardTitle className="text-xl line-clamp-2">{q.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {q.tags.map((tag, idx) => (
                  <span key={idx} className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-between items-center border-t pt-4">
              <div className="flex gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <ThumbsUp className="h-4 w-4" /> {q.votes}
                </span>
                <span className="flex items-center gap-1">
                  <MessageSquare className="h-4 w-4" /> {q.comments}
                </span>
              </div>
              <Button size="sm" variant="ghost" className="text-primary hover:text-primary/80">
                Luyện tập ngay <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      <div className="mt-8 flex justify-center">
        <Button variant="outline">Xem thêm câu hỏi</Button>
      </div>
    </div>
  );
};

export default QuestionsPage;
