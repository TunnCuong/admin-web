import { useState, useEffect } from "react";
import { Search, Visibility } from "@mui/icons-material";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Box,
  Card,
  CardContent,
  Chip,
  InputAdornment,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { apiRequest } from "../services/api";

interface Question {
  id: string;
  section?: string;
  type?: string;
  text?: string;
  options?: any;
  // Dự phòng trường hợp backend trả về tên cột gốc
  MaCauHoi?: string;
  NoiDung?: string;
  DanhSachLuaChon?: any;
  PhanMuc?: string;
}

const orange = "#f59e0b";
const orangeLight = "#fef3c7";
const borderColor = "#e5e7eb";
const textMain = "#111827";
const textMuted = "#6b7280";

export function QuestionsPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);

  useEffect(() => {
    apiRequest("/questions")
      .then((res) => {
        if (res.success) {
          const list = res.questions || res.data || [];
          setQuestions(Array.isArray(list) ? list : []);
        }
      })
      .catch((err) => console.error("Lỗi tải câu hỏi:", err));
  }, []);

  const getQuestionId = (q: Question) => q.id || q.MaCauHoi || "—";
  const getQuestionText = (q: Question) => q.text || q.NoiDung || "";
  const getQuestionSection = (q: Question) => q.section || q.PhanMuc || "—";
  const getQuestionOptions = (q: Question) => {
    const raw = q.options ?? q.DanhSachLuaChon;
    if (!raw) return "[]";
    return typeof raw === "string" ? raw : JSON.stringify(raw);
  };

  const formatJsonPretty = (raw: any) => {
    if (!raw) return "[]";
    try {
      const obj = typeof raw === "string" ? JSON.parse(raw) : raw;
      return JSON.stringify(obj, null, 2);
    } catch {
      return String(raw);
    }
  };

  const filteredQuestions = questions.filter(
    (question) =>
      getQuestionText(question).toLowerCase().includes(searchTerm.toLowerCase()) ||
      getQuestionId(question).toLowerCase().includes(searchTerm.toLowerCase()) ||
      getQuestionSection(question).toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      <Box sx={{ mb: 2.5 }}>
        <Typography sx={{ fontSize: 30, fontWeight: 700, color: textMain, letterSpacing: "-0.03em" }}>
          Quản lý Ngân hàng câu hỏi
        </Typography>
        <Typography sx={{ color: textMuted, mt: 0.5, fontSize: 15 }}>
          Tra cứu các câu hỏi khảo sát trong hệ thống
        </Typography>
      </Box>

      <Card elevation={0} sx={cardSx}>
        <CardContent sx={{ p: 2.5 }}>
          <Typography sx={{ fontSize: 18, fontWeight: 700, color: textMain }}>
            Tra cứu câu hỏi
          </Typography>
          <Typography sx={{ fontSize: 14, color: textMuted, mt: 0.5, mb: 2 }}>
            Tìm kiếm câu hỏi theo mã, phân mục hoặc nội dung
          </Typography>

          <TextField
            fullWidth
            size="small"
            placeholder="Tìm kiếm..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: "#9ca3af" }} />
                  </InputAdornment>
                ),
              },
            }}
            sx={inputSx}
          />
        </CardContent>
      </Card>

      <Card elevation={0} sx={{ ...cardSx, mb: 0 }}>
        <CardContent sx={{ p: 2.5 }}>
          <Typography sx={{ fontSize: 18, fontWeight: 700, color: textMain, mb: 2 }}>
            Danh sách câu hỏi ({filteredQuestions.length})
          </Typography>

          <TableContainer component={Paper} elevation={0} sx={{ border: `1px solid ${borderColor}`, borderRadius: "14px", overflow: "hidden" }}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "#f9fafb" }}>
                  {["Mã CH", "Phân mục", "Nội dung câu hỏi", "Đáp án JSON"].map((head) => (
                    <TableCell
                      key={head}
                      sx={{ fontSize: 13, fontWeight: 700, color: "#4b5563", borderBottom: `1px solid ${borderColor}`, whiteSpace: "nowrap" }}
                    >
                      {head}
                    </TableCell>
                  ))}
                  <TableCell
                    align="right"
                    sx={{ fontSize: 13, fontWeight: 700, color: "#4b5563", borderBottom: `1px solid ${borderColor}`, whiteSpace: "nowrap" }}
                  >
                    Thao tác
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredQuestions.map((question) => (
                  <TableRow
                    key={getQuestionId(question)}
                    hover
                    sx={{ "& td": { borderBottom: `1px solid ${borderColor}` }, "&:last-child td": { borderBottom: 0 } }}
                  >
                    <TableCell>
                      <Typography sx={{ fontSize: 13, fontWeight: 700, color: textMuted, fontFamily: "monospace" }}>
                        {getQuestionId(question)}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Chip label={getQuestionSection(question)} size="small" sx={{ bgcolor: orangeLight, color: "#92400e", fontWeight: 600 }} />
                    </TableCell>

                    <TableCell>
                      <Typography
                        title={getQuestionText(question)}
                        sx={{
                          fontSize: 14,
                          fontWeight: 600,
                          color: textMain,
                          maxWidth: 420,
                          overflow: "hidden",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                        }}
                      >
                        {getQuestionText(question)}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography
                        title={getQuestionOptions(question)}
                        sx={{
                          fontFamily: "monospace",
                          fontSize: 12,
                          color: textMuted,
                          maxWidth: 260,
                          overflow: "hidden",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                        }}
                      >
                        {getQuestionOptions(question)}
                      </Typography>
                    </TableCell>

                    <TableCell align="right">
                      <Button
                        variant="text"
                        size="small"
                        onClick={() => setSelectedQuestion(question)}
                        sx={{ minWidth: 36, color: orange, "&:hover": { bgcolor: orangeLight } }}
                      >
                        <Visibility sx={{ fontSize: 20 }} />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}

                {filteredQuestions.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5}>
                      <Box sx={{ py: 5, textAlign: "center" }}>
                        <Typography sx={{ color: textMuted }}>Không tìm thấy câu hỏi nào.</Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      <Dialog open={!!selectedQuestion} onClose={() => setSelectedQuestion(null)} fullWidth maxWidth="md">
        <DialogTitle sx={{ fontWeight: 700, color: textMain }}>Chi tiết câu hỏi</DialogTitle>
        <DialogContent dividers>
          {selectedQuestion && (
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Nội dung câu hỏi:
              </Typography>
              <Typography sx={{ mb: 2 }}>{getQuestionText(selectedQuestion)}</Typography>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Danh sách lựa chọn (JSON):
              </Typography>
              <Typography component="pre" sx={{ bgcolor: "#f5f5f5", p: 2, borderRadius: "8px", overflowX: "auto", fontSize: 13 }}>
                {formatJsonPretty(selectedQuestion.options ?? selectedQuestion.DanhSachLuaChon)}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelectedQuestion(null)}>Đóng</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

const inputSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    bgcolor: "#fff",
    "& fieldset": { borderColor },
    "&:hover fieldset": { borderColor: orange },
    "&.Mui-focused fieldset": { borderColor: orange, borderWidth: "1px" },
  },
  "& .MuiInputBase-input": { fontSize: 14 },
  "& .MuiInputLabel-root.Mui-focused": { color: orange },
};

const cardSx = {
  border: `1px solid ${borderColor}`,
  borderRadius: "18px",
  bgcolor: "#fff",
  mb: 3,
};