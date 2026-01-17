import React, { useEffect, useRef, useState } from "react";
import AgoraRTC from "agora-rtc-sdk-ng";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mic, MicOff, Video, VideoOff, PhoneOff, Users } from "lucide-react";

// Component con để render video của từng remote user
const RemoteVideoPlayer = ({ user }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (user && user.videoTrack) {
      user.videoTrack.play(containerRef.current);
    }
  }, [user]);

  return (
    <div className="relative w-full aspect-video bg-muted rounded-md overflow-hidden shadow-sm border border-border">
      <div ref={containerRef} className="w-full h-full" />
      <div className="absolute bottom-2 left-2 bg-black/50 text-white px-2 py-1 text-xs rounded">
        User {user.uid}
      </div>
    </div>
  );
};

const InterviewPage = () => {
  console.log("Hello");
  const [channel, setChannel] = useState("dev-interview");
  const [isJoining, setIsJoining] = useState(false);
  const [isJoined, setIsJoined] = useState(false);
  const [error, setError] = useState("");
  const [remoteUsers, setRemoteUsers] = useState([]);

  // Trạng thái mic/camera
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);

  const clientRef = useRef(null);
  const localAudioTrackRef = useRef(null);
  const localVideoTrackRef = useRef(null);
  const localContainerRef = useRef(null);

  const fetchAgoraCredentials = async () => {
    const resp = await fetch("http://localhost:8000/api/agora/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ channel, role: "publisher" }),
    });
    if (!resp.ok) {
      const err = await resp.json().catch(() => ({}));
      throw new Error(err.detail || "Không thể lấy token từ backend");
    }
    return resp.json();
  };

  useEffect(() => {
    return () => {
      leaveCall();
    };
  }, []);

  const joinCall = async () => {
    console.log("Join call triggered");
    if (!channel) {
      setError("Vui lòng nhập tên phòng");
      return;
    }
    try {
      setError("");
      setIsJoining(true);

      const {
        appId,
        token: serverToken,
        channel: serverChannel,
      } = await fetchAgoraCredentials();

      // 1. Tạo client
      const client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
      clientRef.current = client;

      // 2. Lắng nghe sự kiện user-published (có người khác bật mic/cam)
      client.on("user-published", async (user, mediaType) => {
        await client.subscribe(user, mediaType);

        if (mediaType === "video") {
          // Cập nhật danh sách remote users để trigger re-render
          setRemoteUsers((prev) => {
            // Nếu user đã tồn tại thì không thêm nữa (đề phòng)
            if (prev.find((u) => u.uid === user.uid)) return prev;
            return [...prev, user];
          });
        }

        if (mediaType === "audio") {
          user.audioTrack.play();
        }
      });

      // 3. Lắng nghe user-unpublished (tắt mic/cam hoặc rời phòng)
      client.on("user-unpublished", (user, mediaType) => {
        if (mediaType === "video") {
          // Xóa khỏi danh sách hiển thị video
          setRemoteUsers((prev) => prev.filter((u) => u.uid !== user.uid));
        }
      });

      client.on("user-left", (user) => {
        setRemoteUsers((prev) => prev.filter((u) => u.uid !== user.uid));
      });

      // 4. Join phòng
      await client.join(appId, serverChannel, serverToken, null);

      // 5. Tạo và publish local tracks
      const [audioTrack, videoTrack] =
        await AgoraRTC.createMicrophoneAndCameraTracks();
      localAudioTrackRef.current = audioTrack;
      localVideoTrackRef.current = videoTrack;

      // Mặc định bật mic/cam theo state
      audioTrack.setEnabled(isMicOn);
      videoTrack.setEnabled(isCameraOn);

      if (localContainerRef.current) {
        videoTrack.play(localContainerRef.current);
      }

      await client.publish([audioTrack, videoTrack]);
      setIsJoined(true);
    } catch (e) {
      setError("Không thể join phòng: " + (e.message || "Lỗi không xác định"));
      console.error(e);
    } finally {
      setIsJoining(false);
    }
  };

  const leaveCall = async () => {
    try {
      if (localAudioTrackRef.current) {
        localAudioTrackRef.current.stop();
        localAudioTrackRef.current.close();
        localAudioTrackRef.current = null;
      }
      if (localVideoTrackRef.current) {
        localVideoTrackRef.current.stop();
        localVideoTrackRef.current.close();
        localVideoTrackRef.current = null;
      }
      if (clientRef.current) {
        await clientRef.current.leave();
        clientRef.current.removeAllListeners();
        clientRef.current = null;
      }

      // Reset state
      setRemoteUsers([]);
      setIsJoined(false);
      if (localContainerRef.current) {
        localContainerRef.current.innerHTML = "";
      }
    } catch (e) {
      console.error("Lỗi khi rời phòng:", e);
    }
  };

  const toggleMic = () => {
    if (localAudioTrackRef.current) {
      const newState = !isMicOn;
      localAudioTrackRef.current.setEnabled(newState);
      setIsMicOn(newState);
    }
  };

  const toggleCamera = () => {
    if (localVideoTrackRef.current) {
      const newState = !isCameraOn;
      localVideoTrackRef.current.setEnabled(newState);
      setIsCameraOn(newState);
    }
  };

  return (
    <div className="container mx-auto py-10 px-4 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">Cuộc họp Interview</h1>
          <p className="text-muted-foreground">
            Phỏng vấn trực tuyến thời gian thực
          </p>
        </div>
        {isJoined && (
          <div className="flex items-center gap-2 bg-secondary px-4 py-2 rounded-full">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Đang trong cuộc họp</span>
          </div>
        )}
      </div>

      {!isJoined ? (
        <Card className="max-w-xl mx-auto mt-10 shadow-lg">
          <CardHeader>
            <CardTitle className="text-center text-2xl">
              Bắt đầu phiên phỏng vấn
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Tên phòng họp</label>
              <Input
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                placeholder="Nhập tên phòng..."
                className="text-lg py-6"
              />
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex justify-center gap-4">
                <Button
                  variant={isMicOn ? "outline" : "destructive"}
                  size="icon"
                  className="h-12 w-12 rounded-full"
                  onClick={() => setIsMicOn(!isMicOn)}
                >
                  {isMicOn ? <Mic /> : <MicOff />}
                </Button>
                <Button
                  variant={isCameraOn ? "outline" : "destructive"}
                  size="icon"
                  className="h-12 w-12 rounded-full"
                  onClick={() => setIsCameraOn(!isCameraOn)}
                >
                  {isCameraOn ? <Video /> : <VideoOff />}
                </Button>
              </div>
              <div className="text-center text-sm text-muted-foreground">
                Kiểm tra mic và camera trước khi tham gia
              </div>
            </div>

            {error && (
              <div className="text-red-500 text-center bg-red-50 p-2 rounded">
                {error}
              </div>
            )}

            <Button
              onClick={joinCall}
              disabled={isJoining}
              className="w-full text-lg py-6"
            >
              {isJoining ? "Đang kết nối..." : "Bắt đầu phiên phỏng vấn"}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Grid Video */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Local User */}
            <div className="relative w-full aspect-video bg-muted rounded-md overflow-hidden shadow-sm border border-border border-primary/50">
              <div ref={localContainerRef} className="w-full h-full" />
              <div className="absolute bottom-2 left-2 bg-primary text-primary-foreground px-2 py-1 text-xs rounded font-medium flex items-center gap-2">
                Bạn {!isMicOn && <MicOff className="h-3 w-3" />}
              </div>
              {!isCameraOn && (
                <div className="absolute inset-0 flex items-center justify-center bg-muted">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <VideoOff className="h-12 w-12" />
                    <span>Camera đang tắt</span>
                  </div>
                </div>
              )}
            </div>

            {/* Remote Users */}
            {remoteUsers.map((user) => (
              <RemoteVideoPlayer key={user.uid} user={user} />
            ))}

            {remoteUsers.length === 0 && (
              <div className="flex items-center justify-center aspect-video bg-muted/30 border-2 border-dashed rounded-md text-muted-foreground">
                <div className="text-center space-y-2">
                  <Users className="h-10 w-10 mx-auto opacity-50" />
                  <p>Đang chờ người khác tham gia...</p>
                  <p className="text-xs">
                    Chia sẻ tên phòng:{" "}
                    <span className="font-mono font-bold">{channel}</span>
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Controls Bar */}
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-background/90 backdrop-blur border shadow-lg rounded-full px-6 py-3 flex items-center gap-4 z-50">
            <Button
              variant={isMicOn ? "ghost" : "destructive"}
              size="icon"
              className="rounded-full h-12 w-12"
              onClick={toggleMic}
            >
              {isMicOn ? <Mic /> : <MicOff />}
            </Button>

            <Button
              variant={isCameraOn ? "ghost" : "destructive"}
              size="icon"
              className="rounded-full h-12 w-12"
              onClick={toggleCamera}
            >
              {isCameraOn ? <Video /> : <VideoOff />}
            </Button>

            <div className="w-px h-8 bg-border mx-2"></div>

            <Button
              variant="destructive"
              className="rounded-full px-6"
              onClick={leaveCall}
            >
              <PhoneOff className="mr-2 h-4 w-4" /> Kết thúc
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InterviewPage;
